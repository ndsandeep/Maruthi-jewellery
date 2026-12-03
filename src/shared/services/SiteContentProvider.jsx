import { useEffect, useState } from 'react'
import { SITE_CONTENT_DEFAULTS, subscribeToSiteContent } from './siteContent'
import { SiteContentContext } from './siteContentContext'

function SiteContentProvider({ children }) {
  const [content, setContent] = useState(SITE_CONTENT_DEFAULTS)
  const [syncError, setSyncError] = useState('')

  useEffect(() => {
    return subscribeToSiteContent(
      (nextContent, hasSyncError) => {
        setContent(nextContent)
        setSyncError(
          hasSyncError ? 'Live website content is temporarily unavailable.' : ''
        )
      },
      (error) => {
        console.error('Unable to sync website content from Firebase:', error)
        setSyncError('Live website content is temporarily unavailable.')
      }
    )
  }, [])

  return (
    <SiteContentContext.Provider value={{ content, syncError }}>
      {children}
    </SiteContentContext.Provider>
  )
}

export default SiteContentProvider
