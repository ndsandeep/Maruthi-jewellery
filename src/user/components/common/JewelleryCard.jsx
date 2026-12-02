import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Images } from 'lucide-react'
import './JewelleryCard.css'

function JewelleryCard({ item, index = 0 }) {
  const navigate = useNavigate()
  const gallery = item.images && item.images.length > 0 ? item.images : [item.image]
  const [activeImgIdx, setActiveImgIdx] = useState(0)

  const handleThumbClick = (e, idx) => {
    e.stopPropagation()
    setActiveImgIdx(idx)
  }

  const handleOpenProduct = () => {
    navigate(`/jewellery/${item.id}`)
  }

  return (
    <motion.article
      className="jewellery-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.04, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="jewellery-card__media">
        <button
          type="button"
          className="jewellery-card__media-btn"
          onClick={handleOpenProduct}
          aria-label={`Explore ${item.title}`}
        >
          <img src={gallery[activeImgIdx]} alt={item.title} loading="lazy" />
        </button>

        <span className="jewellery-card__tag">{item.category}</span>

        {gallery.length > 1 && (
          <div className="jewellery-card__thumbs" aria-label="Preview angles">
            <span className="jewellery-card__count" aria-hidden="true">
              <Images size={11} />
              {gallery.length}
            </span>
            <div className="jewellery-card__dots">
              {gallery.map((imgSrc, idx) => (
                <button
                  key={`${item.id}-thumb-${idx}`}
                  type="button"
                  className={`jewellery-card__thumb-btn ${
                    idx === activeImgIdx ? 'jewellery-card__thumb-btn--active' : ''
                  }`}
                  onClick={(e) => handleThumbClick(e, idx)}
                  aria-label={`View image ${idx + 1} of ${item.title}`}
                >
                  <img src={imgSrc} alt="" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        className="jewellery-card__body"
        onClick={handleOpenProduct}
        aria-label={`View details for ${item.title}`}
      >
        <div className="jewellery-card__info">
          <div className="jewellery-card__head">
            <h3 className="jewellery-card__title">{item.title}</h3>
            {item.productId && <span className="jewellery-card__pid">{item.productId}</span>}
          </div>
          <p className="jewellery-card__desc">{item.description}</p>
        </div>
        <div className="jewellery-card__footer">
          <span className="jewellery-card__metal">{item.metal}</span>
          <span className="jewellery-card__explore">
            <span>Explore</span>
            <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.article>
  )
}

export default JewelleryCard
