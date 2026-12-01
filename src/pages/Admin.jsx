import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  User,
  Package,
  Gem,
  Tag,
  MessageSquare,
  FileText,
  LogOut,
  Trash2,
  Plus,
  Upload,
  CheckCircle2,
  Lock,
  ExternalLink,
  Pencil,
  Sparkles,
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
} from '../utils/adminStore'
import { COLLECTION_CATEGORIES } from '../data/collections'
import './Admin.css'

let uidSeq = 200
const nextUid = () => String(++uidSeq)

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'jewellery', label: 'Jewellery', icon: Gem },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'legal', label: 'Legal Pages', icon: FileText },
]

function Admin() {
  const [authed, setAuthed] = useState(() => isAdminAuthenticated())
  const [passcode, setPasscode] = useState('')
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('dashboard')
  const [toast, setToast] = useState('')

  const [items, setItems] = useState(() => getStoreItems())
  const [reviews, setReviews] = useState(() => getStoreReviews())
  const [offers, setOffers] = useState(() => getStoreOffers())
  const [profile, setProfile] = useState(() => getStoreProfile())
  const [legal, setLegal] = useState(() => getStoreLegal())

  // New Product / Jewellery Form State
  const [newItem, setNewItem] = useState({
    productId: '',
    title: '',
    category: 'Gold Jewellery',
    tag: 'gold',
    price: '',
    weight: '',
    metal: '22K BIS Hallmarked Gold',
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
  })

  // New / Edit Review State
  const [editingReviewId, setEditingReviewId] = useState(null)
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

  const generateBrandedPhoto = (label, callback) => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 480
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const grad = ctx.createLinearGradient(0, 0, 640, 480)
    grad.addColorStop(0, '#0d4231')
    grad.addColorStop(1, '#1a5a44')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 640, 480)
    ctx.strokeStyle = '#ffd166'
    ctx.lineWidth = 4
    ctx.strokeRect(24, 24, 592, 432)
    ctx.fillStyle = '#ffd166'
    ctx.font = 'bold 34px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('MARUTI JEWELLERS', 320, 210)
    ctx.fillStyle = '#fdfbf7'
    ctx.font = '22px sans-serif'
    ctx.fillText(label || 'Showroom Showcase', 320, 260)
    callback(canvas.toDataURL('image/png'))
    showToast('Generated branded showcase image.')
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (passcode.trim() === 'maruti2025') {
      setAdminAuthenticated(true)
      setAuthed(true)
      setLoginError('')
    } else {
      setLoginError('Invalid passcode. Use demo passcode: maruti2025')
    }
  }

  const handleLogout = () => {
    setAdminAuthenticated(false)
    setAuthed(false)
    setPasscode('')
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

  const handleAddItem = (e) => {
    e.preventDefault()
    if (!newItem.title.trim() || !newItem.image.trim()) {
      showToast('Please enter a title and upload or provide a photo.')
      return
    }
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
      metal: newItem.metal.trim() || '22K BIS Hallmarked Gold',
      craftsmanship: newItem.craftsmanship.trim() || 'Crafted for Maruti Jewellers',
      description:
        newItem.description.trim() || 'Finely crafted ornament available at our Monda Market showroom.',
      image: newItem.image,
      images: [newItem.image],
    }
    const next = [created, ...items]
    setItems(next)
    saveStoreItems(next)
    setNewItem({
      productId: '',
      title: '',
      category: 'Gold Jewellery',
      tag: 'gold',
      price: '',
      weight: '',
      metal: '22K BIS Hallmarked Gold',
      craftsmanship: '',
      description: '',
      image: '',
    })
    showToast('Item added and published to website.')
  }

  const handleDeleteItem = (id) => {
    const next = items.filter((item) => item.id !== id)
    setItems(next)
    saveStoreItems(next)
    showToast('Item removed.')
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
    setNewOffer({ title: '', badge: 'Showroom Offer', description: '', validUntil: '' })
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
    setEditingReviewId(rev.id)
    setNewReview({
      name: rev.name || '',
      city: rev.city || 'Secunderabad',
      collection: rev.collection || 'Gold Ornaments',
      rating: rev.rating || 5,
      title: rev.title || '',
      comment: rev.comment || '',
      photo: rev.photo || '',
    })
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
      <div className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-card__brand">
            <img src="/logo.png" alt="Maruti Jewellers" />
            <h1>Maruti Jewellers Admin</h1>
            <p>Manage products, real-time photos, offers, reviews, and showroom profile.</p>
          </div>

          <form onSubmit={handleLogin} className="admin-login-form">
            <label htmlFor="admin-passcode">
              <Lock size={14} aria-hidden="true" />
              <span>Admin Passcode</span>
            </label>
            <input
              id="admin-passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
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
    <div className="admin-shell">
      {/* Top Admin Bar with Logout Button at Top Right */}
      <header className="admin-topbar">
        <div className="admin-topbar__left">
          <img src="/logo.png" alt="" className="admin-topbar__logo" />
          <div>
            <strong className="admin-topbar__title">Maruti Jewellers</strong>
            <span className="admin-topbar__sub">Admin Management Portal</span>
          </div>
        </div>

        <div className="admin-topbar__right">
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
                  <span>Active Offers</span>
                  <strong>{offers.filter((o) => o.active).length}</strong>
                </div>
                <div className="admin-stat-card">
                  <span>Customer Reviews</span>
                  <strong>{reviews.length}</strong>
                </div>
                <div className="admin-stat-card">
                  <span>Legal Policies</span>
                  <strong>3</strong>
                </div>
              </div>

              <div className="admin-panel">
                <h2>Quick Actions</h2>
                <div className="admin-quick-actions">
                  <button type="button" className="admin-btn admin-btn--primary" onClick={() => setActiveTab('products')}>
                    <Plus size={16} /> Add Product Photo
                  </button>
                  <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setActiveTab('jewellery')}>
                    <Gem size={16} /> Manage Jewellery
                  </button>
                  <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setActiveTab('reviews')}>
                    <MessageSquare size={16} /> Manage Reviews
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

              {/* Add Real-Time Photo & Product Form */}
              <form onSubmit={handleAddItem} className="admin-panel admin-form">
                <h2>Add New Item with Real-Time Photo</h2>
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

                <button type="submit" className="admin-btn admin-btn--primary">
                  <Plus size={16} /> Add to {activeTab === 'products' ? 'Products' : 'Jewellery'}
                </button>
              </form>

              {/* Existing Items Grid with Delete Option */}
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
                      <button
                        type="button"
                        className="admin-btn admin-btn--danger"
                        onClick={() => handleDeleteItem(item.id)}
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
                    <div>
                      <span className="admin-pill">{offer.badge}</span>
                      <h3>{offer.title}</h3>
                      <p>{offer.description}</p>
                    </div>
                    <button
                      type="button"
                      className="admin-btn admin-btn--danger"
                      onClick={() => handleDeleteOffer(offer.id)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="admin-section">
              <h1 className="admin-h1">Reviews Manager ({reviews.length})</h1>
              <form onSubmit={handleSaveReview} className="admin-panel admin-form">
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
                  <div className="admin-field">
                    <label>Generate Branded Image</label>
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary"
                      onClick={() =>
                        generateBrandedPhoto(newReview.name || 'Customer Review', (url) =>
                          setNewReview((p) => ({ ...p, photo: url }))
                        )
                      }
                    >
                      <Sparkles size={15} /> Generate Image
                    </button>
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
                  <label>Purity &amp; Hallmarking Policy</label>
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
        </main>
      </div>
    </div>
  )
}

export default Admin
