import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './ReactBitsText.css'

/** 1. TypeText (Typewriter reveal for hero description) */
export function TypeText({ text, className = '', speed = 18 }) {
  const [displayed, setDisplayed] = useState('')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return undefined
    let idx = 0
    const timer = setInterval(() => {
      idx += 1
      setDisplayed(text.slice(0, idx))
      if (idx >= text.length) clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [isInView, text, speed])

  return (
    <p ref={ref} className={`rb-type-text ${className}`} aria-label={text}>
      <span>{displayed}</span>
      <span className="rb-type-cursor" aria-hidden="true">|</span>
    </p>
  )
}

/** 2. SplitFlapText (Mechanical split-flap flip reveal) */
export function SplitFlapText({ text, as = 'h2', className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const Tag = as
  const chars = text.split('')

  return (
    <Tag ref={ref} className={`rb-split-flap ${className}`} aria-label={text}>
      {chars.map((ch, idx) => (
        <motion.span
          key={`${ch}-${idx}`}
          aria-hidden="true"
          className="rb-split-flap__char"
          initial={{ rotateX: -90, opacity: 0 }}
          animate={isInView ? { rotateX: 0, opacity: 1 } : { rotateX: -90, opacity: 0 }}
          transition={{
            duration: 0.45,
            delay: idx * 0.03,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </Tag>
  )
}

/** 3. VariableProximity (Cursor-proximity weight & scale animation) */
export function VariableProximityText({ text, as = 'h2', className = '' }) {
  const containerRef = useRef(null)
  const [mouseRatio, setMouseRatio] = useState(null)
  const Tag = as
  const chars = text.split('')

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    if (rect.width > 0) {
      setMouseRatio((e.clientX - rect.left) / rect.width)
    }
  }

  return (
    <Tag
      ref={containerRef}
      className={`rb-proximity ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseRatio(null)}
      aria-label={text}
    >
      {chars.map((ch, idx) => {
        const charRatio = (idx + 0.5) / chars.length
        const dist = mouseRatio !== null ? Math.abs(mouseRatio - charRatio) : 999
        const boost = mouseRatio !== null ? Math.max(0, 1 - dist / 0.25) : 0
        return (
          <span
            key={`${ch}-${idx}`}
            aria-hidden="true"
            className="rb-proximity__char"
            style={{
              transform: `scale(${1 + boost * 0.22}) translateY(${-boost * 3}px)`,
              fontWeight: Math.round(500 + boost * 300),
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        )
      })}
    </Tag>
  )
}

/** 4. ShinyText (Metallic gold-to-ink shimmer sweep) */
export function ShinyText({ text, as = 'h2', className = '' }) {
  const Tag = as
  return <Tag className={`rb-shiny-text ${className}`}>{text}</Tag>
}

/** 5. StrokeText (Architectural outline-to-accent display text) */
export function StrokeText({ text, as = 'h2', className = '' }) {
  const Tag = as
  return (
    <Tag className={`rb-stroke-text ${className}`} data-text={text}>
      {text}
    </Tag>
  )
}

/** 6. TextPressure (Interactive cursor-driven stretch & weight) */
export function TextPressure({ text, as = 'h1', className = '' }) {
  const [hoverFactor, setHoverFactor] = useState(0)
  const Tag = as

  return (
    <Tag
      className={`rb-pressure-text ${className}`}
      onMouseEnter={() => setHoverFactor(1)}
      onMouseLeave={() => setHoverFactor(0)}
      style={{
        letterSpacing: hoverFactor ? '0.06em' : '-0.01em',
        transform: hoverFactor ? 'scaleX(1.04) scaleY(1.02)' : 'scale(1)',
      }}
    >
      {text}
    </Tag>
  )
}

/** 7. CurvedLoop (40% larger curved SVG text arc) */
export function CurvedLoop({ text, className = '' }) {
  const loopText = `${text}  •  ${text}  •  `
  return (
    <div className={`rb-curved-loop ${className}`} aria-label={text}>
      <svg viewBox="0 0 900 130" className="rb-curved-loop__svg" aria-hidden="true">
        <defs>
          <path id="mj-curve-arc" d="M 30,95 Q 450,15 870,95" fill="transparent" />
        </defs>
        <text className="rb-curved-loop__text">
          <textPath href="#mj-curve-arc" startOffset="50%" textAnchor="middle">
            {loopText}
          </textPath>
        </text>
      </svg>
    </div>
  )
}

/** 8. TrueFocus (Word-by-word glowing focus frame) */
export function TrueFocus({ text, as = 'h2', className = '' }) {
  const words = text.split(' ')
  const [activeIdx, setActiveIdx] = useState(0)
  const Tag = as

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % words.length)
    }, 1400)
    return () => clearInterval(timer)
  }, [words.length])

  return (
    <Tag className={`rb-true-focus ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`rb-true-focus__word ${
            idx === activeIdx ? 'rb-true-focus__word--active' : ''
          }`}
        >
          {word}
        </span>
      ))}
    </Tag>
  )
}

/** 9. DecryptedText (Scramble-to-crisp character decryption) */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function DecryptedText({ text, as = 'h2', className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [output, setOutput] = useState(text)
  const Tag = as

  useEffect(() => {
    if (!isInView) return undefined
    let frame = 0
    const timer = setInterval(() => {
      frame += 1
      const revealed = Math.floor(frame / 2)
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' '
          if (idx < revealed) return ch
          return GLYPHS[(idx + frame * 3) % GLYPHS.length]
        })
        .join('')
      setOutput(next)
      if (revealed >= text.length) {
        setOutput(text)
        clearInterval(timer)
      }
    }, 35)
    return () => clearInterval(timer)
  }, [isInView, text])

  return (
    <Tag ref={ref} className={`rb-decrypted-text ${className}`} aria-label={text}>
      {output}
    </Tag>
  )
}

/** 10. SpecularButton (Specular metallic sheen CTA button) */
export function SpecularButton({ children, onClick, className = '', type = 'button' }) {
  return (
    <button type={type} onClick={onClick} className={`rb-specular-btn ${className}`}>
      <span className="rb-specular-btn__sheen" aria-hidden="true" />
      <span className="rb-specular-btn__label">{children}</span>
    </button>
  )
}
