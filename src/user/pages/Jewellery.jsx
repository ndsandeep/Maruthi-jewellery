import { useState, useRef } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gem, Search, X } from 'lucide-react'
import PageTransition from '../components/animations/PageTransition'
import SEO from '../../seo/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import JewelleryCard from '../components/common/JewelleryCard'
import Carousel from '../components/common/Carousel'
import Reveal from '../components/animations/Reveal'
import Button from '../../shared/components/Button'
import {
  JEWELLERY_WORLD_CARDS,
} from '../../shared/constants/collections'
import { useSiteContent } from '../../shared/services/useSiteContent'
import {
  necklaceRoyalImg,
  ringDiamondImg,
  bridalSetImg,
  platinumJewelleryImg,
  earringsJhumkaImg,
  banglesGoldImg,
  showroomDisplayImg,
} from '../assets/images'
import './Jewellery.css'

const PERFECT_MATCH_TILES = [
  { id: 'earrings', label: 'EARRINGS', image: earringsJhumkaImg },
  { id: 'rings', label: 'RINGS', image: ringDiamondImg },
  { id: 'pendant-sets', label: 'PENDANTS', image: showroomDisplayImg },
  { id: 'mangalsutra', label: 'MANGALSUTRA', image: bridalSetImg },
  { id: 'bracelets', label: 'BRACELETS', image: platinumJewelleryImg },
  { id: 'bangles', label: 'BANGLES', image: banglesGoldImg },
  { id: 'necklaces', label: 'NECKLACES', image: necklaceRoyalImg },
]

