import { useCallback, useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../seo/SEO'
import {
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateEmail,
  updatePassword,
} from 'firebase/auth'
import {
  LayoutDashboard,
  User,
  Package,
  Gem,
  Tag,
  MessageSquare,
  FileText,
  Layers,
  Users,
  Settings as SettingsIcon,
  LogOut,
  Trash2,
  Plus,
  Upload,
  CheckCircle2,
  Lock,
  ExternalLink,
  Menu,
  ArrowLeft,
  Pencil,
  Sun,
  Moon,
  X,
} from 'lucide-react'
import {
  DEFAULT_USERS,
} from '../../shared/utils/adminStore'
import { auth } from '../../../firebase'
import {
  getAdminAccess,
  completeAdminCredentialSetup,
  loadAdminContent,
  saveSiteContent,
  SITE_CONTENT_DEFAULTS,
  subscribeToPendingReviews,
  publishCustomerReview,
  deleteCustomerReviewSubmission,
  uploadContentImage,
} from '../../shared/services/siteContent'
import '../styles/Admin.css'

let uidSeq = 200
const nextUid = () => String(++uidSeq)

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'jewellery', label: 'Jewellery', icon: Gem },
  { id: 'categories', label: 'Categories', icon: Layers },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'legal', label: 'Legal Pages', icon: FileText },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
]

