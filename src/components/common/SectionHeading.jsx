import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import './SectionHeading.css'

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  as = 'h2',
  fontVariant = 'harmond',
  headingColor,
  textAnimation = 'split',
}) {
  return (
    <div
      className={`section-heading section-heading--${align} ${
        light ? 'section-heading--light' : ''
      }`}
    >
      {eyebrow && (
        <Reveal variant="blur">
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <div style={headingColor ? { color: headingColor } : undefined}>
        <SplitText
          text={title}
          as={as}
          animation={textAnimation}
          className={`section-heading__title font-variant--${fontVariant}`}
        />
      </div>
      <div className="gold-divider" aria-hidden="true">
        <span className="gold-divider__line" />
        <span className="gold-divider__diamond" />
        <span className="gold-divider__line" />
      </div>
      {subtitle && (
        <Reveal variant="blur" delay={0.12}>
          <p className="section-heading__subtitle">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}

export default SectionHeading
