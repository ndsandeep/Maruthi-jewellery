import { useRef, useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Carousel.css'

function Carousel({ children, ariaLabel = 'Card carousel', itemWidth = '300px', rows = 1 }) {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 6)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 6)
  }, [])

  useEffect(() => {
    updateScrollButtons()
    window.addEventListener('resize', updateScrollButtons)
    return () => window.removeEventListener('resize', updateScrollButtons)
  }, [updateScrollButtons, children])

  const scrollByStep = (direction) => {
    if (!trackRef.current) return
    const container = trackRef.current
    const step = Math.max(container.clientWidth * 0.8, 240)
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    })
  }

  return (
    <div className="mj-carousel" role="region" aria-label={ariaLabel}>
      {canPrev && (
        <button
          type="button"
          className="mj-carousel__btn mj-carousel__btn--prev"
          onClick={() => scrollByStep('prev')}
          aria-label="Scroll previous"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
      )}

      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className={`mj-carousel__track ${rows === 2 ? 'mj-carousel__track--two-rows' : ''}`}
        style={{ '--carousel-item-min': itemWidth }}
      >
        {children}
      </div>

      {canNext && (
        <button
          type="button"
          className="mj-carousel__btn mj-carousel__btn--next"
          onClick={() => scrollByStep('next')}
          aria-label="Scroll next"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default Carousel
