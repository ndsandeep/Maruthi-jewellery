import { JEWELLERY_ITEMS, COLLECTION_CATEGORIES } from '../constants/collections'
import { SAMPLE_REVIEWS } from '../constants/reviews'
import { BRAND_INFO } from '../constants/story'

const KEYS = {
  ITEMS: 'mj_admin_items_v1',
  REVIEWS: 'mj_admin_reviews_v1',
  OFFERS: 'mj_admin_offers_v1',
  PROFILE: 'mj_admin_profile_v1',
  LEGAL: 'mj_admin_legal_v1',
  AUTH: 'mj_admin_auth_v1',
  PASSCODE: 'mj_admin_passcode_v1',
  SETTINGS: 'mj_admin_settings_v1',
  CATEGORIES: 'mj_admin_categories_v1',
  USERS: 'mj_admin_users_v1',
}

export const DEFAULT_PASSCODE = 'maruti2025'

const DEFAULT_SETTINGS = {
  theme: 'light',
  showIndicativePrices: true,
  enableWhatsappFloat: true,
  showcaseMaintenanceMode: false,
  compactAdminCards: false,
}

const DEFAULT_CATEGORIES = COLLECTION_CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
  id: c.id,
  label: c.label,
  metalType: c.id.includes('diamond')
    ? 'Diamond'
    : c.id.includes('platinum')
      ? 'Platinum'
      : 'Gold',
  active: true,
}))

const DEFAULT_USERS = [
  {
    id: 'usr-1',
    name: 'Maruti Founder',
    email: 'founder@marutijewellery.com',
    phone: '+91 90323 33537',
    role: 'Super Admin',
    status: 'Active',
  },
  {
    id: 'usr-2',
    name: 'Showroom Manager',
    email: 'manager@marutijewellery.com',
    phone: '+91 90323 33537',
    role: 'Manager',
    status: 'Active',
  },
  {
    id: 'usr-3',
    name: 'Catalogue Editor',
    email: 'catalogue@marutijewellery.com',
    phone: '+91 90323 33537',
    role: 'Editor',
    status: 'Active',
  },
]

const DEFAULT_OFFERS = [
  {
    id: 'offer-1',
    title: 'Bridal Trousseau Consultation',
    badge: 'Showroom Exclusive',
    description:
      'Complimentary private styling & custom weight-planning for wedding gold ensembles.',
    validUntil: 'Ongoing 2025',
    active: true,
  },
  {
    id: 'offer-2',
    title: 'Silver Gifting Collection',
    badge: 'Festive Highlight',
    description:
      'Handpicked silver articles and framed keepsakes for housewarmings and ceremonies.',
    validUntil: 'Seasonal',
    active: true,
  },
]

const DEFAULT_LEGAL = {
  privacy:
    'Maruti Jewellers respects your privacy. Contact and enquiry details submitted through our website or WhatsApp enquiry forms are used solely to assist you with showroom appointments and jewellery information.',
  terms:
    'All jewellery weights, indicative prices, and specifications displayed on this showcase website are for reference. Final billing, net weight, and purity verification are provided in-person at our Monda Market, Secunderabad showroom.',
  purity:
    'Every gold ornament at Maruti Jewellers is offered with transparent purity details, purity verification where applicable, and clear weight and price calculation.',
}

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoreItems() {
  return readStore(KEYS.ITEMS, JEWELLERY_ITEMS)
}

export function saveStoreItems(items) {
  writeStore(KEYS.ITEMS, items)
}

export function getStoreReviews() {
  return readStore(KEYS.REVIEWS, SAMPLE_REVIEWS)
}

export function saveStoreReviews(reviews) {
  writeStore(KEYS.REVIEWS, reviews)
}

export function getStoreOffers() {
  return readStore(KEYS.OFFERS, DEFAULT_OFFERS)
}

export function saveStoreOffers(offers) {
  writeStore(KEYS.OFFERS, offers)
}

export function getStoreProfile() {
  return readStore(KEYS.PROFILE, BRAND_INFO)
}

export function saveStoreProfile(profile) {
  writeStore(KEYS.PROFILE, profile)
}

export function getStoreLegal() {
  return readStore(KEYS.LEGAL, DEFAULT_LEGAL)
}

export function saveStoreLegal(legal) {
  writeStore(KEYS.LEGAL, legal)
}

export function isAdminAuthenticated() {
  return readStore(KEYS.AUTH, false) === true
}

export function setAdminAuthenticated(val) {
  writeStore(KEYS.AUTH, Boolean(val))
}

export function getAdminPasscode() {
  return readStore(KEYS.PASSCODE, DEFAULT_PASSCODE)
}

export function saveAdminPasscode(code) {
  writeStore(KEYS.PASSCODE, code)
}

export function resetAdminPasscode() {
  writeStore(KEYS.PASSCODE, DEFAULT_PASSCODE)
  return DEFAULT_PASSCODE
}

export function getAdminSettings() {
  return readStore(KEYS.SETTINGS, DEFAULT_SETTINGS)
}

export function saveAdminSettings(settings) {
  writeStore(KEYS.SETTINGS, settings)
}

export function getStoreCategories() {
  return readStore(KEYS.CATEGORIES, DEFAULT_CATEGORIES)
}

export function saveStoreCategories(categories) {
  writeStore(KEYS.CATEGORIES, categories)
}

export function getAdminUsers() {
  return readStore(KEYS.USERS, DEFAULT_USERS)
}

export function saveAdminUsers(users) {
  writeStore(KEYS.USERS, users)
}
