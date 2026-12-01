import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import { TextPressure } from '../animations/ReactBitsText'
import './PageHero.css'

function PageHero({
  title,
  subtitle,
  image,
  imageAlt = '',
  variant = 'default',
  textAnimation = 'blur',
}) {
  return (
    <section className={`page-hero page-hero--${variant}`}>
      <div className="page-hero__bg" aria-hidden="true">
        <img src={image} alt={imageAlt} className="page-hero__img" />
        <div className="page-hero__scrim" />
      </div>

      <div className="container page-hero__inner">
        {textAnimation === 'pressure' ? (
          <TextPressure text={title} as="h1" className="page-hero__title" />
        ) : (
          <SplitText text={title} as="h1" animation={textAnimation} className="page-hero__title" />
        )}
        {subtitle && (
          <Reveal variant="blur" delay={0.14}>
            <p className="page-hero__subtitle">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default PageHero
