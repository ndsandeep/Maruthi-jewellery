import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { useSiteContent } from '../../../shared/services/useSiteContent'
import LegalModal from './LegalModal'
import './CookieConsent.css'

const CONSENT_KEY = 'mj_cookie_consent_session_v1'

function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(CONSENT_KEY)
    } catch {
      return true
    }
  })
  const [legalDoc, setLegalDoc] = useState(null)
  const legal = useSiteContent('legal')

  const handleChoice = (choice) => {
    try {
      sessionStorage.setItem(CONSENT_KEY, choice)
    } catch {
      // Ignore storage errors
    }
    setVisible(false)
  }

  return (
    <>
      {visible && (
        <div className="cookie-banner" role="region" aria-label="Privacy and cookie consent">
          <div className="cookie-banner__inner">
            <div className="cookie-banner__text">
              <ShieldCheck size={18} className="cookie-banner__icon" aria-hidden="true" />
              <p>
                <strong>Privacy &amp; Cookies:</strong> {legal.privacy} View{' '}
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
            </div>

            <div className="cookie-banner__actions">
              <button
                type="button"
                className="cookie-btn cookie-btn--outline"
                onClick={() => handleChoice('essential')}
              >
                Essential Only
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--accept"
                onClick={() => handleChoice('all')}
              >
                Accept All Cookies
              </button>
            </div>
          </div>
        </div>
      )}

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  )
}

export default CookieConsent