function Admin() {
  const [authed, setAuthed] = useState(false)
  const [authChecking, setAuthChecking] = useState(true)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [credentialChangeRequired, setCredentialChangeRequired] = useState(false)
  const [credentialForm, setCredentialForm] = useState({
    currentPassword: '',
    email: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [credentialError, setCredentialError] = useState('')
  const [credentialSaving, setCredentialSaving] = useState(false)

  const [activeTab, setActiveTab] = useState('dashboard')
  const [toast, setToast] = useState('')

  const [items, setItems] = useState(SITE_CONTENT_DEFAULTS.items)
  const [reviews, setReviews] = useState(SITE_CONTENT_DEFAULTS.reviews)
  const [offers, setOffers] = useState(SITE_CONTENT_DEFAULTS.offers)
  const [profile, setProfile] = useState(SITE_CONTENT_DEFAULTS.profile)
  const [legal, setLegal] = useState(SITE_CONTENT_DEFAULTS.legal)
  const [categories, setCategories] = useState(SITE_CONTENT_DEFAULTS.categories)
  const [users, setUsers] = useState(DEFAULT_USERS)
  const [settings, setSettings] = useState(SITE_CONTENT_DEFAULTS.settings)
  const [pendingReviews, setPendingReviews] = useState([])

  // Passcode Change State
  const [passForm, setPassForm] = useState({
    current: '',
    next: '',
    confirm: '',
  })
  const [passError, setPassError] = useState('')

  // New Category State
  const [newCat, setNewCat] = useState({
    label: '',
    metalType: 'Gold',
  })

  // New User State
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Editor',
  })

  // New / Edit Product / Jewellery Form State
  const itemFormRef = useRef(null)
  const reviewFormRef = useRef(null)
  const [editingItemId, setEditingItemId] = useState(null)
  const [newItem, setNewItem] = useState({
    productId: '',
    title: '',
    category: 'Gold Jewellery',
    tag: 'gold',
    price: '',
    weight: '',
    metal: '22K Pure Gold',
    craftsmanship: '',
    description: '',
    image: '',
  })

  // New Offer State
  const [newOffer, setNewOffer] = useState({
    title: '',
    badge: 'Showroom Offer',
    description: '',
    validUntil: '',
    image: '',
  })

  // New / Edit Review State
  const [editingReviewId, setEditingReviewId] = useState(null)
  const [editModal, setEditModal] = useState(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [newReview, setNewReview] = useState({
    name: '',
    city: 'Secunderabad',
    collection: 'Gold Ornaments',
    rating: 5,
    title: '',
    comment: '',
    photo: '',
  })

  const PRESET_GALLERY = [
    '/images/real/customer-counter-1.jpg',
    '/images/real/customer-handover-1.jpg',
    '/images/real/customer-receiving-1.jpg',
    '/images/real/customer-family-1.jpg',
    '/images/necklace-royal.jpg',
    '/images/ring-diamond.jpg',
    '/images/earrings-jhumka.jpg',
    '/images/bangles-gold.jpg',
  ]

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }, [])

  useEffect(() => {
    return onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setAuthed(false)
        setPendingReviews([])
        setCredentialChangeRequired(false)
        setAuthChecking(false)
        return
      }

      try {
        const access = await getAdminAccess(currentUser.uid)
        if (!access.enabled) {
          setLoginError('This Firebase account has not been granted admin access.')
          setAuthed(false)
          await signOut(auth)
          setAuthChecking(false)
          return
        }

        const content = await loadAdminContent()
        setItems(content.items)
        setReviews(content.reviews)
        setOffers(content.offers)
        setProfile(content.profile)
        setLegal(content.legal)
        setCategories(content.categories)
        setUsers(content.users)
        setSettings(content.settings)
        setCredentialForm((form) => ({
          ...form,
          email: currentUser.email || '',
        }))
        setCredentialChangeRequired(access.mustChangeCredentials)
        setLoginError('')
        setAuthed(true)
      } catch (error) {
        console.error('Unable to load admin content from Firebase:', error)
        setLoginError(`Could not connect to Firebase: ${error.message}`)
        setAuthed(false)
        setCredentialChangeRequired(false)
        await signOut(auth)
      } finally {
        setAuthChecking(false)
      }
    })
  }, [])

  useEffect(() => {
    if (!authed) return undefined

    return subscribeToPendingReviews(
      setPendingReviews,
      (error) => {
        console.error('Unable to load pending customer reviews:', error)
        showToast(`Could not load customer submissions: ${error.message}`)
      }
    )
  }, [authed, showToast])

  const persistContent = async (key, value, setValue, successMessage) => {
    try {
      await saveSiteContent(key, value)
      setValue(value)
      showToast(successMessage)
      return true
    } catch (error) {
      console.error(`Unable to save ${key} to Firebase:`, error)
      showToast(`Save failed: ${error.message}`)
      return false
    }
  }

  const handleApproveReviewSubmission = async (submission) => {
    try {
      const updatedReviews = await publishCustomerReview(submission, reviews)
      setReviews(updatedReviews)
      setPendingReviews((current) => current.filter((entry) => entry.id !== submission.id))
      showToast('Customer review approved and published.')
    } catch (error) {
      console.error('Unable to publish customer review:', error)
      showToast(`Could not approve review: ${error.message}`)
    }
  }

  const handleDeleteReviewSubmission = async (id) => {
    try {
      await deleteCustomerReviewSubmission(id)
      setPendingReviews((current) => current.filter((entry) => entry.id !== id))
      showToast('Customer submission removed.')
    } catch (error) {
      console.error('Unable to delete customer review submission:', error)
      showToast(`Could not remove review: ${error.message}`)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword)
    } catch (error) {
      console.error('Firebase admin sign-in failed:', error)
      setLoginError(error.message)
    }
  }

  const handleFirstLoginCredentialChange = async (e) => {
    e.preventDefault()
    setCredentialError('')

    const user = auth.currentUser
    const email = credentialForm.email.trim()
    const password = credentialForm.newPassword
    if (!user?.email) {
      setCredentialError('Your Firebase session expired. Sign in again.')
      return
    }
    if (password.length < 6) {
      setCredentialError('New password must be at least 6 characters.')
      return
    }
    if (password !== credentialForm.confirmPassword) {
      setCredentialError('New password and confirmation do not match.')
      return
    }

    setCredentialSaving(true)
    let finalEmail = user.email
    let authCredentialsUpdated = false
    try {
      await reauthenticateWithCredential(
        user,
        EmailAuthProvider.credential(user.email, credentialForm.currentPassword)
      )

      const emailChanged = email.toLowerCase() !== user.email.toLowerCase()
      if (emailChanged) {
        await updateEmail(user, email)
        finalEmail = email
      }
      await updatePassword(user, password)
      authCredentialsUpdated = true
      await completeAdminCredentialSetup(user.uid, finalEmail)

      let successMessage = 'Your admin login details were updated.'
      if (emailChanged) {
        try {
          await sendEmailVerification(user)
          successMessage += ' Check your new email inbox to verify the address.'
        } catch (verificationError) {
          console.error('Unable to send admin email verification:', verificationError)
          successMessage += ` Email verification could not be sent: ${verificationError.message}`
        }
      }

      setCredentialChangeRequired(false)
      setLoginEmail(finalEmail)
      setLoginPassword('')
      setCredentialForm({
        currentPassword: '',
        email: finalEmail,
        newPassword: '',
        confirmPassword: '',
      })
      showToast(successMessage)
    } catch (error) {
      console.error('Unable to update first-login admin credentials:', error)
      if (authCredentialsUpdated) {
        setCredentialForm((form) => ({
          ...form,
          currentPassword: password,
          email: finalEmail,
        }))
        setCredentialError(
          `Firebase updated your login, but Firestore could not finish setup: ${error.message} ` +
            'Your new credentials are active. Deploy the latest Firestore rules, then submit ' +
            'again using your new password as the current password.'
        )
      } else {
        setCredentialError(error.message)
      }
    } finally {
      setCredentialSaving(false)
    }
  }

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setLoginPassword('')
      setLoginError('')
    } catch (error) {
      console.error('Firebase admin sign-out failed:', error)
      showToast(`Could not sign out: ${error.message}`)
    }
  }

  const toggleTheme = async () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark'
    const next = { ...settings, theme: nextTheme }
    await persistContent('settings', next, setSettings, `Switched to ${nextTheme} theme.`)
  }

  const handleSetTheme = async (theme) => {
    const next = { ...settings, theme }
    await persistContent('settings', next, setSettings, `${theme} theme activated.`)
  }

  const handleToggleSetting = async (key) => {
    const next = { ...settings, [key]: !settings[key] }
    await persistContent('settings', next, setSettings, 'Settings updated.')
  }

  const handleChangePasscode = async (e) => {
    e.preventDefault()
    if (passForm.next.trim().length < 6) {
      setPassError('New password must be at least 6 characters.')
      return
    }
    if (passForm.next.trim() !== passForm.confirm.trim()) {
      setPassError('New password and confirmation do not match.')
      return
    }
    const user = auth.currentUser
    if (!user?.email) {
      setPassError('Sign in again before changing your password.')
      return
    }

    try {
      const credential = EmailAuthProvider.credential(user.email, passForm.current)
      await reauthenticateWithCredential(user, credential)
      await updatePassword(user, passForm.next.trim())
      setPassForm({ current: '', next: '', confirm: '' })
      setPassError('')
      showToast('Firebase account password updated.')
    } catch (error) {
      console.error('Unable to update Firebase admin password:', error)
      setPassError(error.message)
    }
  }

  const handleImageUpload = async (file, callback) => {
    if (!file) return
    try {
      callback(await uploadContentImage(file))
    } catch (error) {
      console.error('Unable to upload admin image:', error)
      showToast(`Image upload failed: ${error.message}`)
    }
  }

  const handleSaveItem = async (e) => {
    e.preventDefault()
    if (!newItem.title.trim() || !newItem.image.trim()) {
      showToast('Please enter a title and upload or provide a photo.')
      return
    }

    if (editingItemId) {
      const next = items.map((item) =>
        item.id === editingItemId
          ? {
              ...item,
              productId: newItem.productId.trim() || item.productId,
              title: newItem.title.trim(),
              category: newItem.category,
              price: newItem.price.trim() || item.price,
              weight: newItem.weight.trim() || item.weight,
              metal: newItem.metal.trim() || item.metal,
              craftsmanship: newItem.craftsmanship.trim() || item.craftsmanship,
              description: newItem.description.trim() || item.description,
              tags: Array.from(new Set([...(item.tags || []), newItem.tag])),
              image: newItem.image,
              images:
                item.images && item.images.length > 0
                  ? [newItem.image, ...item.images.filter((src) => src !== newItem.image)]
                  : [newItem.image],
            }
          : item
      )
      if (!(await persistContent('items', next, setItems, 'Product updated and synced to website.'))) return
      setEditingItemId(null)
    } else {
      const seq = nextUid()
      const idSlug = `${newItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${seq}`
      const created = {
        id: idSlug,
        productId: newItem.productId.trim() || `MJ-${seq}`,
        title: newItem.title.trim(),
        category: newItem.category,
        price: newItem.price.trim() || 'On Request',
        weight: newItem.weight.trim() || 'Showroom Verified',
        availability: 'Available in Showroom',
        tags: ['trending', newItem.tag],
        metal: newItem.metal.trim() || '22K Pure Gold',
        craftsmanship: newItem.craftsmanship.trim() || 'Crafted for Maruti Jewellers',
        description:
          newItem.description.trim() ||
          'Finely crafted ornament available at our Monda Market showroom.',
        image: newItem.image,
        images: [newItem.image],
      }
      const next = [created, ...items]
      if (!(await persistContent('items', next, setItems, 'Item added and published to website.'))) return
    }

    setNewItem({
      productId: '',
      title: '',
      category: 'Gold Jewellery',
      tag: 'gold',
      price: '',
      weight: '',
      metal: '22K Pure Gold',
      craftsmanship: '',
      description: '',
      image: '',
    })
  }

  const handleEditItem = (item) => {
    setEditModal({
      type: 'item',
      data: {
        id: item.id,
        productId: item.productId || '',
        title: item.title || '',
        category: item.category || 'Gold Jewellery',
        tag: item.tags?.[0] || 'gold',
        price: item.price || '',
        weight: item.weight || '',
        metal: item.metal || '22K Pure Gold',
        craftsmanship: item.craftsmanship || '',
        description: item.description || '',
        image: item.image || '',
      },
    })
  }

  const handleDeleteItem = async (id) => {
    const next = items.filter((item) => item.id !== id)
    await persistContent('items', next, setItems, 'Item removed.')
  }

  const handleAddCategory = async (e) => {
    e.preventDefault()
    if (!newCat.label.trim()) return
    const idSlug = `${newCat.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${nextUid()}`
    const created = {
      id: idSlug,
      label: newCat.label.trim(),
      metalType: newCat.metalType,
      active: true,
    }
    const next = [...categories, created]
    if (!(await persistContent('categories', next, setCategories, 'Category added.'))) return
    setNewCat({ label: '', metalType: 'Gold' })
  }

  const handleToggleCategory = async (id) => {
    const next = categories.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    await persistContent('categories', next, setCategories, 'Category status updated.')
  }

  const handleDeleteCategory = async (id) => {
    const next = categories.filter((c) => c.id !== id)
    await persistContent('categories', next, setCategories, 'Category deleted.')
  }

  const handleAddUser = async (e) => {
    e.preventDefault()
    if (!newUser.name.trim() || !newUser.email.trim()) return
    const created = {
      id: `usr-${nextUid()}`,
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      phone: newUser.phone.trim() || '+91 90323 33537',
      role: newUser.role,
      status: 'Active',
    }
    const next = [created, ...users]
    if (!(await persistContent('users', next, setUsers, 'User added.'))) return
    setNewUser({ name: '', email: '', phone: '', role: 'Editor' })
  }

  const handleToggleUserStatus = async (id) => {
    const next = users.map((u) =>
      u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
    )
    await persistContent('users', next, setUsers, 'User status updated.')
  }

  const handleDeleteUser = async (id) => {
    const next = users.filter((u) => u.id !== id)
    await persistContent('users', next, setUsers, 'User removed.')
  }

  const handleAddOffer = async (e) => {
    e.preventDefault()
    if (!newOffer.title.trim()) return
    const created = {
      id: `offer-${nextUid()}`,
      ...newOffer,
      active: true,
    }
    const next = [created, ...offers]
    if (!(await persistContent('offers', next, setOffers, 'Offer added.'))) return
    setNewOffer({ title: '', badge: 'Showroom Offer', description: '', validUntil: '', image: '' })
  }

  const handleDeleteOffer = async (id) => {
    const next = offers.filter((o) => o.id !== id)
    await persistContent('offers', next, setOffers, 'Offer deleted.')
  }

  const handleToggleOfferPopup = async (id) => {
    const next = offers.map((o) => (o.id === id ? { ...o, showPopup: !o.showPopup } : o))
    await persistContent('offers', next, setOffers, 'Offer popup setting updated.')
  }

  const handleSaveReview = async (e) => {
    e.preventDefault()
    if (!newReview.name.trim() || !newReview.comment.trim()) return

    if (editingReviewId) {
      const next = reviews.map((r) =>
        r.id === editingReviewId
          ? {
              ...r,
              name: newReview.name.trim(),
              city: newReview.city.trim() || 'Secunderabad',
              collection: newReview.collection,
              rating: Number(newReview.rating) || 5,
              title: newReview.title.trim() || 'Showroom Experience',
              comment: newReview.comment.trim(),
              photo: newReview.photo || r.photo,
            }
          : r
      )
      if (!(await persistContent('reviews', next, setReviews, 'Review updated.'))) return
      setEditingReviewId(null)
    } else {
      const created = {
        id: `rev-${nextUid()}`,
        name: newReview.name.trim(),
        city: newReview.city.trim() || 'Secunderabad',
        collection: newReview.collection,
        rating: Number(newReview.rating) || 5,
        date: 'Verified Visit',
        title: newReview.title.trim() || 'Showroom Experience',
        comment: newReview.comment.trim(),
        photo: newReview.photo || '/images/real/customer-counter-1.jpg',
      }
      const next = [created, ...reviews]
      if (!(await persistContent('reviews', next, setReviews, 'Review published.'))) return
    }

    setNewReview({
      name: '',
      city: 'Secunderabad',
      collection: 'Gold Ornaments',
      rating: 5,
      title: '',
      comment: '',
      photo: '',
    })
  }

  const handleEditReview = (rev) => {
    setEditModal({
      type: 'review',
      data: {
        id: rev.id,
        name: rev.name || '',
        city: rev.city || 'Secunderabad',
        collection: rev.collection || 'Gold Ornaments',
        rating: rev.rating || 5,
        title: rev.title || '',
        comment: rev.comment || '',
        photo: rev.photo || '',
      },
    })
  }

  const handleEditCategory = (cat) => {
    setEditModal({
      type: 'category',
      data: {
        id: cat.id,
        label: cat.label || '',
        metalType: cat.metalType || 'Gold',
        active: Boolean(cat.active),
      },
    })
  }

  const handleEditOffer = (offer) => {
    setEditModal({
      type: 'offer',
      data: {
        id: offer.id,
        title: offer.title || '',
        badge: offer.badge || '',
        validUntil: offer.validUntil || '',
        description: offer.description || '',
        image: offer.image || '',
      },
    })
  }

  const handleEditUser = (usr) => {
    setEditModal({
      type: 'user',
      data: {
        id: usr.id,
        name: usr.name || '',
        email: usr.email || '',
        phone: usr.phone || '',
        role: usr.role || 'Editor',
        status: usr.status || 'Active',
      },
    })
  }

  const handleSaveEditModal = async (e) => {
    e.preventDefault()
    if (!editModal) return
    const { type, data } = editModal

    if (type === 'item') {
      if (!data.title.trim()) return
      const next = items.map((item) =>
        item.id === data.id
          ? {
              ...item,
              productId: data.productId.trim() || item.productId,
              title: data.title.trim(),
              category: data.category,
              tags: [data.tag],
              price: data.price || item.price,
              weight: data.weight || item.weight,
              metal: data.metal || item.metal,
              craftsmanship: data.craftsmanship || item.craftsmanship,
              description: data.description || item.description,
              image: data.image || item.image,
            }
          : item
      )
      if (!(await persistContent('items', next, setItems, 'Product updated.'))) return
    } else if (type === 'review') {
      if (!data.name.trim() || !data.comment.trim()) return
      const next = reviews.map((r) =>
        r.id === data.id
          ? {
              ...r,
              name: data.name.trim(),
              city: data.city || 'Secunderabad',
              collection: data.collection || 'Gold Ornaments',
              rating: Number(data.rating) || 5,
              title: data.title.trim() || 'Client Review',
              comment: data.comment.trim(),
              photo: data.photo || r.photo,
            }
          : r
      )
      if (!(await persistContent('reviews', next, setReviews, 'Review updated.'))) return
    } else if (type === 'category') {
      if (!data.label.trim()) return
      const next = categories.map((c) =>
        c.id === data.id
          ? {
              ...c,
              label: data.label.trim(),
              metalType: data.metalType,
              active: data.active,
            }
          : c
      )
      if (!(await persistContent('categories', next, setCategories, 'Category updated.'))) return
    } else if (type === 'offer') {
      if (!data.title.trim()) return
      const next = offers.map((o) =>
        o.id === data.id
          ? {
              ...o,
              title: data.title.trim(),
              badge: data.badge.trim(),
              validUntil: data.validUntil.trim(),
              description: data.description.trim(),
              image: data.image || '',
            }
          : o
      )
      if (!(await persistContent('offers', next, setOffers, 'Offer updated.'))) return
    } else if (type === 'user') {
      if (!data.name.trim() || !data.email.trim()) return
      const next = users.map((u) =>
        u.id === data.id
          ? {
              ...u,
              name: data.name.trim(),
              email: data.email.trim(),
              phone: data.phone.trim(),
              role: data.role,
              status: data.status,
            }
          : u
      )
      if (!(await persistContent('users', next, setUsers, 'User updated.'))) return
    }

    setEditModal(null)
  }

  const handleDeleteReview = async (id) => {
    const next = reviews.filter((r) => r.id !== id)
    await persistContent('reviews', next, setReviews, 'Review deleted.')
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    await persistContent('profile', profile, setProfile, 'Showroom profile saved.')
  }

  const handleSaveLegal = async (e) => {
    e.preventDefault()
    await persistContent('legal', legal, setLegal, 'Legal pages updated.')
  }

  if (authChecking) {
    return <div className="admin-login-page"><p>Connecting to Firebase…</p></div>
  }

  if (authed && credentialChangeRequired) {
    return (
      <div className={`admin-login-page ${settings.theme === 'dark' ? 'admin-shell--dark' : ''}`}>
        <div className="admin-login-card">
          <div className="admin-login-card__brand">
            <img src="/logo.png" alt="Maruti Jewellers" />
            <h1>Set Your Admin Login</h1>
            <p>
              Replace the temporary login before opening the admin portal. Your password is
              managed securely by Firebase Authentication, not stored in Firestore.
            </p>
          </div>

          <form onSubmit={handleFirstLoginCredentialChange} className="admin-login-form">
            <label htmlFor="temporary-admin-password">
              <Lock size={14} aria-hidden="true" />
              <span>Temporary Password</span>
            </label>
            <input
              id="temporary-admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={credentialForm.currentPassword}
              onChange={(e) =>
                setCredentialForm({ ...credentialForm, currentPassword: e.target.value })
              }
            />

            <label htmlFor="new-admin-email">
              <User size={14} aria-hidden="true" />
              <span>New Admin Email (Login Username)</span>
            </label>
            <input
              id="new-admin-email"
              type="email"
              autoComplete="username"
              required
              value={credentialForm.email}
              onChange={(e) =>
                setCredentialForm({ ...credentialForm, email: e.target.value })
              }
            />

            <label htmlFor="new-admin-password">
              <Lock size={14} aria-hidden="true" />
              <span>New Password</span>
            </label>
            <input
              id="new-admin-password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
              value={credentialForm.newPassword}
              onChange={(e) =>
                setCredentialForm({ ...credentialForm, newPassword: e.target.value })
              }
            />

            <label htmlFor="confirm-admin-password">
              <Lock size={14} aria-hidden="true" />
              <span>Confirm New Password</span>
            </label>
            <input
              id="confirm-admin-password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
              value={credentialForm.confirmPassword}
              onChange={(e) =>
                setCredentialForm({ ...credentialForm, confirmPassword: e.target.value })
              }
            />

            {credentialError && <span className="admin-error">{credentialError}</span>}
            <button type="submit" className="admin-btn admin-btn--primary" disabled={credentialSaving}>
              {credentialSaving ? 'Updating Login…' : 'Save New Login'}
            </button>
          </form>

          <button type="button" className="admin-back-home" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </div>
    )
  }

  if (!authed) {
    return (
      <div className={`admin-login-page ${settings.theme === 'dark' ? 'admin-shell--dark' : ''}`}>
        <div className="admin-login-card">
          <div className="admin-login-card__brand">
            <img src="/logo.png" alt="Maruti Jewellers" />
            <h1>Maruti Jewellers Admin</h1>
            <p>Manage products, categories, users, reviews, and showroom settings.</p>
          </div>

          <form onSubmit={handleLogin} className="admin-login-form">
            <label htmlFor="admin-email">
              <Lock size={14} aria-hidden="true" />
              <span>Firebase Admin Email</span>
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="admin@example.com"
            />
            <label htmlFor="admin-password">
              <Lock size={14} aria-hidden="true" />
              <span>Password</span>
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Firebase account password"
            />
            {loginError && <span className="admin-error">{loginError}</span>}
            <button type="submit" className="admin-btn admin-btn--primary">
              Sign In with Firebase
            </button>
          </form>

          <Link to="/" className="admin-back-home">
            &larr; Return to Website
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={`admin-shell ${settings.theme === 'dark' ? 'admin-shell--dark' : ''}`}>
      <SEO page="admin" />
      {/* Top Admin Bar with Theme Toggle & Logout Button at Top Right */}
      <header className="admin-topbar">
        <div className="admin-topbar__left">
          <button
            type="button"
            className="admin-mobile-menu-btn"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <img src="/logo.png" alt="" className="admin-topbar__logo" />
          <div>
            <strong className="admin-topbar__title">Maruti Jewellers</strong>
            <span className="admin-topbar__sub">Admin Management Portal</span>
          </div>
        </div>

        <div className="admin-topbar__right">
          <button
            type="button"
            onClick={toggleTheme}
            className="admin-btn admin-btn--ghost"
            aria-label={settings.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {settings.theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{settings.theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <Link to="/" className="admin-btn admin-btn--ghost" target="_blank" rel="noreferrer">
            <ExternalLink size={15} aria-hidden="true" />
            <span>View Site</span>
          </Link>
          <button type="button" onClick={handleLogout} className="admin-btn admin-btn--logout">
            <LogOut size={16} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {toast && (
        <div className="admin-toast" role="status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      <div className="admin-layout">
        {mobileNavOpen && (
          <div
            className="admin-sidebar-backdrop"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
        )}
        {/* Sidebar Navigation */}
        <aside
          className={`admin-sidebar ${mobileNavOpen ? 'admin-sidebar--open' : ''}`}
          aria-label="Admin sections"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                className={`admin-nav-item ${activeTab === tab.id ? 'admin-nav-item--active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id)
                  setEditModal(null)
                  setMobileNavOpen(false)
                }}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          {!editModal && activeTab === 'dashboard' && (
            <div className="admin-section">
              <h1 className="admin-h1">Dashboard Overview</h1>
              <div className="admin-stats">
                <div className="admin-stat-card">
                  <span>Products &amp; Jewellery</span>
                  <strong>{items.length}</strong>
                </div>
                <div className="admin-stat-card">
                  <span>Gold &amp; Metal Categories</span>
                  <strong>{categories.filter((c) => c.active).length}</strong>
                </div>
                <div className="admin-stat-card">
                  <span>Customer Reviews</span>
                  <strong>{reviews.length}</strong>
                </div>
                <div className="admin-stat-card">
                  <span>Admin &amp; Staff Users</span>
                  <strong>{users.length}</strong>
                </div>
              </div>

              <div className="admin-panel">
                <h2>Quick Actions</h2>
                <div className="admin-quick-actions">
                  <button type="button" className="admin-btn admin-btn--primary" onClick={() => setActiveTab('products')}>
                    <Plus size={16} /> Add Product Photo
                  </button>
                  <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setActiveTab('categories')}>
                    <Layers size={16} /> Gold &amp; Categories
                  </button>
                  <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setActiveTab('users')}>
                    <Users size={16} /> User Management
                  </button>
                  <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setActiveTab('settings')}>
                    <SettingsIcon size={16} /> Settings &amp; Theme
                  </button>
                </div>
              </div>
            </div>
          )}

          {!editModal && activeTab === 'profile' && (
            <div className="admin-section">
              <h1 className="admin-h1">Showroom Profile</h1>
              <form onSubmit={handleSaveProfile} className="admin-panel admin-form">
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Business Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Phone / WhatsApp</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Showroom Hours</label>
                    <input
                      type="text"
                      value={profile.hours}
                      onChange={(e) => setProfile({ ...profile, hours: e.target.value })}
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label>Showroom Address</label>
                  <textarea
                    rows={2}
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  />
                </div>
                <button type="submit" className="admin-btn admin-btn--primary">
                  Save Profile
                </button>
              </form>
            </div>
          )}

          {!editModal && (activeTab === 'products' || activeTab === 'jewellery') && (
            <div className="admin-section">
              <h1 className="admin-h1">
                {activeTab === 'products' ? 'Products Manager' : 'Jewellery Showcase Manager'}
              </h1>

              <form ref={itemFormRef} onSubmit={handleSaveItem} className="admin-panel admin-form">
                <h2>
                  {editingItemId ? 'Edit Existing Product' : 'Add New Item with Real-Time Photo'}
                </h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Product Name *</label>
                    <input
                      type="text"
                      value={newItem.title}
                      onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                      placeholder="e.g. Lakshmi Temple Haram"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Product ID</label>
                    <input
                      type="text"
                      value={newItem.productId}
                      onChange={(e) => setNewItem({ ...newItem, productId: e.target.value })}
                      placeholder="e.g. MJ-TM-201"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Category</label>
                    <select
                      value={newItem.tag}
                      onChange={(e) => {
                        const cat = categories.find((c) => c.id === e.target.value)
                        setNewItem({
                          ...newItem,
                          tag: e.target.value,
                          category: cat ? cat.label : 'Gold Jewellery',
                        })
                      }}
                    >
                      {categories.filter((category) => category.active).map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="admin-field">
                    <label>Indicative Price</label>
                    <input
                      type="text"
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                      placeholder="e.g. ₹1,45,000"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Approx. Weight</label>
                    <input
                      type="text"
                      value={newItem.weight}
                      onChange={(e) => setNewItem({ ...newItem, weight: e.target.value })}
                      placeholder="e.g. 18.5 g"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Upload Real-Time Photo *</label>
                    <label className="admin-upload">
                      <Upload size={16} aria-hidden="true" />
                      <span>{newItem.image ? 'Photo Selected' : 'Choose Image File'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setNewItem((p) => ({ ...p, image: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-field">
                  <label>Description</label>
                  <textarea
                    rows={2}
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    placeholder="Brief description of the ornament..."
                  />
                </div>

                <div className="admin-quick-actions">
                  <button type="submit" className="admin-btn admin-btn--primary">
                    <Plus size={16} />{' '}
                    {editingItemId
                      ? 'Update Product'
                      : `Add to ${activeTab === 'products' ? 'Products' : 'Jewellery'}`}
                  </button>
                  {editingItemId && (
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary"
                      onClick={() => {
                        setEditingItemId(null)
                        setNewItem({
                          productId: '',
                          title: '',
                          category: 'Gold Jewellery',
                          tag: 'gold',
                          price: '',
                          weight: '',
                          metal: '22K Pure Gold',
                          craftsmanship: '',
                          description: '',
                          image: '',
                        })
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>

              <div className="admin-items-grid">
                {items.map((item) => (
                  <div key={item.id} className="admin-item-card">
                    <img src={item.image} alt={item.title} className="admin-item-card__img" />
                    <div className="admin-item-card__body">
                      <span className="admin-item-card__pid">{item.productId}</span>
                      <h3>{item.title}</h3>
                      <p>
                        {item.category} • {item.price}
                      </p>
                      <div className="admin-card-actions">
                        <button
                          type="button"
                          className="admin-btn admin-btn--secondary"
                          onClick={() => handleEditItem(item)}
                        >
                          <Pencil size={13} /> Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Categories Section (Gold, Diamond, Platinum, Silver, etc.) */}
          {!editModal && activeTab === 'categories' && (
            <div className="admin-section">
              <h1 className="admin-h1">Categories Manager ({categories.length})</h1>

              <form onSubmit={handleAddCategory} className="admin-panel admin-form">
                <h2>Add Jewellery Category</h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Category Name *</label>
                    <input
                      type="text"
                      value={newCat.label}
                      onChange={(e) => setNewCat({ ...newCat, label: e.target.value })}
                      placeholder="e.g. 22K Gold Chains"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Metal / Domain</label>
                    <select
                      value={newCat.metalType}
                      onChange={(e) => setNewCat({ ...newCat, metalType: e.target.value })}
                    >
                      <option value="Gold">Gold</option>
                      <option value="Diamond">Diamond</option>
                      <option value="Platinum">Platinum</option>
                      <option value="Silver">Silver</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="admin-btn admin-btn--primary">
                  <Plus size={16} /> Add Category
                </button>
              </form>

              <div className="admin-list">
                {categories.map((cat) => (
                  <div key={cat.id} className="admin-list-row">
                    <div>
                      <span className="admin-pill">{cat.metalType}</span>
                      <h3>{cat.label}</h3>
                      <p>Status: {cat.active ? 'Active' : 'Hidden'}</p>
                    </div>
                    <div className="admin-card-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() => handleEditCategory(cat)}
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() => handleToggleCategory(cat.id)}
                      >
                        {cat.active ? 'Disable' : 'Enable'}
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn--danger"
                        onClick={() => handleDeleteCategory(cat.id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!editModal && activeTab === 'offers' && (
            <div className="admin-section">
              <h1 className="admin-h1">Offers Manager</h1>
              <form onSubmit={handleAddOffer} className="admin-panel admin-form">
                <h2>Create New Offer</h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Offer Title *</label>
                    <input
                      type="text"
                      value={newOffer.title}
                      onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                      placeholder="e.g. Festive Making Charges Offer"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Badge</label>
                    <input
                      type="text"
                      value={newOffer.badge}
                      onChange={(e) => setNewOffer({ ...newOffer, badge: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Valid Until</label>
                    <input
                      type="text"
                      value={newOffer.validUntil}
                      onChange={(e) => setNewOffer({ ...newOffer, validUntil: e.target.value })}
                      placeholder="e.g. 31 Dec 2025"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Upload Offer Image</label>
                    <label className="admin-upload">
                      <Upload size={16} aria-hidden="true" />
                      <span>{newOffer.image ? 'Image Selected' : 'Choose Offer Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setNewOffer((p) => ({ ...p, image: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
                <div className="admin-field">
                  <label>Offer Details</label>
                  <textarea
                    rows={2}
                    value={newOffer.description}
                    onChange={(e) => setNewOffer({ ...newOffer, description: e.target.value })}
                  />
                </div>
                <button type="submit" className="admin-btn admin-btn--primary">
                  <Plus size={16} /> Add Offer
                </button>
              </form>

              <div className="admin-list">
                {offers.map((offer) => (
                  <div key={offer.id} className="admin-list-row">
                    <div className="admin-offer-info">
                      <label className="admin-offer-check" title="Show this offer as website popup">
                        <input
                          type="checkbox"
                          checked={Boolean(offer.showPopup)}
                          onChange={() => handleToggleOfferPopup(offer.id)}
                        />
                        <span>Popup</span>
                      </label>
                      {offer.image && (
                        <img src={offer.image} alt={offer.title} className="admin-offer-thumb" />
                      )}
                      <div className="admin-offer-text">
                        <span className="admin-pill">{offer.badge}</span>
                        <h3>{offer.title}</h3>
                        <p>{offer.description}</p>
                      </div>
                    </div>
                    <div className="admin-card-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() => handleEditOffer(offer)}
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn--danger"
                        onClick={() => handleDeleteOffer(offer.id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!editModal && activeTab === 'reviews' && (
            <div className="admin-section">
              <h1 className="admin-h1">Reviews Manager ({reviews.length})</h1>
              {pendingReviews.length > 0 && (
                <div className="admin-panel">
                  <h2>Customer Reviews Awaiting Approval ({pendingReviews.length})</h2>
                  <div className="admin-list">
                    {pendingReviews.map((submission) => (
                      <div key={submission.id} className="admin-list-row">
                        <div>
                          <span className="admin-pill">{submission.rating} stars</span>
                          <h3>{submission.title}</h3>
                          <p>{submission.name} · {submission.city} · {submission.collection}</p>
                          <p>{submission.comment}</p>
                        </div>
                        <div className="admin-card-actions">
                          <button
                            type="button"
                            className="admin-btn admin-btn--primary"
                            onClick={() => handleApproveReviewSubmission(submission)}
                          >
                            <CheckCircle2 size={14} /> Approve
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn--danger"
                            onClick={() => handleDeleteReviewSubmission(submission.id)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <form ref={reviewFormRef} onSubmit={handleSaveReview} className="admin-panel admin-form">
                <h2>{editingReviewId ? 'Edit Customer Review' : 'Add Customer Review with Photo'}</h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Customer Name *</label>
                    <input
                      type="text"
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>City</label>
                    <input
                      type="text"
                      value={newReview.city}
                      onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Headline</label>
                    <input
                      type="text"
                      value={newReview.title}
                      onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                      placeholder="e.g. Memorable Visit"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Rating (1–5)</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                    >
                      {[5, 4, 3, 2, 1].map((r) => (
                        <option key={r} value={r}>
                          {r} Stars
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="admin-field">
                    <label>Upload Customer Photo</label>
                    <label className="admin-upload">
                      <Upload size={16} aria-hidden="true" />
                      <span>{newReview.photo ? 'Photo Selected' : 'Choose Image File'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setNewReview((p) => ({ ...p, photo: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-field">
                  <label>Or Select Showroom / Gallery Photo</label>
                  <div className="admin-preset-row">
                    {PRESET_GALLERY.map((src) => (
                      <button
                        key={src}
                        type="button"
                        className={`admin-preset-thumb ${
                          newReview.photo === src ? 'admin-preset-thumb--active' : ''
                        }`}
                        onClick={() => setNewReview((p) => ({ ...p, photo: src }))}
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="admin-field">
                  <label>Review Comment *</label>
                  <textarea
                    rows={2}
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  />
                </div>
                <div className="admin-quick-actions">
                  <button type="submit" className="admin-btn admin-btn--primary">
                    <Plus size={16} /> {editingReviewId ? 'Update Review' : 'Publish Review'}
                  </button>
                  {editingReviewId && (
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary"
                      onClick={() => {
                        setEditingReviewId(null)
                        setNewReview({
                          name: '',
                          city: 'Secunderabad',
                          collection: 'Gold Ornaments',
                          rating: 5,
                          title: '',
                          comment: '',
                          photo: '',
                        })
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>

              <div className="admin-items-grid">
                {reviews.map((rev) => (
                  <div key={rev.id} className="admin-item-card">
                    {rev.photo && (
                      <img src={rev.photo} alt={rev.name} className="admin-item-card__img" />
                    )}
                    <div className="admin-item-card__body">
                      <span className="admin-item-card__pid">
                        {rev.rating} ★ • {rev.city}
                      </span>
                      <h3>{rev.name}</h3>
                      <p>{rev.comment}</p>
                      <div className="admin-card-actions">
                        <button
                          type="button"
                          className="admin-btn admin-btn--secondary"
                          onClick={() => handleEditReview(rev)}
                        >
                          <Pencil size={13} /> Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          onClick={() => handleDeleteReview(rev.id)}
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* User Management Section */}
          {!editModal && activeTab === 'users' && (
            <div className="admin-section">
              <h1 className="admin-h1">User Management ({users.length})</h1>

              <form onSubmit={handleAddUser} className="admin-panel admin-form">
                <h2>Add Staff / Admin User</h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      value={newUser.name}
                      onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                      placeholder="e.g. Rajesh Kumar"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      placeholder="staff@marutijewellery.com"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={newUser.phone}
                      onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                      placeholder="+91 90323 33537"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Role</label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    >
                      <option value="Super Admin">Super Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="Editor">Editor</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="admin-btn admin-btn--primary">
                  <Plus size={16} /> Add User
                </button>
              </form>

              <div className="admin-list">
                {users.map((usr) => (
                  <div key={usr.id} className="admin-list-row">
                    <div>
                      <span className="admin-pill">
                        {usr.role} • {usr.status}
                      </span>
                      <h3>{usr.name}</h3>
                      <p>
                        {usr.email} • {usr.phone}
                      </p>
                    </div>
                    <div className="admin-card-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() => handleEditUser(usr)}
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() => handleToggleUserStatus(usr.id)}
                      >
                        {usr.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn--danger"
                        onClick={() => handleDeleteUser(usr.id)}
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!editModal && activeTab === 'legal' && (
            <div className="admin-section">
              <h1 className="admin-h1">Legal Pages</h1>
              <form onSubmit={handleSaveLegal} className="admin-panel admin-form">
                <div className="admin-field">
                  <label>Privacy Policy</label>
                  <textarea
                    rows={4}
                    value={legal.privacy}
                    onChange={(e) => setLegal({ ...legal, privacy: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Terms &amp; Conditions</label>
                  <textarea
                    rows={4}
                    value={legal.terms}
                    onChange={(e) => setLegal({ ...legal, terms: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Purity &amp; Quality Policy</label>
                  <textarea
                    rows={4}
                    value={legal.purity}
                    onChange={(e) => setLegal({ ...legal, purity: e.target.value })}
                  />
                </div>
                <button type="submit" className="admin-btn admin-btn--primary">
                  Save Legal Pages
                </button>
              </form>
            </div>
          )}

          {/* Settings Section */}
          {!editModal && activeTab === 'settings' && (
            <div className="admin-section">
              <h1 className="admin-h1">Admin Settings</h1>

              {/* Appearance / Theme */}
              <div className="admin-panel">
                <h2>Appearance &amp; Theme</h2>
                <div className="admin-theme-picker">
                  <button
                    type="button"
                    className={`admin-theme-card ${
                      settings.theme === 'light' ? 'admin-theme-card--active' : ''
                    }`}
                    onClick={() => handleSetTheme('light')}
                  >
                    <Sun size={20} />
                    <div>
                      <strong>Light Theme</strong>
                      <span>Warm ivory &amp; emerald</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`admin-theme-card ${
                      settings.theme === 'dark' ? 'admin-theme-card--active' : ''
                    }`}
                    onClick={() => handleSetTheme('dark')}
                  >
                    <Moon size={20} />
                    <div>
                      <strong>Dark Theme</strong>
                      <span>Deep charcoal &amp; gold</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Firebase account password */}
              <form onSubmit={handleChangePasscode} className="admin-panel admin-form">
                <h2>Security: Change Firebase Password</h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Current Password</label>
                    <input
                      type="password"
                      value={passForm.current}
                      onChange={(e) => setPassForm({ ...passForm, current: e.target.value })}
                      placeholder="Current Firebase password"
                    />
                  </div>
                  <div className="admin-field">
                    <label>New Password</label>
                    <input
                      type="password"
                      value={passForm.next}
                      onChange={(e) => setPassForm({ ...passForm, next: e.target.value })}
                      placeholder="At least 6 characters"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      value={passForm.confirm}
                      onChange={(e) => setPassForm({ ...passForm, confirm: e.target.value })}
                      placeholder="Repeat new password"
                    />
                  </div>
                </div>
                {passError && <span className="admin-error">{passError}</span>}
                <div className="admin-quick-actions">
                  <button type="submit" className="admin-btn admin-btn--primary">
                    <Lock size={15} /> Update Password
                  </button>
                </div>
              </form>

              {/* Related Storefront & Portal Options */}
              <div className="admin-panel">
                <h2>Storefront &amp; Related Preferences</h2>
                <div className="admin-toggles-list">
                  <label className="admin-toggle-row">
                    <div>
                      <strong>Show Indicative Prices</strong>
                      <span>Display indicative showroom prices on product detail pages</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.showIndicativePrices}
                      onChange={() => handleToggleSetting('showIndicativePrices')}
                    />
                  </label>

                  <label className="admin-toggle-row">
                    <div>
                      <strong>Enable WhatsApp Floating Button</strong>
                      <span>Show quick WhatsApp enquiry launcher on customer pages</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.enableWhatsappFloat}
                      onChange={() => handleToggleSetting('enableWhatsappFloat')}
                    />
                  </label>

                  <label className="admin-toggle-row">
                    <div>
                      <strong>Showcase Maintenance Banner</strong>
                      <span>Flag storefront as undergoing scheduled catalogue updates</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.showcaseMaintenanceMode}
                      onChange={() => handleToggleSetting('showcaseMaintenanceMode')}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
          {editModal && (
            <div className="admin-section admin-edit-page">
              <div className="admin-edit-page__header">
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => setEditModal(null)}
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <h1 className="admin-h1" style={{ margin: 0 }}>
                  {editModal.type === 'item' && 'Edit Product / Jewellery'}
                  {editModal.type === 'review' && 'Edit Customer Review'}
                  {editModal.type === 'category' && 'Edit Category'}
                  {editModal.type === 'offer' && 'Edit Offer'}
                  {editModal.type === 'user' && 'Edit User'}
                </h1>
              </div>

              <div className="admin-panel" style={{ marginTop: '1rem' }}>
                <form onSubmit={handleSaveEditModal} className="admin-form">
                  {editModal.type === 'item' && (
                    <div className="admin-form-grid">
                      <div className="admin-field">
                        <label>Product ID</label>
                        <input
                          type="text"
                          value={editModal.data.productId}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, productId: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Title *</label>
                        <input
                          type="text"
                          required
                          value={editModal.data.title}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, title: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Category</label>
                        <select
                          value={editModal.data.category}
                          onChange={(e) => {
                            const val = e.target.value
                            const tag = val.toLowerCase().includes('diamond')
                              ? 'diamond'
                              : val.toLowerCase().includes('platinum')
                                ? 'platinum'
                                : val.toLowerCase().includes('silver')
                                  ? 'silver'
                                  : val.toLowerCase().includes('bridal')
                                    ? 'bridal'
                                    : 'gold'
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, category: val, tag },
                            }))
                          }}
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.label}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="admin-field">
                        <label>Price</label>
                        <input
                          type="text"
                          value={editModal.data.price}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, price: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Weight</label>
                        <input
                          type="text"
                          value={editModal.data.weight}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, weight: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Metal / Purity</label>
                        <input
                          type="text"
                          value={editModal.data.metal}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, metal: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Craftsmanship</label>
                        <input
                          type="text"
                          value={editModal.data.craftsmanship}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, craftsmanship: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Replace Photo</label>
                        <label className="admin-upload">
                          <Upload size={16} aria-hidden="true" />
                          <span>{editModal.data.image ? 'Photo Selected' : 'Choose Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageUpload(e.target.files?.[0], (url) =>
                                setEditModal((m) => ({
                                  ...m,
                                  data: { ...m.data, image: url },
                                }))
                              )
                            }
                          />
                        </label>
                      </div>
                      <div className="admin-field admin-field--full">
                        <label>Description</label>
                        <textarea
                          rows={2}
                          value={editModal.data.description}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, description: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>
                  )}

                  {editModal.type === 'review' && (
                    <div className="admin-form-grid">
                      <div className="admin-field">
                        <label>Customer Name *</label>
                        <input
                          type="text"
                          required
                          value={editModal.data.name}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, name: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>City</label>
                        <input
                          type="text"
                          value={editModal.data.city}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, city: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Collection</label>
                        <input
                          type="text"
                          value={editModal.data.collection}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, collection: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Rating</label>
                        <select
                          value={editModal.data.rating}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, rating: Number(e.target.value) },
                            }))
                          }
                        >
                          {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>
                              {n} Stars
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="admin-field">
                        <label>Review Title</label>
                        <input
                          type="text"
                          value={editModal.data.title}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, title: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Replace Photo</label>
                        <label className="admin-upload">
                          <Upload size={16} aria-hidden="true" />
                          <span>{editModal.data.photo ? 'Photo Selected' : 'Choose Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageUpload(e.target.files?.[0], (url) =>
                                setEditModal((m) => ({
                                  ...m,
                                  data: { ...m.data, photo: url },
                                }))
                              )
                            }
                          />
                        </label>
                      </div>
                      <div className="admin-field admin-field--full">
                        <label>Comment *</label>
                        <textarea
                          rows={3}
                          required
                          value={editModal.data.comment}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, comment: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>
                  )}

                  {editModal.type === 'category' && (
                    <div className="admin-form-grid">
                      <div className="admin-field">
                        <label>Category Name *</label>
                        <input
                          type="text"
                          required
                          value={editModal.data.label}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, label: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Metal / Domain</label>
                        <select
                          value={editModal.data.metalType}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, metalType: e.target.value },
                            }))
                          }
                        >
                          <option value="Gold">Gold</option>
                          <option value="Diamond">Diamond</option>
                          <option value="Platinum">Platinum</option>
                          <option value="Silver">Silver</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {editModal.type === 'offer' && (
                    <div className="admin-form-grid">
                      <div className="admin-field">
                        <label>Offer Title *</label>
                        <input
                          type="text"
                          required
                          value={editModal.data.title}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, title: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Badge</label>
                        <input
                          type="text"
                          value={editModal.data.badge}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, badge: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Valid Until</label>
                        <input
                          type="text"
                          value={editModal.data.validUntil}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, validUntil: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Offer Image</label>
                        <label className="admin-upload">
                          <Upload size={16} aria-hidden="true" />
                          <span>{editModal.data.image ? 'Image Selected' : 'Choose Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageUpload(e.target.files?.[0], (url) =>
                                setEditModal((m) => ({
                                  ...m,
                                  data: { ...m.data, image: url },
                                }))
                              )
                            }
                          />
                        </label>
                      </div>
                      <div className="admin-field admin-field--full">
                        <label>Offer Details</label>
                        <textarea
                          rows={2}
                          value={editModal.data.description}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, description: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>
                  )}

                  {editModal.type === 'user' && (
                    <div className="admin-form-grid">
                      <div className="admin-field">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          required
                          value={editModal.data.name}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, name: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Email Address *</label>
                        <input
                          type="email"
                          required
                          value={editModal.data.email}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, email: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          value={editModal.data.phone}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, phone: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Role</label>
                        <select
                          value={editModal.data.role}
                          onChange={(e) =>
                            setEditModal((m) => ({
                              ...m,
                              data: { ...m.data, role: e.target.value },
                            }))
                          }
                        >
                          <option value="Super Admin">Super Admin</option>
                          <option value="Manager">Manager</option>
                          <option value="Editor">Editor</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="admin-card-actions" style={{ marginTop: '16px' }}>
                    <button type="submit" className="admin-btn admin-btn--primary">
                      Save Changes
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary"
                      onClick={() => setEditModal(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Admin
