import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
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
  Pencil,
  Sun,
  Moon,
  RotateCcw,
  X,
} from 'lucide-react'
import {
  getStoreItems,
  saveStoreItems,
  getStoreReviews,
  saveStoreReviews,
  getStoreOffers,
  saveStoreOffers,
  getStoreProfile,
  saveStoreProfile,
  getStoreLegal,
  saveStoreLegal,
  isAdminAuthenticated,
  setAdminAuthenticated,
  getAdminPasscode,
  saveAdminPasscode,
  resetAdminPasscode,
  getAdminSettings,
  saveAdminSettings,
  getStoreCategories,
  saveStoreCategories,
  getAdminUsers,
  saveAdminUsers,
  DEFAULT_PASSCODE,
} from '../../shared/utils/adminStore'
import { COLLECTION_CATEGORIES } from '../../shared/constants/collections'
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
  const [authed, setAuthed] = useState(() => isAdminAuthenticated())
  const [passcodeInput, setPasscodeInput] = useState('')
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('dashboard')
  const [toast, setToast] = useState('')

  const [items, setItems] = useState(() => getStoreItems())
  const [reviews, setReviews] = useState(() => getStoreReviews())
  const [offers, setOffers] = useState(() => getStoreOffers())
  const [profile, setProfile] = useState(() => getStoreProfile())
  const [legal, setLegal] = useState(() => getStoreLegal())
  const [categories, setCategories] = useState(() => getStoreCategories())
  const [users, setUsers] = useState(() => getAdminUsers())
  const [settings, setSettings] = useState(() => getAdminSettings())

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

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    const currentStored = getAdminPasscode()
    if (passcodeInput.trim() === currentStored) {
      setAdminAuthenticated(true)
      setAuthed(true)
      setLoginError('')
    } else {
      setLoginError(`Invalid passcode. (Default passcode: ${DEFAULT_PASSCODE})`)
    }
  }

  const handleLogout = () => {
    setAdminAuthenticated(false)
    setAuthed(false)
    setPasscodeInput('')
  }

  const toggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark'
    const next = { ...settings, theme: nextTheme }
    setSettings(next)
    saveAdminSettings(next)
    showToast(`Switched to ${nextTheme} theme.`)
  }

  const handleToggleSetting = (key) => {
    const next = { ...settings, [key]: !settings[key] }
    setSettings(next)
    saveAdminSettings(next)
    showToast('Settings updated.')
  }

  const handleChangePasscode = (e) => {
    e.preventDefault()
    const currentStored = getAdminPasscode()
    if (passForm.current.trim() !== currentStored) {
      setPassError('Current passcode is incorrect.')
      return
    }
    if (passForm.next.trim().length < 6) {
      setPassError('New passcode must be at least 6 characters.')
      return
    }
    if (passForm.next.trim() !== passForm.confirm.trim()) {
      setPassError('New passcode and confirmation do not match.')
      return
    }
    saveAdminPasscode(passForm.next.trim())
    setPassForm({ current: '', next: '', confirm: '' })
    setPassError('')
    showToast('Admin passcode updated successfully.')
  }

  const handleResetPasscode = () => {
    const def = resetAdminPasscode()
    setPassForm({ current: '', next: '', confirm: '' })
    setPassError('')
    showToast(`Passcode reset to default (${def}).`)
  }

  const handleImageUpload = (file, callback) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSaveItem = (e) => {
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
      setItems(next)
      saveStoreItems(next)
      setEditingItemId(null)
      showToast('Product updated and synced to website.')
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
      setItems(next)
      saveStoreItems(next)
      showToast('Item added and published to website.')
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

  const handleDeleteItem = (id) => {
    const next = items.filter((item) => item.id !== id)
    setItems(next)
    saveStoreItems(next)
    showToast('Item removed.')
  }

  const handleAddCategory = (e) => {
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
    setCategories(next)
    saveStoreCategories(next)
    setNewCat({ label: '', metalType: 'Gold' })
    showToast('Category added.')
  }

  const handleToggleCategory = (id) => {
    const next = categories.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    setCategories(next)
    saveStoreCategories(next)
    showToast('Category status updated.')
  }

  const handleDeleteCategory = (id) => {
    const next = categories.filter((c) => c.id !== id)
    setCategories(next)
    saveStoreCategories(next)
    showToast('Category deleted.')
  }

  const handleAddUser = (e) => {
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
    setUsers(next)
    saveAdminUsers(next)
    setNewUser({ name: '', email: '', phone: '', role: 'Editor' })
    showToast('User added.')
  }

  const handleToggleUserStatus = (id) => {
    const next = users.map((u) =>
      u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
    )
    setUsers(next)
    saveAdminUsers(next)
    showToast('User status updated.')
  }

  const handleDeleteUser = (id) => {
    const next = users.filter((u) => u.id !== id)
    setUsers(next)
    saveAdminUsers(next)
    showToast('User removed.')
  }

  const handleAddOffer = (e) => {
    e.preventDefault()
    if (!newOffer.title.trim()) return
    const created = {
      id: `offer-${nextUid()}`,
      ...newOffer,
      active: true,
    }
    const next = [created, ...offers]
    setOffers(next)
    saveStoreOffers(next)
    setNewOffer({ title: '', badge: 'Showroom Offer', description: '', validUntil: '', image: '' })
    showToast('Offer added.')
  }

  const handleDeleteOffer = (id) => {
    const next = offers.filter((o) => o.id !== id)
    setOffers(next)
    saveStoreOffers(next)
    showToast('Offer deleted.')
  }

  const handleSaveReview = (e) => {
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
      setReviews(next)
      saveStoreReviews(next)
      setEditingReviewId(null)
      showToast('Review updated.')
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
      setReviews(next)
      saveStoreReviews(next)
      showToast('Review published.')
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

  const handleSaveEditModal = (e) => {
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
      setItems(next)
      saveStoreItems(next)
      showToast('Product updated.')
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
      setReviews(next)
      saveStoreReviews(next)
      showToast('Review updated.')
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
      setCategories(next)
      saveStoreCategories(next)
      showToast('Category updated.')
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
      setOffers(next)
      saveStoreOffers(next)
      showToast('Offer updated.')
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
      setUsers(next)
      saveAdminUsers(next)
      showToast('User updated.')
    }

    setEditModal(null)
  }

  const handleDeleteReview = (id) => {
    const next = reviews.filter((r) => r.id !== id)
    setReviews(next)
    saveStoreReviews(next)
    showToast('Review deleted.')
  }

  const handleSaveProfile = (e) => {
    e.preventDefault()
    saveStoreProfile(profile)
    showToast('Showroom profile saved.')
  }

  const handleSaveLegal = (e) => {
    e.preventDefault()
    saveStoreLegal(legal)
    showToast('Legal pages updated.')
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
            <label htmlFor="admin-passcode">
              <Lock size={14} aria-hidden="true" />
              <span>Admin Passcode</span>
            </label>
            <input
              id="admin-passcode"
              type="password"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Enter passcode (maruti2025)"
            />
            {loginError && <span className="admin-error">{loginError}</span>}
            <button type="submit" className="admin-btn admin-btn--primary">
              Sign In to Admin Portal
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
      {/* Top Admin Bar with Theme Toggle & Logout Button at Top Right */}
      <header className="admin-topbar">
        <div className="admin-topbar__left">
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
        {/* Sidebar Navigation */}
        <aside className="admin-sidebar" aria-label="Admin sections">
          {TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                className={`admin-nav-item ${activeTab === tab.id ? 'admin-nav-item--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          {activeTab === 'dashboard' && (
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

          {activeTab === 'profile' && (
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

          {(activeTab === 'products' || activeTab === 'jewellery') && (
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
                        const cat = COLLECTION_CATEGORIES.find((c) => c.id === e.target.value)
                        setNewItem({
                          ...newItem,
                          tag: e.target.value,
                          category: cat ? cat.label : 'Gold Jewellery',
                        })
                      }}
                    >
                      {COLLECTION_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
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
          {activeTab === 'categories' && (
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

          {activeTab === 'offers' && (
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
                      {offer.image && (
                        <img src={offer.image} alt={offer.title} className="admin-offer-thumb" />
                      )}
                      <div>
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

          {activeTab === 'reviews' && (
            <div className="admin-section">
              <h1 className="admin-h1">Reviews Manager ({reviews.length})</h1>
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
          {activeTab === 'users' && (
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

          {activeTab === 'legal' && (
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

          {/* Settings Section (Passcode, Reset Passcode, Dark/Light Theme & Related Options) */}
          {activeTab === 'settings' && (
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
                    onClick={() => {
                      const next = { ...settings, theme: 'light' }
                      setSettings(next)
                      saveAdminSettings(next)
                      showToast('Light theme activated.')
                    }}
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
                    onClick={() => {
                      const next = { ...settings, theme: 'dark' }
                      setSettings(next)
                      saveAdminSettings(next)
                      showToast('Dark theme activated.')
                    }}
                  >
                    <Moon size={20} />
                    <div>
                      <strong>Dark Theme</strong>
                      <span>Deep charcoal &amp; gold</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Change & Reset Passcode */}
              <form onSubmit={handleChangePasscode} className="admin-panel admin-form">
                <h2>Security: Change or Reset Passcode</h2>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Current Passcode</label>
                    <input
                      type="password"
                      value={passForm.current}
                      onChange={(e) => setPassForm({ ...passForm, current: e.target.value })}
                      placeholder="Current passcode"
                    />
                  </div>
                  <div className="admin-field">
                    <label>New Passcode</label>
                    <input
                      type="password"
                      value={passForm.next}
                      onChange={(e) => setPassForm({ ...passForm, next: e.target.value })}
                      placeholder="Min 6 characters"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Confirm New Passcode</label>
                    <input
                      type="password"
                      value={passForm.confirm}
                      onChange={(e) => setPassForm({ ...passForm, confirm: e.target.value })}
                      placeholder="Repeat new passcode"
                    />
                  </div>
                </div>
                {passError && <span className="admin-error">{passError}</span>}
                <div className="admin-quick-actions">
                  <button type="submit" className="admin-btn admin-btn--primary">
                    <Lock size={15} /> Update Passcode
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn--secondary"
                    onClick={handleResetPasscode}
                  >
                    <RotateCcw size={15} /> Reset to Default ({DEFAULT_PASSCODE})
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
            <div className="admin-modal-overlay" role="dialog" aria-modal="true">
              <div className="admin-modal">
                <div className="admin-modal__header">
                  <h2>
                    {editModal.type === 'item' && 'Edit Product / Jewellery'}
                    {editModal.type === 'review' && 'Edit Customer Review'}
                    {editModal.type === 'category' && 'Edit Category'}
                    {editModal.type === 'offer' && 'Edit Offer'}
                    {editModal.type === 'user' && 'Edit User'}
                  </h2>
                  <button
                    type="button"
                    className="admin-btn admin-btn--secondary"
                    onClick={() => setEditModal(null)}
                  >
                    <X size={16} /> Close
                  </button>
                </div>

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
