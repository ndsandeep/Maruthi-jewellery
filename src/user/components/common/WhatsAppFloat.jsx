import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import WhatsAppModal from '../../../shared/components/WhatsAppModal'
import { useSiteContent } from '../../../shared/services/useSiteContent'
import './WhatsAppFloat.css'

function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const settings = useSiteContent('settings')

  if (!settings.enableWhatsappFloat) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="wa-float"
        aria-label="Open WhatsApp enquiry form"
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span className="wa-float__label">WhatsApp</span>
      </button>

      <WhatsAppModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}

export default WhatsAppFloat
