import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, CheckCircle2 } from 'lucide-react'
import PageTransition from '../components/animations/PageTransition'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Carousel from '../components/common/Carousel'
import Reveal from '../components/animations/Reveal'
import LegalModal from '../components/common/LegalModal'
import { REAL_SHOWROOM_MOMENTS } from '../../shared/constants/reviews'
import { getStoreReviews, saveStoreReviews } from '../../shared/utils/adminStore'
import { showroomDisplayImg } from '../assets/images'
import './Reviews.css'

function Reviews() {
  const [reviews, setReviews] = useState(() => getStoreReviews())
  const [form, setForm] = useState({
    name: '',
    city: '',
    collection: 'Gold Jewellery',
    rating: 5,
    title: '',
    comment: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [legalDoc, setLegalDoc] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.comment.trim() || form.comment.trim().length < 10) {
      setError('Please enter your name and a feedback comment (at least 10 characters).')
      return
    }

    const nextReview = {
      id: `rev-${Date.now()}`,
      name: form.name.trim(),
      city: form.city.trim() || 'Valued Guest',
      rating: form.rating,
      collection: form.collection,
      date: 'Just Now',
      title: form.title.trim() || 'Showroom Experience',
      comment: form.comment.trim(),
    }

    setReviews((prev) => {
      const next = [nextReview, ...prev]
      saveStoreReviews(next)
      return next
    })
    setForm({
      name: '',
      city: '',
      collection: 'Gold Jewellery',
      rating: 5,
      title: '',
      comment: '',
    })
    setError('')
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <PageHero
        title="Customer Reviews"
        subtitle="Real moments and reflections from families who visited Maruti Jewellers in Monda Market, Secunderabad."
        image={showroomDisplayImg}
        variant="reviews"
        textAnimation="blur"
      />

      {/* Rating Summary + Reviews Grid */}
      <section className="section section--ivory">
        <div className="container">
          <div className="reviews-summary">
            <div className="reviews-summary__score">
              <span className="reviews-summary__num">4.9</span>
              <div>
                <div className="reviews-stars" aria-label="4.9 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#ffd166" color="#c19a42" aria-hidden="true" />
                  ))}
                </div>
                <span className="reviews-summary__label">
                  Sample Customer Feedback ({reviews.length} reviews)
                </span>
              </div>
            </div>
          </div>

          <SectionHeading
            eyebrow="Client Stories"
            title="Reflections & Feedback"
            fontVariant="harmond"
            headingColor="#bc4749"
            textAnimation="true-focus"
          />

          <Carousel ariaLabel="Customer reviews carousel" itemWidth="310px">
            {reviews.map((rev, idx) => (
              <motion.article
                key={rev.id}
                className="review-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: Math.min(idx * 0.05, 0.25), duration: 0.45 }}
              >
                {rev.photo && (
                  <div className="review-card__photo">
                    <img src={rev.photo} alt={`${rev.name} at Maruti Jewellers`} loading="lazy" />
                  </div>
                )}

                <div className="review-card__body">
                  <div className="review-card__top">
                    <div className="reviews-stars" aria-label={`${rev.rating} out of 5 stars`}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < rev.rating ? '#ffd166' : 'transparent'}
                          color={i < rev.rating ? '#c19a42' : '#ccc'}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote size={18} className="review-card__quote" aria-hidden="true" />
                  </div>

                  <h3 className="review-card__title">{rev.title}</h3>
                  <p className="review-card__comment">&ldquo;{rev.comment}&rdquo;</p>

                  <div className="review-card__footer">
                    <div>
                      <strong className="review-card__name">{rev.name}</strong>
                      <span className="review-card__meta">
                        {rev.city} • {rev.collection}
                      </span>
                    </div>
                    <span className="review-card__date">{rev.date}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Real-Time Showroom Moments Gallery */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="03 | Customer Care & Personal Service"
            title="Real-Time Showroom Moments"
            fontVariant="agrave"
            headingColor="#335c67"
            textAnimation="shiny"
            subtitle="Genuine counter visits, family selections, and handover moments at Maruti Jewellers."
          />

          <div className="moments-gallery">
            {REAL_SHOWROOM_MOMENTS.map((moment, idx) => (
              <motion.figure
                key={moment.id}
                className="moment-tile"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
              >
                <div className="moment-tile__media">
                  <img src={moment.image} alt={moment.caption} loading="lazy" />
                </div>
                <figcaption className="moment-tile__caption">{moment.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Feedback Form */}
      <section className="section section--cream">
        <div className="container">
          <Reveal variant="up">
            <div className="review-form-box">
              <SectionHeading
                eyebrow="Share Your Experience"
                title="Leave a Review"
                fontVariant="agrave"
                headingColor="#14213d"
                textAnimation="decrypted"
              />

              <form onSubmit={handleSubmit} className="review-form" noValidate>
                <div className="review-form__row">
                  <div className="review-field">
                    <label htmlFor="rev-name">Your Name *</label>
                    <input
                      id="rev-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="review-field">
                    <label htmlFor="rev-city">City</label>
                    <input
                      id="rev-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                      placeholder="Hyderabad"
                    />
                  </div>
                </div>

                <div className="review-form__row">
                  <div className="review-field">
                    <label htmlFor="rev-collection">Collection</label>
                    <select
                      id="rev-collection"
                      value={form.collection}
                      onChange={(e) => setForm((p) => ({ ...p, collection: e.target.value }))}
                    >
                      <option value="Gold Jewellery">Gold Jewellery</option>
                      <option value="Diamond Jewellery">Diamond Jewellery</option>
                      <option value="Platinum Jewellery">Platinum Jewellery</option>
                      <option value="Bridal Jewellery">Bridal Jewellery</option>
                      <option value="Temple Jewellery">Temple Jewellery</option>
                      <option value="Earrings & Bangles">Earrings &amp; Bangles</option>
                    </select>
                  </div>

                  <div className="review-field">
                    <label>Rating</label>
                    <div className="rating-picker" role="radiogroup" aria-label="Star rating">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, rating: num }))}
                          aria-label={`${num} stars`}
                          className="rating-picker__btn"
                        >
                          <Star
                            size={20}
                            fill={num <= form.rating ? '#ffd166' : 'transparent'}
                            color={num <= form.rating ? '#c19a42' : '#aaa'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="review-field">
                  <label htmlFor="rev-title">Headline</label>
                  <input
                    id="rev-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Wonderful Bridal Selection"
                  />
                </div>

                <div className="review-field">
                  <label htmlFor="rev-comment">Your Feedback *</label>
                  <textarea
                    id="rev-comment"
                    rows={4}
                    value={form.comment}
                    onChange={(e) => setForm((p) => ({ ...p, comment: e.target.value }))}
                    placeholder="Share your experience with our jewellery and showroom team..."
                  />
                </div>

                {error && <p className="review-form__error">{error}</p>}

                {submitted && (
                  <div className="review-form__success" role="status">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>Thank you! Your review has been added to this showcase.</span>
                  </div>
                )}

                <p className="review-form__legal-note">
                  By submitting a review, you agree to our{' '}
                  <button
                    type="button"
                    className="cookie-link"
                    onClick={() => setLegalDoc('privacy')}
                  >
                    Privacy Policy
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    className="cookie-link"
                    onClick={() => setLegalDoc('terms')}
                  >
                    Terms &amp; Conditions
                  </button>
                  .
                </p>

                <button type="submit" className="review-form__submit">
                  Submit Feedback
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </PageTransition>
  )
}

export default Reviews
