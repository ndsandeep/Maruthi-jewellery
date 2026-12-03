import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from 'lucide-react'
import SocialLinks from '../../shared/components/SocialLinks'
import PageTransition from '../components/animations/PageTransition'
import SEO from '../../seo/SEO'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/animations/Reveal'
import Button from '../../shared/components/Button'
import WhatsAppModal from '../../shared/components/WhatsAppModal'
import { useSiteContent } from '../../shared/services/useSiteContent'
import { showroomDisplayImg } from '../assets/images'
import './Contact.css'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  message: '',
}

function Contact() {
  const location = useLocation()
  const profile = useSiteContent('profile')
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    message: location.state?.pieceName
      ? `I would like to enquire about "${location.state.pieceName}".`
      : '',
  }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const [submitting, setSubmitting] = useState(false)
  const [waOpen, setWaOpen] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({ type: 'error', text: 'Please correct the highlighted fields below.' })
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        text: `Enquiry delivery is not configured yet (missing EmailJS environment keys). Please reach us directly at ${profile.email} or ${profile.phone}.`,
      })
      return
    }

    setSubmitting(true)
    setStatus({ type: 'idle', text: '' })

    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          phone_number: form.phone.trim(),
          message: form.message.trim(),
        },
        { publicKey }
      )

      if (response.status === 200) {
        setStatus({
          type: 'success',
          text: 'Thank you for your enquiry. Our showroom team will get back to you shortly.',
        })
        setForm(INITIAL_FORM)
        setErrors({})
      } else {
        throw new Error('Unexpected response status')
      }
    } catch {
      setStatus({
        type: 'error',
        text: `We could not send your enquiry right now. Please try again later or contact us at ${profile.email}.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageTransition>
      <SEO page="contact" />
      {/* 1. Contact Hero */}
      <PageHero
        title="Contact Us"
        subtitle="We would love to hear from you — visit our showroom or send us an enquiry."
        image={showroomDisplayImg}
        variant="contact"
      />

      {/* 2. Get in Touch + Form */}
      <section className="section section--ivory">
        <div className="container contact-grid">
          {/* Left Column: Showroom Details */}
          <Reveal variant="up">
            <div className="contact-info">
              <span className="eyebrow">Get in Touch</span>
              <h2 className="contact-info__title">Visit or Connect With Us</h2>
              <p className="contact-info__intro">
                Our team is here to assist you with collection enquiries, bridal consultations,
                and custom jewellery requests.
              </p>

              <div className="contact-details">
                <div className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <strong>Phone</strong>
                    <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
                    <span className="contact-detail__sub">{profile.hours}</span>
                  </div>
                </div>

                <div className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">
                    <MessageCircle size={18} />
                  </span>
                  <div>
                    <strong>WhatsApp</strong>
                    <button
                      type="button"
                      onClick={() => setWaOpen(true)}
                      className="contact-wa-trigger"
                    >
                      {profile.whatsappDisplay}
                    </button>
                    <span className="contact-detail__sub">Direct jewellery enquiries</span>
                  </div>
                </div>

                <div className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </div>
                </div>

                <div className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <strong>Showroom Address</strong>
                    <span>{profile.address}</span>
                  </div>
                </div>

                <div className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <strong>Showroom Hours</strong>
                    <span>{profile.hours}</span>
                  </div>
                </div>
              </div>

              <SocialLinks className="contact-socials" size={18} />
            </div>
          </Reveal>

          {/* Right Column: Enquiry Form */}
          <Reveal variant="up" delay={0.12}>
            <div className="contact-form-card">
              <h2 className="contact-form-card__title">Send Us a Message</h2>
              <p className="contact-form-card__sub">
                Share your enquiry and our showroom specialists will respond promptly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="contact-form">
                <div className="form-field">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about the collection or custom piece you are interested in..."
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                {status.type !== 'idle' && (
                  <div
                    className={`form-status form-status--${status.type}`}
                    role="alert"
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 size={18} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={18} aria-hidden="true" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <Button type="submit" variant="emerald" disabled={submitting}>
                  {submitting ? 'Sending Enquiry...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Showroom Map Notice (Only render interactive map when real address is supplied) */}
      {!profile.isAddressPlaceholder ? (
        <section className="section section--cream">
          <div className="container">
            <div className="map-card">
              <iframe
                title="Maruti Jewellery Showroom Location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(profile.address)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="section section--cream">
          <div className="container">
            <div className="map-placeholder-notice">
              <MapPin size={22} aria-hidden="true" />
              <p>
                Showroom map will appear here once the verified showroom street address is
                configured in <code>src/data/story.js</code>.
              </p>
            </div>
          </div>
        </section>
      )}
      <WhatsAppModal isOpen={waOpen} onClose={() => setWaOpen(false)} />
    </PageTransition>
  )
}

export default Contact
