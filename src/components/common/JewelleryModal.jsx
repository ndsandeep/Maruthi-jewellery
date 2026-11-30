import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ShieldCheck } from 'lucide-react'
import Button from './Button'
import './JewelleryModal.css'

function JewelleryModal({ item, onClose }) {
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
                <span className="eyebrow">{item.category}</span>
                <h2 id="jmodal-title" className="jmodal-title">
                  {item.title}
                </h2>
                <p className="jmodal-desc">{item.description}</p>

                <div className="jmodal-specs">
                  <div className="jmodal-spec">
                    <ShieldCheck size={18} className="jmodal-spec__icon" aria-hidden="true" />
                    <div>
                      <strong>Metal &amp; Purity</strong>
                      <span>{item.metal}</span>
                    </div>
                  </div>
                  <div className="jmodal-spec">
                    <Sparkles size={18} className="jmodal-spec__icon" aria-hidden="true" />
                    <div>
                      <strong>Craftsmanship</strong>
                      <span>{item.craftsmanship}</span>
                    </div>
                  </div>
                </div>

                <div className="jmodal-actions">
                  <Button
                    to="/contact"
                    state={{ pieceName: item.title }}
                    variant="gold"
                    onClick={onClose}
                  >
                    Enquire in Showroom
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
