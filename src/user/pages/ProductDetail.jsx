import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  Tag,
  Scale,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react'
import PageTransition from '../components/animations/PageTransition'
import Button from '../../shared/components/Button'
import JewelleryCard from '../components/common/JewelleryCard'
import WhatsAppModal from '../../shared/components/WhatsAppModal'
import SectionHeading from '../components/common/SectionHeading'
import { useSiteContent } from '../../shared/services/useSiteContent'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const storeItems = useSiteContent('items')
  const settings = useSiteContent('settings')
  const item = storeItems.find((entry) => entry.id === id) || storeItems[0]
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [isClickZoomed, setIsClickZoomed] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const [waOpen, setWaOpen] = useState(false)
  const gallery = item ? (item.images?.length ? item.images : [item.image]) : []

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    })
  }

  const handleImageClick = () => {
    setIsClickZoomed((prev) => !prev)
  }

  const zoomScale = isClickZoomed ? 2.15 : isHovering ? 1.55 : 1

  const relatedItems = item ? storeItems.filter((p) => p.id !== item.id).slice(0, 4) : []

  if (!item) {
    return (
      <PageTransition>
        <section className="product-detail section section--ivory">
          <div className="container">
            <p>This jewellery piece is currently unavailable.</p>
            <Link to="/jewellery">Browse the collection</Link>
          </div>
        </section>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <section className="product-detail section section--ivory">
        <div className="container">
          <div className="product-detail__back">
            <Link to="/jewellery" className="product-back-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to All Jewellery</span>
            </Link>
          </div>

          <div className="product-detail__grid">
            {/* Left: Interactive Zoomable Gallery */}
            <div className="product-gallery">
              <div
                className={`product-gallery__stage ${
                  isClickZoomed ? 'product-gallery__stage--zoomed' : ''
                }`}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => {
                  setIsHovering(false)
                  setOrigin({ x: 50, y: 50 })
                }}
                onMouseMove={handleMouseMove}
                onClick={handleImageClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleImageClick()
                  }
                }}
                aria-label={
                  isClickZoomed
                    ? `Zoom out ${item.title}`
                    : `Zoom in ${item.title}`
                }
              >
                <img
                  src={gallery[selectedIdx] || item.image}
                  alt={item.title}
                  style={{
                    transformOrigin: `${origin.x}% ${origin.y}%`,
                    transform: `scale(${zoomScale})`,
                  }}
                />
                <button
                  type="button"
                  className="product-gallery__zoom-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleImageClick()
                  }}
                  aria-label={isClickZoomed ? 'Zoom out' : 'Zoom in'}
                >
                  {isClickZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  <span>{isClickZoomed ? 'Zoom Out' : 'Hover / Click to Zoom'}</span>
                </button>
              </div>

              {gallery.length > 1 && (
                <div className="product-gallery__thumbs" aria-label="Product angle thumbnails">
                  {gallery.map((src, idx) => (
                    <button
                      key={`${item.id}-detail-thumb-${idx}`}
                      type="button"
                      className={`product-gallery__thumb ${
                        idx === selectedIdx ? 'product-gallery__thumb--active' : ''
                      }`}
                      onClick={() => {
                        setSelectedIdx(idx)
                        setIsClickZoomed(false)
                      }}
                      aria-label={`View image ${idx + 1} of ${item.title}`}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Information & Actions */}
            <div className="product-info-card">
              <div className="product-info-card__top">
                <span className="eyebrow">{item.category}</span>
                {item.productId && (
                  <span className="product-info-card__pid">Product ID: {item.productId}</span>
                )}
              </div>

              <h1 className="product-info-card__title">{item.title}</h1>

              {settings.showIndicativePrices && item.price && (
                <div className="product-info-card__price-row">
                  <span className="product-info-card__price">{item.price}</span>
                  <span className="product-info-card__price-note">Indicative Showroom Price</span>
                </div>
              )}

              <p className="product-info-card__desc">{item.description}</p>

              <div className="product-specs">
                <div className="product-spec">
                  <Tag size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <strong>Product ID</strong>
                    <span>{item.productId}</span>
                  </div>
                </div>
                <div className="product-spec">
                  <Scale size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <strong>Approx. Weight / Specs</strong>
                    <span>{item.weight}</span>
                  </div>
                </div>
                <div className="product-spec">
                  <ShieldCheck size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <strong>Metal &amp; Purity</strong>
                    <span>{item.metal}</span>
                  </div>
                </div>
                <div className="product-spec">
                  <Sparkles size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <strong>Craftsmanship</strong>
                    <span>{item.craftsmanship}</span>
                  </div>
                </div>
                <div className="product-spec">
                  <CheckCircle2 size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <strong>Availability</strong>
                    <span>{item.availability}</span>
                  </div>
                </div>
              </div>

              <div className="product-info-card__actions">
                <button
                  type="button"
                  className="product-wa-btn"
                  onClick={() => setWaOpen(true)}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </button>
                <Button
                  to="/contact"
                  state={{ pieceName: `${item.title} (${item.productId})` }}
                  variant="emerald"
                >
                  Book Showroom Visit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Jewellery */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="You May Also Admire"
            title="Related Creations"
            fontVariant="harmond"
            headingColor="#14213d"
          />
          <div className="related-grid">
            {relatedItems.map((rel, idx) => (
              <JewelleryCard key={rel.id} item={rel} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <WhatsAppModal
        isOpen={waOpen}
        onClose={() => setWaOpen(false)}
        product={item}
      />
    </PageTransition>
  )
}

export default ProductDetail
