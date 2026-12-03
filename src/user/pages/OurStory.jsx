import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles, HeartHandshake, Compass, Gem, Award, Crown } from 'lucide-react'
import PageTransition from '../components/animations/PageTransition'
import SEO from '../../seo/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import { SplitFlapText } from '../components/animations/ReactBitsText'
import Reveal from '../components/animations/Reveal'
import Button from '../../shared/components/Button'
import { STORY_CONTENT, BRAND_VALUES } from '../../shared/constants/story'
import { useSiteContent } from '../../shared/services/useSiteContent'
import { craftsmanshipAtelierImg } from '../assets/images'
import './OurStory.css'

const VALUE_ICONS = {
  heritage: Gem,
  certified: Award,
  range: Crown,
  care: HeartHandshake,
}

function OurStory() {
  const profile = useSiteContent('profile')
  return (
    <PageTransition>
      <SEO page="our-story" />
      {/* 1. Hero Section */}
      <PageHero
        title="Our Story"
        subtitle="Built on 20 years of experience. Growing through trust in Monda Market, Secunderabad."
        image={craftsmanshipAtelierImg}
        variant="story"
        textAnimation="split"
      />

      {/* 1B. Editorial Opening Statement */}
      <section className="section section--white editorial-story">
        <div className="container">
          <div className="editorial-story__label">
            <span>Our Story</span>
            <span className="editorial-story__rule" aria-hidden="true" />
          </div>

          <div className="editorial-story__grid">
            <Reveal variant="blur">
              <h2 className="editorial-story__headline">{STORY_CONTENT.editorial.headline}</h2>
            </Reveal>

            <Reveal variant="blur" delay={0.12}>
              <p className="editorial-story__copy">{STORY_CONTENT.editorial.copy}</p>
            </Reveal>
          </div>

          <div className="story-facts-bar">
            <div className="story-fact">
              <span>Established</span>
              <strong>{profile.established}</strong>
            </div>
            <div className="story-fact">
              <span>Founder&apos;s Experience</span>
              <strong>{profile.experience}</strong>
            </div>
            <div className="story-fact">
              <span>Location</span>
              <strong>{profile.shortAddress}</strong>
            </div>
          </div>

          <a href="#beginning" className="editorial-story__discover">
            <span className="editorial-story__dot" aria-hidden="true" />
            <span>Discover More</span>
          </a>
        </div>
      </section>

      {/* 2. Our Beginning & Real Showroom Photo */}
      <section id="beginning" className="section section--ivory">
        <div className="container story-beginning">
          <Reveal variant="scale">
            <div className="story-beginning__media">
              <img
                src="/images/real/showroom-front.jpg"
                alt="Maruti Jewellers showroom in Monda Market, Secunderabad"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div className="story-beginning__content">
            <SectionHeading
              eyebrow={STORY_CONTENT.beginning.eyebrow}
              title={STORY_CONTENT.beginning.title}
              align="left"
              fontVariant="agrave"
              headingColor="#250902"
              textAnimation="shiny"
            />
            <div className="story-beginning__paragraphs">
              {STORY_CONTENT.beginning.paragraphs.map((para, idx) => (
                <Reveal key={idx} variant="blur" delay={idx * 0.1}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>

            <div className="story-pillars">
              <div className="story-pillar">
                <ShieldCheck size={20} aria-hidden="true" />
                <span>20 Yrs Experience</span>
              </div>
              <div className="story-pillar">
                <Sparkles size={20} aria-hidden="true" />
                <span>Trusted Purity</span>
              </div>
              <div className="story-pillar">
                <HeartHandshake size={20} aria-hidden="true" />
                <span>Family Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founders & Real Family Moments */}
      <section className="section section--cream">
        <div className="container">
          <Reveal variant="up">
            <div className="founder-card">
              <div className="founder-card__photos">
                <figure className="founder-photo">
                  <img
                    src="/images/real/founders-family.jpg"
                    alt="The founders at Maruti Jewellers"
                    loading="lazy"
                  />
                  <figcaption>The Founders — Maruti Jewellers</figcaption>
                </figure>
              </div>

              <div className="founder-card__body">
                <SplitFlapText
                  text={STORY_CONTENT.founder.eyebrow}
                  as="span"
                  className="founder-card__eyebrow-flap"
                />
                <h2 className="founder-card__title">{STORY_CONTENT.founder.title}</h2>
                <p className="founder-card__name">
                  {STORY_CONTENT.founder.name} — <span>{STORY_CONTENT.founder.role}</span>
                </p>
                <blockquote className="founder-card__quote">
                  {STORY_CONTENT.founder.quote}
                </blockquote>
                <p className="founder-card__bio">{STORY_CONTENT.founder.bio}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Brand Journey Timeline */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Milestones"
            title="Our Journey"
            fontVariant="galgo"
            headingColor="#bc4749"
            textAnimation="stroke"
            subtitle="From a humble ₹300 salary in a jewellery shop to a trusted family showroom."
          />

          <div className="timeline">
            {STORY_CONTENT.timeline.map((step, idx) => (
              <motion.div
                key={idx}
                className="timeline-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="timeline-item__node" aria-hidden="true">
                  <span className="timeline-item__diamond" />
                </div>
                <span className="timeline-item__era">{step.era}</span>
                <h3 className="timeline-item__title">{step.title}</h3>
                <p className="timeline-item__desc">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Collections in Our Showroom (Gold Ornaments, Silver Articles, Daily Wear) */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="02 | Jewellery & Collections"
            title="Gold, Silver & Daily Wear"
            fontVariant="milky"
            headingColor="#335c67"
            textAnimation="flip"
            subtitle="Arranged clearly in our showroom display cabinets so you can compare styles comfortably."
          />

          <div className="traditions-grid">
            {STORY_CONTENT.traditions.map((item, idx) => (
              <Reveal key={item.title} variant="up" delay={idx * 0.08}>
                <article className="tradition-card">
                  <span className="tradition-card__num">0{idx + 1}</span>
                  <h3 className="tradition-card__title">{item.title}</h3>
                  <p className="tradition-card__desc">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Showroom Display Showcase */}
      <section className="section section--champagne">
        <div className="container artistry-band">
          <div className="artistry-real-grid">
            <Reveal variant="scale">
              <figure className="artistry-band__media">
                <img
                  src="/images/real/gold-display.jpg"
                  alt="Gold ornaments arranged for viewing at Maruti Jewellers"
                  loading="lazy"
                />
              </figure>
            </Reveal>
            <Reveal variant="scale" delay={0.1}>
              <figure className="artistry-band__media">
                <img
                  src="/images/real/silver-display.jpg"
                  alt="Silver articles and framed display pieces at Maruti Jewellers"
                  loading="lazy"
                />
              </figure>
            </Reveal>
          </div>

          <div className="artistry-band__content">
            <SectionHeading
              eyebrow="04 | Trust & Clarity"
              title="Honest & Responsible Buying"
              align="left"
              fontVariant="junicode"
              headingColor="#14213d"
              textAnimation="split"
              subtitle="Customers can freely check purity information, hallmarking, weight, price calculation, and billing details before making any choice."
            />
            <Reveal variant="up" delay={0.18}>
              <Button to="/jewellery" variant="emerald">
                Explore Our Collection
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Brand Values */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="What Guides Us"
            title="The Values That Guide Us"
            fontVariant="humane"
            headingColor="#588157"
            textAnimation="blur"
          />
          <div className="story-values-grid">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.id] || Gem
              return (
                <Reveal key={val.id} variant="up" delay={idx * 0.08}>
                  <div className="story-value-card">
                    <span className="story-value-card__icon" aria-hidden="true">
                      <Icon size={24} />
                    </span>
                    <h3>{val.title}</h3>
                    <p>{val.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 8. Future Vision & Closing CTA */}
      <section className="section section--cream">
        <div className="container">
          <Reveal variant="up">
            <div className="vision-box">
              <Compass size={32} className="vision-box__icon" aria-hidden="true" />
              <span className="eyebrow">{STORY_CONTENT.vision.eyebrow}</span>
              <h2 className="vision-box__title">{STORY_CONTENT.vision.title}</h2>
              <p className="vision-box__desc">{STORY_CONTENT.vision.description}</p>
              <div className="vision-box__actions">
                <Button to="/jewellery" variant="emerald">
                  View Collections
                </Button>
                <Button to="/contact" variant="outline-dark" showArrow={false}>
                  Visit Our Showroom
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default OurStory
