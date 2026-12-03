import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useSiteContent } from '../../../shared/services/useSiteContent'
import './OfferPopup.css'

const OFFER_DISMISSED_KEY = 'mj_offer_popup_dismissed_id_v1'

function OfferPopup() {
  const navigate = useNavigate()
  const offers = useSiteContent('offers') || []
  const latestOffer = offers.find((o) => Boolean(o.showPopup)) || null
  const [dismissedId, setDismissedId] = useState(() => {
    try {
      return sessionStorage.getItem(OFFER_DISMISSED_KEY) || ''
    } catch {
      return ''
    }
  })

  if (!latestOffer || dismissedId === String(latestOffer.id)) return null

  const handleClose = () => {
    const idStr = String(latestOffer.id || '1')
    try {
      sessionStorage.setItem(OFFER_DISMISSED_KEY, idStr)
    } catch {
      // Ignore storage errors
    }
    setDismissedId(idStr)
  }

  const handleExplore = () => {
    handleClose()
    navigate('/jewellery')
  }

  return (
    <motion.div
      className="offer-popup-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="offer-popup-card"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <button
          type="button"
          className="offer-popup-close"
          onClick={handleClose}
          aria-label="Close offer"
        >
          <X size={18} />
        </button>

        {latestOffer.image && (
          <div className="offer-popup-media">
            <img src={latestOffer.image} alt={latestOffer.title} />
          </div>
        )}

        <div className="offer-popup-body">
          {latestOffer.badge && (
            <span className="offer-popup-badge">
              <Sparkles size={13} aria-hidden="true" />
              {latestOffer.badge}
            </span>
          )}
          <h2 className="offer-popup-title">{latestOffer.title}</h2>
          {latestOffer.description && (
            <p className="offer-popup-desc">{latestOffer.description}</p>
          )}
          {latestOffer.validUntil && (
            <p className="offer-popup-valid">Valid until: {latestOffer.validUntil}</p>
          )}

          <div className="offer-popup-actions">
            <button
              type="button"
              className="offer-popup-btn offer-popup-btn--primary"
              onClick={handleExplore}
            >
              Explore Jewellery
            </button>
            <button
              type="button"
              className="offer-popup-btn offer-popup-btn--ghost"
              onClick={handleClose}
            >
              Maybe Later
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default OfferPopup
