import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import SocialLinks from '../common/SocialLinks'
import { BRAND_INFO } from '../../data/story'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        {/* Brand Column */}
        <div className="site-footer__brand">
          <Link to="/" className="brand-mark">
            <img src="/logo.png" alt="Maruthi Jewellery emblem" className="brand-mark__logo" />
            <div className="brand-mark__text">
              <span className="brand-mark__name">MARUTHI</span>
              <span className="brand-mark__sub">JEWELLERY</span>
            </div>
          </Link>
          <p className="site-footer__desc">
            A trusted destination for fine gold, diamond, platinum, and heritage bridal jewellery —
            uniting timeless tradition with thoughtful artistry.
          </p>
          <SocialLinks className="site-footer__socials" size={16} />
        </div>

        {/* Quick Links */}
        <div className="site-footer__col">
          <h3 className="site-footer__heading">Quick Links</h3>
          <ul className="site-footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/our-story">Our Story</Link></li>
            <li><Link to="/jewellery">Jewellery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Collections */}
        <div className="site-footer__col">
          <h3 className="site-footer__heading">Collections</h3>
          <ul className="site-footer__list">
            <li><Link to="/jewellery?category=necklaces">Necklaces</Link></li>
            <li><Link to="/jewellery?category=earrings">Earrings</Link></li>
            <li><Link to="/jewellery?category=bangles">Bangles &amp; Bracelets</Link></li>
            <li><Link to="/jewellery?category=rings">Rings</Link></li>
            <li><Link to="/jewellery?category=bridal">Bridal Jewellery</Link></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="site-footer__col">
          <h3 className="site-footer__heading">Contact Us</h3>
          <ul className="site-footer__contact">
            <li>
              <Phone size={15} aria-hidden="true" />
              <a href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}>{BRAND_INFO.phone}</a>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${BRAND_INFO.email}`}>{BRAND_INFO.email}</a>
            </li>
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{BRAND_INFO.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>&copy; {year} {BRAND_INFO.name}. All Rights Reserved.</p>
          <p className="site-footer__note">Crafted Jewellery Showcase • BIS Hallmarked Purity</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
