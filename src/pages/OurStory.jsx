import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles, HeartHandshake, Compass, Gem, Award, Crown } from 'lucide-react'
import PageTransition from '../components/animations/PageTransition'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/animations/Reveal'
import Button from '../components/common/Button'
import { STORY_CONTENT, BRAND_VALUES } from '../data/story'
import './OurStory.css'

const VALUE_ICONS = {
  heritage: Gem,
  certified: Award,
  range: Crown,
  care: HeartHandshake,
}

function OurStory() {
  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <PageHero
        title="Our Story"
        subtitle="A legacy of trust, purity, and timeless elegance crafted for every generation."
        image="/images/craftsmanship-atelier.jpg"
        variant="story"
      />

      {/* 1B. Editorial Opening Statement (Matching Reference Typography & Layout) */}
      <section className="section section--white editorial-story">
        <div className="container">
          <div className="editorial-story__label">
            <span>Our Story</span>
            <span className="editorial-story__rule" aria-hidden="true" />
          </div>

          <div className="editorial-story__grid">
            <Reveal variant="blur">
              <h2 className="editorial-story__headline">
                Built on honest purity and patient artistry, Maruthi Jewellery honours generations
                of celebration with designs made to endure.
              </h2>
            </Reveal>

            <Reveal variant="blur" delay={0.12}>
              <p className="editorial-story__copy">
                [Placeholder: Introduce Maruthi Jewellery’s authentic heritage, founding year, and
                showroom journey here. From traditional temple craftsmanship and bridal Kemp
                ensembles to certified diamond and 950 platinum silhouettes, every creation is
                shaped to become a cherished part of your family’s milestones.]
              </p>
            </Reveal>
          </div>

          <a href="#beginning" className="editorial-story__discover">
            <span className="editorial-story__dot" aria-hidden="true" />
            <span>Discover More</span>
          </a>
        </div>
      </section>

      {/* 2. Our Beginning & Brand History */}
      <section id="beginning" className="section section--ivory">
        <div className="container story-beginning">
          <Reveal variant="scale">
            <div className="story-beginning__media">
              <img
                src="/images/showroom-display.jpg"
                alt="Maruthi Jewellery showroom heritage display"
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
              textAnimation="blur"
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
                <span>Purity Assured</span>
              </div>
              <div className="story-pillar">
                <Sparkles size={20} aria-hidden="true" />
                <span>Skilled Craftsmanship</span>
              </div>
              <div className="story-pillar">
                <HeartHandshake size={20} aria-hidden="true" />
                <span>Customer Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founder Introduction (Editable Placeholder) */}
      <section className="section section--cream">
        <div className="container">
          <Reveal variant="up">
            <div className="founder-card">
              <div className="founder-card__monogram" aria-hidden="true">
                <img src="/logo.png" alt="" />
              </div>
              <div className="founder-card__body">
                <span className="eyebrow">{STORY_CONTENT.founder.eyebrow}</span>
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
            textAnimation="fold"
            subtitle="From a vision of honest purity to a cherished destination for fine jewellery."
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

      {/* 5. Jewellery Traditions & Styles */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Artistic Heritage"
            title="Jewellery Traditions & Styles"
            fontVariant="milky"
            headingColor="#335c67"
            textAnimation="flip"
            subtitle="Celebrating diverse regional artistry alongside contemporary fine jewellery forms."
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

      {/* 6. Craftsmanship & Artistry Feature Band */}
      <section className="section section--champagne">
        <div className="container artistry-band">
          <Reveal variant="scale">
            <div className="artistry-band__media">
              <img
                src="/images/craftsmanship-atelier.jpg"
                alt="Master artisan hand-finishing 22K gold jewellery"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div className="artistry-band__content">
            <SectionHeading
              eyebrow="Artistry"
              title="Where Tradition Meets Art"
              align="left"
              fontVariant="junicode"
              headingColor="#14213d"
              textAnimation="split"
              subtitle="Our jewellery is a blend of time-honoured techniques and modern design sensibilities. Every piece is crafted by skilled artisans, ensuring unmatched detailing, durability, and beauty."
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
            title="Our Core Values"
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
