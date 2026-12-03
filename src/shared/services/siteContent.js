import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import { auth, db } from '../../../firebase'
import {
  getAdminUsers,
  getStoreCategories,
  getStoreItems,
  getStoreLegal,
  getStoreOffers,
  getStoreProfile,
  getStoreReviews,
  getAdminSettings,
  DEFAULT_CATEGORIES,
  DEFAULT_LEGAL,
  DEFAULT_OFFERS,
  DEFAULT_SETTINGS,
  DEFAULT_USERS,
  clearLegacyAdminCredentials,
} from '../utils/adminStore'
import { JEWELLERY_ITEMS } from '../constants/collections'
import { SAMPLE_REVIEWS } from '../constants/reviews'
import { BRAND_INFO } from '../constants/story'

export const SITE_CONTENT_DEFAULTS = {
  items: JEWELLERY_ITEMS,
  reviews: SAMPLE_REVIEWS,
  offers: DEFAULT_OFFERS,
  profile: BRAND_INFO,
  legal: DEFAULT_LEGAL,
  categories: DEFAULT_CATEGORIES,
  settings: DEFAULT_SETTINGS,
}

const PRIVATE_CONTENT_DEFAULTS = {
  users: DEFAULT_USERS,
}

const PUBLIC_CONTENT_KEYS = Object.keys(SITE_CONTENT_DEFAULTS)
const ALL_CONTENT_KEYS = [...PUBLIC_CONTENT_KEYS, ...Object.keys(PRIVATE_CONTENT_DEFAULTS)]

function contentRef(key) {
  if (PUBLIC_CONTENT_KEYS.includes(key)) return doc(db, 'publicContent', key)
  if (Object.prototype.hasOwnProperty.call(PRIVATE_CONTENT_DEFAULTS, key)) {
    return doc(db, 'privateContent', key)
  }
  throw new Error(`Unknown content key: ${key}`)
}

function legacyValue(key) {
  const legacyValues = {
    items: getStoreItems,
    reviews: getStoreReviews,
    offers: getStoreOffers,
    profile: getStoreProfile,
    legal: getStoreLegal,
    categories: getStoreCategories,
    settings: getAdminSettings,
    users: getAdminUsers,
  }
  return legacyValues[key]()
}

async function moveInlineImages(value) {
  if (typeof value === 'string' && value.startsWith('data:image/')) {
    const response = await fetch(value)
    const blob = await response.blob()
    const file = new File([blob], `legacy-${Date.now()}`, { type: blob.type })
    return uploadContentImage(file)
  }
  if (Array.isArray(value)) {
    return Promise.all(value.map((entry) => moveInlineImages(entry)))
  }
  if (value && typeof value === 'object') {
    const entries = await Promise.all(
      Object.entries(value).map(async ([key, entry]) => [key, await moveInlineImages(entry)])
    )
    return Object.fromEntries(entries)
  }
  return value
}

export async function getAdminAccess(uid) {
  if (!uid) return { enabled: false, mustChangeCredentials: true }
  const snapshot = await getDoc(doc(db, 'admins', uid))
  if (!snapshot.exists()) return { enabled: false, mustChangeCredentials: true }

  const data = snapshot.data()
  return {
    enabled: data.enabled === true,
    mustChangeCredentials: data.mustChangeCredentials !== false,
  }
}

export async function hasAdminAccess(uid) {
  const access = await getAdminAccess(uid)
  return access.enabled
}

export async function completeAdminCredentialSetup(uid, email) {
  const batch = writeBatch(db)
  batch.set(
    doc(db, 'privateContent', `adminProfile-${uid}`),
    { uid, email, updatedAt: serverTimestamp() },
    { merge: true }
  )
  batch.update(doc(db, 'admins', uid), { mustChangeCredentials: false })
  await batch.commit()
}

export async function loadAdminContent() {
  const entries = await Promise.all(
    ALL_CONTENT_KEYS.map(async (key) => {
      const ref = contentRef(key)
      const snapshot = await getDoc(ref)
      if (snapshot.exists()) return [key, snapshot.data().value]

      const value = await moveInlineImages(legacyValue(key))
      const savedValue = await runTransaction(db, async (transaction) => {
        const latest = await transaction.get(ref)
        if (latest.exists()) return latest.data().value
        transaction.set(ref, { value, updatedAt: serverTimestamp() })
        return value
      })
      return [key, savedValue]
    })
  )
  clearLegacyAdminCredentials()
  return Object.fromEntries(entries)
}

export async function saveSiteContent(key, value) {
  await setDoc(contentRef(key), { value, updatedAt: serverTimestamp() })
}

export async function submitCustomerReview(review) {
  await addDoc(collection(db, 'reviewSubmissions'), review)
}

export function subscribeToPendingReviews(onChange, onError) {
  return onSnapshot(
    collection(db, 'reviewSubmissions'),
    (snapshot) => {
      onChange(snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() })))
    },
    onError
  )
}

export async function publishCustomerReview(submission, publishedReviews) {
  const updatedReviews = [
    { ...submission, date: 'Customer Submitted' },
    ...publishedReviews.filter((review) => review.id !== submission.id),
  ]
  const batch = writeBatch(db)
  batch.set(contentRef('reviews'), {
    value: updatedReviews,
    updatedAt: serverTimestamp(),
  })
  batch.delete(doc(db, 'reviewSubmissions', submission.id))
  await batch.commit()
  return updatedReviews
}

export async function deleteCustomerReviewSubmission(id) {
  await deleteDoc(doc(db, 'reviewSubmissions', id))
}

export function subscribeToSiteContent(onChange, onError) {
  const current = { ...SITE_CONTENT_DEFAULTS }
  const failedKeys = new Set()
  const emit = () => onChange({ ...current }, failedKeys.size > 0)
  const unsubscribers = PUBLIC_CONTENT_KEYS.map((key) =>
    onSnapshot(
      contentRef(key),
      (snapshot) => {
        current[key] = snapshot.exists() ? snapshot.data().value : SITE_CONTENT_DEFAULTS[key]
        failedKeys.delete(key)
        emit()
      },
      (error) => {
        failedKeys.add(key)
        onError(error)
        emit()
      }
    )
  )
  return () => unsubscribers.forEach((unsubscribe) => unsubscribe())
}

export async function uploadContentImage(file) {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Choose a valid image file.')
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Images must be 10 MB or smaller.')
  }
  const user = auth.currentUser
  if (!user) {
    throw new Error('Sign in before uploading images.')
  }
  if (!(await hasAdminAccess(user.uid))) {
    throw new Error('Your Firebase account is not authorized to upload site images.')
  }

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim()
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim()
  if (!cloudName || !uploadPreset) {
    throw new Error('Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in .env.')
  }

  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', uploadPreset)

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    { method: 'POST', body }
  )
  const result = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(result?.error?.message || `Cloudinary upload failed (${response.status}).`)
  }
  if (typeof result?.secure_url !== 'string' || !result.secure_url.startsWith('https://')) {
    throw new Error('Cloudinary returned no valid HTTPS image URL.')
  }

  return result.secure_url
}
