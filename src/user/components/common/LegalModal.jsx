import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useSiteContent } from '../../../shared/services/useSiteContent'
import './CookieConsent.css'

function LegalModal({ activeDoc, onClose }) {
  const legal = useSiteContent('legal')

  useEffect(() => {
    if (!activeDoc) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [activeDoc, onClose])

  if (!activeDoc) return null

  const title =
    activeDoc === 'privacy'
      ? 'Privacy Policy'
      : activeDoc === 'terms'
        ? 'Terms & Conditions'
        : 'Purity & Quality Policy'

  const body =
    activeDoc === 'privacy'
      ? legal.privacy
      : activeDoc === 'terms'
        ? legal.terms
        : legal.purity

  return (
    <div className="legal-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="legal-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="legal-modal-close"
          onClick={onClose}
          aria-label="Close legal policy"
        >
          <X size={18} />
        </button>
        <h2 className="legal-modal-title">{title}</h2>
        <p className="legal-modal-body">{body}</p>
      </div>
    </div>
  )
}

export default LegalModal
