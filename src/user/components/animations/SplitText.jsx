import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * React Bits–inspired animated heading component supporting:
 * - "split": word-by-word masked upward reveal
 * - "blur": word-by-word BlurText reveal
 * - "fold": 3D perspective fold-in reveal
 * - "flip": 3D upward flip reveal
 */
function SplitText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  once = true,
  animation = 'split',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-50px' })
  const words = text.split(' ')
  const MotionTag = motion[as] || motion.h2

  const getWordStates = () => {
    switch (animation) {
      case 'blur':
        return {
          initial: { opacity: 0, y: 14, scale: 0.96, filter: 'blur(12px)' },
          animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
        }
      case 'fold':
        return {
          initial: { opacity: 0, rotateX: -75, y: -12 },
          animate: { opacity: 1, rotateX: 0, y: 0 },
        }
      case 'flip':
        return {
          initial: { opacity: 0, rotateX: 68, y: 22 },
          animate: { opacity: 1, rotateX: 0, y: 0 },
        }
      case 'split':
      default:
        return {
          initial: { y: '105%', opacity: 0, filter: 'blur(4px)' },
          animate: { y: '0%', opacity: 1, filter: 'blur(0px)' },
        }
    }
  }

  const states = getWordStates()

  return (
    <MotionTag
      ref={ref}
      className={className}
      aria-label={text}
      style={{ display: 'inline-block', perspective: '900px' }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          style={{
            display: 'inline-block',
            overflow: animation === 'split' ? 'hidden' : 'visible',
            verticalAlign: 'bottom',
            marginRight: index < words.length - 1 ? '0.26em' : 0,
            paddingTop: '0.08em',
            paddingBottom: '0.22em',
            marginBottom: '-0.16em',
          }}
        >
          <motion.span
            style={{
              display: 'inline-block',
              transformOrigin: animation === 'fold' ? 'top center' : 'bottom center',
            }}
            initial={states.initial}
            animate={isInView ? states.animate : states.initial}
            transition={{
              duration: 0.68,
              delay: delay + index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

export default SplitText
