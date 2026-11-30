import { MessageCircle } from 'lucide-react'
import { BRAND_INFO } from '../../data/story'
import './WhatsAppFloat.css'

function WhatsAppFloat() {
  const defaultMsg = 'Hello Maruthi Jewellery, I would like to know more about your jewellery collections.'
  const href = `https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(defaultMsg)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="wa-float"
      aria-label="Chat with Maruthi Jewellery on WhatsApp"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  )
}

export default WhatsAppFloat
