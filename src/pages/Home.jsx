import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Gem,
  ArrowRight,
  Award,
  Crown,
  HeartHandshake,
  MapPin,
  Sparkles,
} from 'lucide-react'
import PageTransition from '../components/animations/PageTransition'
import SplitText from '../components/animations/SplitText'
import Reveal from '../components/animations/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import JewelleryCard from '../components/common/JewelleryCard'
import JewelleryModal from '../components/common/JewelleryModal'
import VideoSection from '../components/common/VideoSection'
import {
  HOME_COLLECTION_CARDS,
  JEWELLERY_ITEMS,
  JEWELLERY_WORLD_CARDS,
  MOOD_COLLECTIONS,
} from '../data/collections'
import { BRAND_INFO, BRAND_VALUES } from '../data/story'
import './Home.css'

const VALUE_ICONS = {
  heritage: Gem,
  certified: Award,
  range: Crown,
  care: HeartHandshake,
}

function Home() {
  const [selectedPiece, setSelectedPiece] = useState(null)

  const trendingItems = JEWELLERY_ITEMS.filter((item) => item.tags.includes('trending')).slice(0, 8)
  const signatureItems = JEWELLERY_ITEMS.filter((item) => item.tags.includes('bridal') || item.tags.includes('temple')).slice(0, 3)

  return (
    <PageTransition>
      {/* 1. Full-Screen Hero */}
      <section className="hero">
        <div className="hero__media-wrap" aria-hidden="true">
          <img
            src="/images/hero-model.jpg"
            alt=""
            className="hero__bg-img"
          />
          <div className="hero__scrim" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <Reveal variant="blur">
              <span className="eyebrow">Timeless Elegance</span>
            </Reveal>
            <SplitText
              text="Crafted Jewellery for Every Occasion"
              as="h1"
              className="hero__title"
              delay={0.08}
            />
            <Reveal variant="blur" delay={0.2}>
              <p className="hero__subtitle">
                Discover a curated showcase of hallmarked gold, natural diamond, platinum, and
                heritage bridal jewellery at Maruthi Jewellery.
              </p>
            </Reveal>
            <Reveal variant="up" delay={0.3}>
              <div className="hero__actions">
                <Button to="/jewellery" variant="gold" size="lg">
                  Explore Collection
                </Button>
                <Button to="/our-story" variant="outline-gold" size="lg" showArrow={false}>
                  Our Story
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section className="section section--white">
        <div className="container brand-intro">
          <SectionHeading
            eyebrow="Welcome to Maruthi Jewellery"
            title="Where Tradition Meets Quiet Luxury"
            fontVariant="agrave"
            headingColor="#250902"
            textAnimation="blur"
            subtitle="Every creation is shaped to honour meaningful milestones — from sacred bridal heirlooms and temple gold artistry to refined diamond and platinum pieces made for modern life."
          />
        </div>
      </section>

      {/* 3. Maruthi Jewellery World – Find the Perfect Present */}
      <section className="section section--fluted">
        <div className="container">
          <div className="world-header">
            <Reveal variant="blur">
              <span className="eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                Maruthi Jewellery World
              </span>
            </Reveal>
            <SplitText
              text="Find the Perfect Present"
              as="h2"
              animation="fold"
              className="world-header__title"
            />
            <Reveal variant="blur" delay={0.12}>
              <p className="world-header__subtitle">
                Thoughtful creations curated for every generation and celebration
              </p>
            </Reveal>
          </div>

          <div className="world-grid">
            {JEWELLERY_WORLD_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={`/jewellery?category=${card.filter}`} className="world-card">
                  <div className="world-card__media">
                    <img src={card.image} alt={card.title} loading="lazy" />
                  </div>
                  <div className="world-card__label">
                    <span className="world-card__title">{card.title}</span>
                    <span className="world-card__sub">{card.subtitle}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Collections (8 Cards) */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Curated Categories"
            title="Our Collections"
            fontVariant="galgo"
            headingColor="#14213d"
            textAnimation="split"
            subtitle="Explore signature categories crafted in hallmarked 22K gold, 18K diamond settings, and 950 platinum."
          />

          <div className="category-grid">
            {HOME_COLLECTION_CARDS.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={`/jewellery?category=${cat.filter}`} className="category-card">
                  <div className="category-card__media">
                    <img src={cat.image} alt={cat.title} loading="lazy" />
                  </div>
                  <div className="category-card__footer">
                    <div>
                      <h3 className="category-card__title">{cat.title}</h3>
                      <span className="category-card__sub">{cat.subtitle}</span>
                    </div>
                    <span className="category-card__arrow" aria-hidden="true">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Now Showcase (8 Cards) */}
      <section className="section section--sapphire-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Featured Highlights"
            title="Trending Now"
            fontVariant="nohemi"
            headingColor="#335c67"
            textAnimation="flip"
            subtitle="Selected pieces admired for their intricate detailing, balanced proportions, and enduring appeal."
          />

          <div className="showcase-grid-4">
            {trendingItems.map((item, idx) => (
              <JewelleryCard
                key={item.id}
                item={item}
                index={idx}
                onExplore={setSelectedPiece}
              />
            ))}
          </div>

          <div className="section-cta-center">
            <Button to="/jewellery" variant="emerald">
              View All Jewellery
            </Button>
          </div>
        </div>
      </section>

      {/* 6. Jewellery Set for Every Mood */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="Styled for Life"
            title="Jewellery Set for Every Mood"
            fontVariant="milky"
            headingColor="#588157"
            textAnimation="blur"
            subtitle="From festive mornings and grand weddings to effortless daily wear and evening outings."
          />

          <div className="mood-grid">
            {MOOD_COLLECTIONS.map((mood, idx) => (
              <motion.div
                key={mood.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={`/jewellery?category=${mood.filter}`}
                  className="mood-card"
                  style={{ '--mood-accent': mood.accent }}
                >
                  <div className="mood-card__accent-bar" aria-hidden="true" />
                  <div className="mood-card__media">
                    <img src={mood.image} alt={mood.title} loading="lazy" />
                  </div>
                  <div className="mood-card__body">
                    <div className="mood-card__head">
                      <h3 className="mood-card__title">{mood.title}</h3>
                      <ArrowRight size={15} className="mood-card__icon" aria-hidden="true" />
                    </div>
                    <p className="mood-card__desc">{mood.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Craftsmanship Video Section */}
      <VideoSection
        eyebrow="Heritage Designs for Modern You"
        title="The Art of Patient Craftsmanship"
        description="Behind every necklace, bangle, and ring lies hours of meticulous handwork — from hand-carved temple reliefs and Kemp stone setting to precision diamond alignment."
        videoSrc="/videos/craftsmanship.mp4"
        fallbackImage="/images/craftsmanship-atelier.jpg"
        imageAlt="Master goldsmith crafting intricate 22K gold jewellery"
        ctaLabel="Explore All Jewellery"
        ctaTo="/jewellery"
      />

      {/* 8. Our Story Introduction */}
      <section className="section section--ivory">
        <div className="container story-intro-grid">
          <Reveal variant="scale">
            <div className="story-intro__image">
              <img
                src="/images/showroom-display.jpg"
                alt="Ornate gold necklace displayed inside Maruthi Jewellery showroom"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div className="story-intro__content">
            <SectionHeading
              eyebrow="Our Story"
              title="A Legacy Built on Purity & Trust"
              align="left"
              fontVariant="aalto"
              headingColor="#14213d"
              textAnimation="fold"
              subtitle="Rooted in respect for authentic Indian karigari and transparent purity, Maruthi Jewellery brings families together around pieces meant to be treasured across generations."
            />
            <Reveal variant="up" delay={0.16}>
              <Button to="/our-story" variant="emerald">
                Read Our Story
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Signature Collections */}
      <section className="section section--plum-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Atelier Exclusives"
            title="Signature Collections"
            fontVariant="bosch"
            headingColor="#bc4749"
            textAnimation="flip"
            subtitle="Heirloom-grade bridal ensembles and temple harams curated for landmark celebrations."
          />

          <div className="showcase-grid-3">
            {signatureItems.map((item, idx) => (
              <JewelleryCard
                key={item.id}
                item={item}
                index={idx}
                onExplore={setSelectedPiece}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Brand Values */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="Our Promise"
            title="Why Choose Maruthi Jewellery?"
            fontVariant="humane"
            headingColor="#00afb9"
            textAnimation="blur"
          />

          <div className="values-grid">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.id] || Gem
              return (
                <Reveal key={val.id} variant="up" delay={idx * 0.06}>
                  <div className="value-card">
                    <span className="value-card__icon" aria-hidden="true">
                      <Icon size={24} />
                    </span>
                    <h3 className="value-card__title">{val.title}</h3>
                    <p className="value-card__desc">{val.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 11. Final Call-to-Action: Visit Our Showroom */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal variant="up">
            <div className="showroom-cta">
              <div className="showroom-cta__media">
                <img
                  src="/images/showroom-display.jpg"
                  alt="Maruthi Jewellery showroom display"
                  loading="lazy"
                />
              </div>
              <div className="showroom-cta__body">
                <span className="eyebrow">Personal Consultation</span>
                <h2 className="showroom-cta__title">Visit Our Showroom</h2>
                <p className="showroom-cta__desc">
                  Experience the warmth, weight, and craftsmanship of our collections in person
                  with guidance from our showroom specialists.
                </p>
                <div className="showroom-cta__address">
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>{BRAND_INFO.name}</strong>
                    <span>{BRAND_INFO.address}</span>
                  </div>
                </div>
                <div className="showroom-cta__actions">
                  <Button to="/contact" variant="emerald">
                    Plan Your Visit
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JewelleryModal item={selectedPiece} onClose={() => setSelectedPiece(null)} />
    </PageTransition>
  )
}

export default Home
