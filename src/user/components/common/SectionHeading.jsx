import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import {
  SplitFlapText,
  VariableProximityText,
  ShinyText,
  StrokeText,
  CurvedLoop,
  TrueFocus,
  DecryptedText,
  TextPressure,
} from '../animations/ReactBitsText'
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
  const titleClass = `section-heading__title font-variant--${fontVariant}`

  const renderAnimatedHeading = () => {
    switch (textAnimation) {
      case 'split-flap':
        return <SplitFlapText text={title} as={as} className={titleClass} />
      case 'proximity':
        return <VariableProximityText text={title} as={as} className={titleClass} />
      case 'shiny':
        return <ShinyText text={title} as={as} className={titleClass} />
      case 'stroke':
        return <StrokeText text={title} as={as} className={titleClass} />
      case 'curved':
        return <CurvedLoop text={title} className="section-heading__curved" />
      case 'true-focus':
        return <TrueFocus text={title} as={as} className={titleClass} />
      case 'decrypted':
        return <DecryptedText text={title} as={as} className={titleClass} />
      case 'pressure':
        return <TextPressure text={title} as={as} className={titleClass} />
      default:
        return (
          <SplitText
            text={title}
            as={as}
            animation={textAnimation}
            className={titleClass}
          />
        )
    }
  }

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
        {renderAnimatedHeading()}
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
