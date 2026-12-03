import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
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
import SEO from '../../seo/SEO'
import SplitText from '../components/animations/SplitText'
import Reveal from '../components/animations/Reveal'
import { TypeText } from '../components/animations/ReactBitsText'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../../shared/components/Button'
import JewelleryCard from '../components/common/JewelleryCard'
import Carousel from '../components/common/Carousel'
import VideoSection from '../components/common/VideoSection'
import {
  HOME_COLLECTION_CARDS,
  JEWELLERY_WORLD_CARDS,
  MOOD_COLLECTIONS,
} from '../../shared/constants/collections'
import { BRAND_VALUES } from '../../shared/constants/story'
import { useSiteContent } from '../../shared/services/useSiteContent'
import {
  heroModelImg,
  moodWomenImg,
  bridalSetImg,
  necklaceRoyalImg,
  ringDiamondImg,
  earringsJhumkaImg,
  platinumJewelleryImg,
  craftsmanshipAtelierImg,
  showroomDisplayImg,
} from '../assets/images'
import './Home.css'

const VALUE_ICONS = {
  heritage: Gem,
  certified: Award,
  range: Crown,
  care: HeartHandshake,
}

const HERO_SLIDES = [
  {
    src: heroModelImg,
    alt: 'Woman wearing 22K temple gold necklace and jhumka earrings',
  },
  {
    src: moodWomenImg,
    alt: 'Woman wearing delicate gold pendant and drop earrings',
  },
  {
    src: bridalSetImg,
    alt: 'Traditional South Indian gold and Kemp bridal necklace set',
  },
  {
    src: necklaceRoyalImg,
    alt: 'Handcrafted 22K gold royal temple necklace',
  },
  {
    src: ringDiamondImg,
    alt: 'Floral solitaire diamond ring in 18K gold',
  },
  {
    src: earringsJhumkaImg,
    alt: 'Traditional 22K gold emerald drop jhumkas',
  },
  {
    src: platinumJewelleryImg,
    alt: 'Contemporary 950 platinum and diamond collar ensemble',
  },
]

function Home() {
  const [heroIdx, setHeroIdx] = useState(0)
  const allItems = useSiteContent('items')
  const profile = useSiteContent('profile')
  const offers = useSiteContent('offers').filter((offer) => offer.active)

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 1500)
    return () => clearInterval(timer)
  }, [])

  const trendingItems = allItems.filter((item) => item.tags?.includes('trending')).slice(0, 12)
  const signatureItems = allItems
    .filter((item) => item.tags?.includes('bridal') || item.tags?.includes('temple') || item.tags?.includes('diamond'))
    .slice(0, 6)

  return (
    <PageTransition>
      <SEO page="home" />
      {/* 1. Full-Screen Auto-Sliding Hero (1.5s interval) */}
      <section className="hero">
        <div className="hero__media-wrap" aria-hidden="true">
          <AnimatePresence mode="sync">
            <motion.img
              key={HERO_SLIDES[heroIdx].src}
              src={HERO_SLIDES[heroIdx].src}
              alt={HERO_SLIDES[heroIdx].alt}
              className="hero__bg-img"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          </AnimatePresence>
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
              animation="split"
              className="hero__title"
              delay={0.08}
            />
            <TypeText
              text="Discover a curated showcase of hallmarked gold, natural diamond, platinum, and heritage bridal jewellery at Maruti Jewellery."
              className="hero__subtitle"
              speed={16}
            />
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
            eyebrow="Welcome to Maruti Jewellery"
            title="Where Tradition Meets Quiet Luxury"
            fontVariant="agrave"
            headingColor="#250902"
            textAnimation="blur"
            subtitle="Every creation is shaped to honour meaningful milestones — from sacred bridal heirlooms and temple gold artistry to refined diamond and platinum pieces made for modern life."
          />
        </div>
      </section>

      {/* 3. Maruti Jewellery World – Find the Perfect Present */}
      <section className="section section--fluted">
        <div className="container">
          <div className="world-header">
            <Reveal variant="blur">
              <span className="eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                Maruti Jewellery World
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
                <Link to={`/jewellery/${card.productSlug || 'royal-temple-haram'}`} className="world-card">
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
            textAnimation="split-flap"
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
                <Link to={`/jewellery/${cat.productSlug || 'royal-temple-haram'}`} className="category-card">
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
            textAnimation="proximity"
            subtitle="Selected pieces admired for their intricate detailing, balanced proportions, and enduring appeal."
          />

          <div className="carousel-row-band carousel-row-band--row1">
            <Carousel ariaLabel="Trending Now row 1" itemWidth="275px">
              {trendingItems.slice(0, 6).map((item, idx) => (
                <JewelleryCard
                  key={item.id}
                  item={item}
                  index={idx}
                />
              ))}
            </Carousel>
          </div>

          {trendingItems.length > 6 && (
            <div className="carousel-row-band carousel-row-band--row2">
              <Carousel ariaLabel="Trending Now row 2" itemWidth="275px">
                {trendingItems.slice(6, 12).map((item, idx) => (
                  <JewelleryCard
                    key={item.id}
                    item={item}
                    index={idx}
                  />
                ))}
              </Carousel>
            </div>
          )}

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
                  to={`/jewellery/${mood.productSlug || 'royal-temple-haram'}`}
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
        fallbackImage={craftsmanshipAtelierImg}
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
                src={showroomDisplayImg}
                alt="Ornate gold necklace displayed inside Maruti Jewellery showroom"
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
              subtitle="Rooted in respect for authentic Indian karigari and transparent purity, Maruti Jewellery brings families together around pieces meant to be treasured across generations."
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

          <Carousel ariaLabel="Signature Collections carousel" itemWidth="310px">
            {signatureItems.map((item, idx) => (
              <JewelleryCard
                key={item.id}
                item={item}
                index={idx}
              />
            ))}
          </Carousel>
        </div>
      </section>

      {offers.length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <SectionHeading
              eyebrow="Showroom Highlights"
              title="Current Offers"
              fontVariant="galgo"
              headingColor="#14213d"
            />
            <div className="offers-grid offers-scroll-stack">
              {offers.map((offer, idx) => (
                <article
                  className="offer-card offer-card--stack"
                  key={offer.id}
                  style={{ '--stack-index': idx }}
                >
                  {offer.badge && <span className="eyebrow">{offer.badge}</span>}
                  <h3 className="offer-card__title">{offer.title}</h3>
                  <p>{offer.description}</p>
                  {offer.validUntil && <small>{offer.validUntil}</small>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Brand Values */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="Our Promise"
            title="Why Choose Maruti Jewellery?"
            fontVariant="humane"
            headingColor="#b91c1c"
            textAnimation="blur"
          />

          <div className="values-grid values-scroll-stack">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.id] || Gem
              return (
                <Reveal key={val.id} variant="up" delay={idx * 0.08}>
                  <div className="value-card value-card--stack" style={{ '--stack-index': idx }}>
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
                  src={showroomDisplayImg}
                  alt="Maruti Jewellery showroom display"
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
                    <strong>{profile.name}</strong>
                    <span>{profile.address}</span>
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
    </PageTransition>
  )
}

export default Home
