import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Sparkles } from 'lucide-react'
import Reveal from '../animations/Reveal'
import SplitText from '../animations/SplitText'
import Button from '../../../shared/components/Button'
import './VideoSection.css'

function VideoSection({
  eyebrow,
  title,
  description,
  videoSrc,
  fallbackImage,
  imageAlt = 'Maruti Jewellery craftsmanship',
  ctaLabel,
  ctaTo,
}) {
  const [videoFailed, setVideoFailed] = useState(false)
  const showVideo = Boolean(videoSrc) && !videoFailed

  return (
    <section className="video-section section section--champagne" aria-label={title}>
      <div className="container video-section__grid">
        <div className="video-section__media-wrap">
          <Reveal variant="scale">
            <div className="video-section__frame">
              {showVideo ? (
                <video
                  className="video-section__media"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={fallbackImage}
                  onError={() => setVideoFailed(true)}
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
              ) : (
                <motion.img
                  src={fallbackImage}
                  alt={imageAlt}
                  className="video-section__media"
                  loading="lazy"
                  animate={{ scale: [1, 1.045, 1] }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <div className="video-section__scrim" aria-hidden="true" />
              <div className="video-section__badge">
                {showVideo ? <Play size={14} aria-hidden="true" /> : <Sparkles size={14} aria-hidden="true" />}
                <span>Atelier Craftsmanship</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="video-section__content">
          {eyebrow && (
            <Reveal variant="blur">
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
          )}
          <SplitText text={title} as="h2" animation="fold" className="video-section__title" />
          <Reveal variant="blur" delay={0.14}>
            <p className="video-section__desc">{description}</p>
          </Reveal>
          {ctaLabel && ctaTo && (
            <Reveal variant="up" delay={0.22}>
              <div className="video-section__actions">
                <Button to={ctaTo} variant="emerald">
                  {ctaLabel}
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

export default VideoSection