function Jewellery() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const urlQuery = searchParams.get('q') || ''
  const [searchQuery, setSearchQuery] = useState(urlQuery)
  const catalogueRef = useRef(null)
  const storeItems = useSiteContent('items')
  const categories = useSiteContent('categories').filter((category) => category.active)

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: catId })
    }
    catalogueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredItems = storeItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.tags?.includes(activeCategory)
    if (!matchesCategory) return false
    if (!normalizedQuery) return true
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.metal.toLowerCase().includes(normalizedQuery) ||
      (item.productId && item.productId.toLowerCase().includes(normalizedQuery)) ||
      item.description.toLowerCase().includes(normalizedQuery)
    )
  })

  const trendingEditorial = [
    {
      id: 'auspicious',
      title: 'Auspicious Occasion',
      image: '/images/necklace-royal.jpg',
      item: storeItems[0],
    },
    {
      id: 'gifting',
      title: 'Gifting Jewellery',
      image: '/images/bangles-gold.jpg',
      item: storeItems[2] || storeItems[0],
    },
    {
      id: 'contemporary-edit',
      title: 'Contemporary Edit',
      image: '/images/platinum-jewellery.jpg',
      item: storeItems[5] || storeItems[0],
    },
  ]

  const activeLabel =
    categories.find((category) => category.id === activeCategory)?.label || 'All Jewellery'

  return (
    <PageTransition>
      <SEO page="jewellery" />
      {/* 1. Hero Section */}
      <PageHero
        title="Jewellery"
        subtitle="Timeless designs in hallmarked gold, natural diamonds, and 950 platinum — crafted for every moment."
        image={necklaceRoyalImg}
        variant="jewellery"
        textAnimation="pressure"
      />

      {/* 2. Search Bar + Category Filter Bar + Showcase Grid */}
      <section ref={catalogueRef} className="section section--ivory">
        <div className="container">
          <div className="jewellery-search-wrap">
            <div className="jewellery-search">
              <Search size={18} className="jewellery-search__icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by jewellery name, product ID (e.g. MJ-TM-101), or metal..."
                aria-label="Search jewellery collections"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="jewellery-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="category-filter-bar" role="tablist" aria-label="Jewellery categories">
            {[{ id: 'all', label: 'All Jewellery' }, ...categories].map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`category-pill ${activeCategory === cat.id ? 'category-pill--active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <SectionHeading
            eyebrow="Collection Showcase"
            title={activeLabel}
            fontVariant="nohemi"
            headingColor="#14213d"
            textAnimation="curved"
            subtitle="Select any piece to explore its metal purity, craftsmanship details, and bespoke showroom availability."
          />

          <motion.div
            key={`${activeCategory}-${normalizedQuery}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {filteredItems.length > 0 && (
              <>
                <div className="carousel-row-band carousel-row-band--row1">
                  <Carousel ariaLabel="Jewellery collection row 1" itemWidth="285px">
                    {(filteredItems.length >= 6
                      ? filteredItems.slice(0, Math.ceil(filteredItems.length / 2))
                      : filteredItems
                    ).map((item, idx) => (
                      <JewelleryCard
                        key={item.id}
                        item={item}
                        index={idx}
                      />
                    ))}
                  </Carousel>
                </div>

                {filteredItems.length >= 6 && (
                  <div className="carousel-row-band carousel-row-band--row2">
                    <Carousel ariaLabel="Jewellery collection row 2" itemWidth="285px">
                      {filteredItems
                        .slice(Math.ceil(filteredItems.length / 2))
                        .map((item, idx) => (
                          <JewelleryCard
                            key={item.id}
                            item={item}
                            index={idx}
                          />
                        ))}
                    </Carousel>
                  </div>
                )}
              </>
            )}
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="jewellery-empty">
              <p>No jewellery pieces matched &ldquo;{searchQuery}&rdquo; in this category.</p>
              <Button
                variant="emerald"
                onClick={() => {
                  setSearchQuery('')
                  handleCategoryChange('all')
                }}
              >
                Reset Search &amp; Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Maruti Special's (Editorial Banner + Overlapping Two-Photo Showcase) */}
      <section className="specials-editorial">
        <div className="specials-banner">
          <div className="specials-banner__bg" aria-hidden="true">
            <img src={ringDiamondImg} alt="" />
            <div className="specials-banner__scrim" />
          </div>

          <div className="container specials-banner__inner">
            <motion.div
              className="specials-banner__copy"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="specials-banner__head">
                <h2 className="specials-banner__title">Maruti Special&apos;s</h2>
                <span className="specials-banner__pill">
                  <Gem size={13} aria-hidden="true" />
                  <span>Gold &amp; Diamonds</span>
                </span>
              </div>
              <p className="specials-banner__sub">
                Signature temple heirlooms, bridal ensembles, and natural diamond rings.
                <br />
                Explore our finest atelier showcases.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container specials-panels">
          <motion.button
            type="button"
            className="specials-panel"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => navigate(`/jewellery/${storeItems[0]?.id || ''}`)}
          >
            <img src={bridalSetImg} alt="Temple & Bridal Gold" loading="lazy" />
            <div className="specials-panel__scrim" aria-hidden="true" />
            <span className="specials-panel__label">Temple &amp; Bridal Gold</span>
          </motion.button>

          <motion.button
            type="button"
            className="specials-panel"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => navigate(`/jewellery/${(storeItems[3] || storeItems[0])?.id || ''}`)}
          >
            <img src={platinumJewelleryImg} alt="Diamond Rings & Platinum" loading="lazy" />
            <div className="specials-panel__scrim" aria-hidden="true" />
            <span className="specials-panel__label">Diamond Rings &amp; Platinum</span>
          </motion.button>
        </div>
      </section>

      {/* 4. Find Your Perfect Match (4x2 Category Tile Grid) */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            title="Find Your Perfect Match"
            fontVariant="harmond"
            headingColor="#bc4749"
            textAnimation="blur"
            subtitle="Explore by Categories"
          />

          <div className="match-grid">
            {PERFECT_MATCH_TILES.map((tile, idx) => (
              <motion.button
                key={tile.id}
                type="button"
                className="match-tile"
                onClick={() => handleCategoryChange(tile.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: idx * 0.04, duration: 0.45 }}
              >
                <div className="match-tile__media">
                  <img src={tile.image} alt={tile.label} loading="lazy" />
                </div>
                <span className="match-tile__label">{tile.label}</span>
              </motion.button>
            ))}

            <button
              type="button"
              className="match-tile match-tile--all"
              onClick={() => handleCategoryChange('all')}
            >
              <div className="match-tile__count-box">
                <span className="match-tile__count">15+</span>
                <span className="match-tile__count-sub">Categories to choose from</span>
              </div>
              <span className="match-tile__label">VIEW ALL</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Trending Now (3-Column Editorial Showcase) */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            title="Trending Now"
            fontVariant="milky"
            headingColor="#335c67"
            textAnimation="flip"
            subtitle="Jewellery pieces everyone’s eyeing right now"
          />

          <div className="trending-editorial-grid">
            {trendingEditorial.map((entry, idx) => (
              <motion.button
                key={entry.id}
                type="button"
                className="trending-editorial-item"
                onClick={() => navigate(`/jewellery/${entry.item.id}`)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
              >
                <div className="trending-editorial-item__media">
                  <img src={entry.image} alt={entry.title} loading="lazy" />
                </div>
                <span className="trending-editorial-item__title">{entry.title}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Maruti's World */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Curated for Everyone"
            title="Maruti's World"
            fontVariant="agrave"
            headingColor="#588157"
            textAnimation="fold"
            subtitle="Timeless designs tailored for women, men, kids, and brides."
          />

          <div className="jworld-grid">
            {JEWELLERY_WORLD_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: idx * 0.07, duration: 0.5 }}
              >
                <Link
                  to={`/jewellery?category=${card.filter}`}
                  onClick={() => handleCategoryChange(card.filter)}
                  className="jworld-tile"
                >
                  <div className="jworld-tile__media">
                    <img src={card.image} alt={card.title} loading="lazy" />
                  </div>
                  <div className="jworld-tile__pill">
                    <span>{card.title}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Editorial Feature Band */}
      <section className="section section--ivory">
        <div className="container moments-band">
          <Reveal variant="scale">
            <div className="moments-band__media">
              <img
                src={ringDiamondImg}
                alt="Floral diamond solitaire ring"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div className="moments-band__content">
            <SectionHeading
              eyebrow="Bespoke & Bridal"
              title="Crafted for Your Special Moments"
              align="left"
              fontVariant="harmond"
              headingColor="#250902"
              textAnimation="blur"
              subtitle="Looking for a custom heirloom or bridal trousseau tailored to your vision? Connect with our showroom specialists for a private viewing."
            />
            <Reveal variant="up" delay={0.16}>
              <Button to="/contact" variant="emerald">
                Enquire With Us
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default Jewellery
