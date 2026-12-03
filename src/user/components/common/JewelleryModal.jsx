import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ShieldCheck, Tag, Scale, CheckCircle2, MessageCircle } from 'lucide-react'
import Button from '../../../shared/components/Button'
import { useSiteContent } from '../../../shared/services/useSiteContent'
import './JewelleryModal.css'

function JewelleryModal({ item, onClose }) {
  const profile = useSiteContent('profile')
  const gallery = item?.images && item.images.length > 0 ? item.images : item ? [item.image] : []
  const [selectedIdx, setSelectedIdx] = useState(0)

  useEffect(() => {
    if (!item) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  const activeImage = gallery[selectedIdx] || item?.image

  const whatsappText = item
    ? `Hello Maruti Jewellery, I would like to enquire about:\n• Product: ${item.title}\n• Product ID: ${item.productId}\n• Indicative Price: ${item.price}\n• Metal: ${item.metal}`
    : ''
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(whatsappText)}`

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="jmodal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="jmodal-title"
        >
          <motion.div
            key={item.id}
            className="jmodal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="jmodal-close"
              onClick={onClose}
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <div className="jmodal-grid">
              <div className="jmodal-media-col">
                <div className="jmodal-media">
                  <img src={activeImage} alt={item.title} />
                </div>

                {gallery.length > 1 && (
                  <div className="jmodal-thumbs" aria-label="Gallery thumbnails">
                    {gallery.map((src, idx) => (
                      <button
                        key={`${item.id}-modal-thumb-${idx}`}
                        type="button"
                        className={`jmodal-thumb ${idx === selectedIdx ? 'jmodal-thumb--active' : ''}`}
                        onClick={() => setSelectedIdx(idx)}
                        aria-label={`View photo ${idx + 1}`}
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="jmodal-content">
                <div className="jmodal-top-meta">
                  <span className="eyebrow">{item.category}</span>
                  {item.productId && (
                    <span className="jmodal-pid">ID: {item.productId}</span>
                  )}
                </div>

                <h2 id="jmodal-title" className="jmodal-title">
                  {item.title}
                </h2>

                {item.price && (
                  <div className="jmodal-price-row">
                    <span className="jmodal-price">{item.price}</span>
                    <span className="jmodal-price-note">Indicative Showroom Price</span>
                  </div>
                )}

                <p className="jmodal-desc">{item.description}</p>

                <div className="jmodal-specs">
                  {item.productId && (
                    <div className="jmodal-spec">
                      <Tag size={17} className="jmodal-spec__icon" aria-hidden="true" />
                      <div>
                        <strong>Product ID</strong>
                        <span>{item.productId}</span>
                      </div>
                    </div>
                  )}
                  {item.weight && (
                    <div className="jmodal-spec">
                      <Scale size={17} className="jmodal-spec__icon" aria-hidden="true" />
                      <div>
                        <strong>Approx. Weight / Specs</strong>
                        <span>{item.weight}</span>
                      </div>
                    </div>
                  )}
                  <div className="jmodal-spec">
                    <ShieldCheck size={17} className="jmodal-spec__icon" aria-hidden="true" />
                    <div>
                      <strong>Metal &amp; Purity</strong>
                      <span>{item.metal}</span>
                    </div>
                  </div>
                  <div className="jmodal-spec">
                    <Sparkles size={17} className="jmodal-spec__icon" aria-hidden="true" />
                    <div>
                      <strong>Craftsmanship</strong>
                      <span>{item.craftsmanship}</span>
                    </div>
                  </div>
                  {item.availability && (
                    <div className="jmodal-spec">
                      <CheckCircle2 size={17} className="jmodal-spec__icon" aria-hidden="true" />
                      <div>
                        <strong>Availability</strong>
                        <span>{item.availability}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="jmodal-actions">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="jmodal-wa-btn"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <Button
                    to="/contact"
                    state={{ pieceName: `${item.title} (${item.productId})` }}
                    variant="emerald"
                    onClick={onClose}
                  >
                    Visit Showroom
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default JewelleryModal
