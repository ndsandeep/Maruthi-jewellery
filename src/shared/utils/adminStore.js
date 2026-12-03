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

export const DEFAULT_SETTINGS = {
  theme: 'light',
  showIndicativePrices: true,
  enableWhatsappFloat: true,
  showcaseMaintenanceMode: false,
  compactAdminCards: false,
}

export const DEFAULT_CATEGORIES = COLLECTION_CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
  id: c.id,
  label: c.label,
  metalType: c.id.includes('diamond')
    ? 'Diamond'
    : c.id.includes('platinum')
      ? 'Platinum'
      : 'Gold',
  active: true,
}))

export const DEFAULT_USERS = [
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

export const DEFAULT_OFFERS = [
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

export const DEFAULT_LEGAL = {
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

export function getStoreItems() {
  return readStore(KEYS.ITEMS, JEWELLERY_ITEMS)
}

export function getStoreReviews() {
  return readStore(KEYS.REVIEWS, SAMPLE_REVIEWS)
}

export function getStoreOffers() {
  return readStore(KEYS.OFFERS, DEFAULT_OFFERS)
}

export function getStoreProfile() {
  return readStore(KEYS.PROFILE, BRAND_INFO)
}

export function getStoreLegal() {
  return readStore(KEYS.LEGAL, DEFAULT_LEGAL)
}

export function getAdminSettings() {
  return readStore(KEYS.SETTINGS, DEFAULT_SETTINGS)
}

export function getStoreCategories() {
  return readStore(KEYS.CATEGORIES, DEFAULT_CATEGORIES)
}

export function getAdminUsers() {
  return readStore(KEYS.USERS, DEFAULT_USERS)
}

export function clearLegacyAdminCredentials() {
  try {
    localStorage.removeItem(KEYS.AUTH)
    localStorage.removeItem(KEYS.PASSCODE)
  } catch (error) {
    console.error('Unable to remove the old local admin credentials:', error)
  }
}
