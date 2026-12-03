import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MessageCircle, Send } from 'lucide-react'
import { useSiteContent } from '../services/useSiteContent'
import './WhatsAppModal.css'

function WhatsAppModal({ isOpen, onClose, product = null }) {
  const profile = useSiteContent('profile')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const defaultProductMessage = product
    ? `I would like to enquire about ${product.title} (ID: ${product.productId || product.id}).`
    : ''

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.'
    }
    const finalMsg = (form.message || defaultProductMessage).trim()
    if (!finalMsg || finalMsg.length < 5) {
      next.message = 'Please enter a short message.'
    }
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const finalMsg = (form.message || defaultProductMessage).trim()
    const lines = [
      'Hello Maruti Jewellery,',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
    ]

    if (product) {
      lines.push(`Product: ${product.title} (${product.productId || product.id})`)
      if (product.price) lines.push(`Indicative Price: ${product.price}`)
    }

    lines.push(`Message: ${finalMsg}`)

    const waUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setForm({ name: '', email: '', phone: '', message: '' })
    setErrors({})
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="wamodal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="wamodal-title"
        >
          <motion.div
            className="wamodal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="wamodal-close"
              onClick={onClose}
              aria-label="Close WhatsApp enquiry form"
            >
              <X size={18} />
            </button>

            <div className="wamodal-header">
              <span className="wamodal-badge">
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </span>
              <h2 id="wamodal-title" className="wamodal-title">
                Connect With Our Showroom
              </h2>
              <p className="wamodal-sub">
                {product
                  ? `Enquiring about ${product.title} (${product.productId || product.id})`
                  : 'Fill in your details below to start a WhatsApp conversation with us.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="wamodal-form">
              <div className="wamodal-field">
                <label htmlFor="wa-name">Full Name *</label>
                <input
                  id="wa-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
                {errors.name && <span className="wamodal-error">{errors.name}</span>}
              </div>

              <div className="wamodal-row">
                <div className="wamodal-field">
                  <label htmlFor="wa-email">Email Address *</label>
                  <input
                    id="wa-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="wamodal-error">{errors.email}</span>}
                </div>

                <div className="wamodal-field">
                  <label htmlFor="wa-phone">Phone Number *</label>
                  <input
                    id="wa-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && <span className="wamodal-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="wamodal-field">
                <label htmlFor="wa-message">Message *</label>
                <textarea
                  id="wa-message"
                  name="message"
                  rows={3}
                  value={form.message || defaultProductMessage}
                  onChange={handleChange}
                  placeholder="Share your enquiry or preferred time to visit..."
                />
                {errors.message && <span className="wamodal-error">{errors.message}</span>}
              </div>

              <button type="submit" className="wamodal-submit">
                <Send size={16} aria-hidden="true" />
                <span>Continue to WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default WhatsAppModal
