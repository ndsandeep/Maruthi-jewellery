import { useContext } from 'react'
import { SiteContentContext } from './siteContentContext'

export function useSiteContent(key) {
  const value = useContext(SiteContentContext)
  if (!value) {
    throw new Error('useSiteContent must be used within SiteContentProvider.')
  }
  return value.content[key]
}

export function useSiteContentSyncError() {
  const value = useContext(SiteContentContext)
  if (!value) {
    throw new Error('useSiteContentSyncError must be used within SiteContentProvider.')
  }
  return value.syncError
}
