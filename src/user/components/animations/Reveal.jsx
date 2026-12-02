import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Scroll-triggered reveal wrapper supporting 'up', 'blur', and 'scale' variants.
 */
function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  duration = 0.7,
  once = true,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-50px' })

  const variants = {
    up: {
      hidden: { opacity: 0, y: 26 },
      visible: { opacity: 1, y: 0 },
    },
    blur: {
      hidden: { opacity: 0, y: 14, filter: 'blur(8px)' },
      visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1 },
    },
  }

  const chosen = variants[variant] || variants.up

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={chosen.hidden}
      animate={isInView ? chosen.visible : chosen.hidden}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
