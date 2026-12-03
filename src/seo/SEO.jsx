import { useEffect } from 'react'
import { BRAND_NAME, DEFAULT_OG_IMAGE, SEO_PAGES, SITE_URL } from './seoConfig'
import {
  getBreadcrumbSchema,
  getOrganizationSchema,
  getWebsiteSchema,
} from './structuredData'

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function SEO({ page = 'home', title, description, keywords, path }) {
  const config = SEO_PAGES[page] || SEO_PAGES.home
  const resolvedTitle = title || config.title
  const resolvedDescription = description || config.description
  const resolvedKeywords = keywords !== undefined ? keywords : config.keywords
  const resolvedPath = path || config.path
  const canonicalUrl = `${SITE_URL}${resolvedPath}`
  const robots = config.robots || 'index, follow'

  useEffect(() => {
    document.title = resolvedTitle

    upsertMeta('name', 'description', resolvedDescription)
    if (resolvedKeywords) {
      upsertMeta('name', 'keywords', resolvedKeywords)
    }
    upsertMeta('name', 'robots', robots)
    upsertLink('canonical', canonicalUrl)

    // Open Graph
    upsertMeta('property', 'og:title', resolvedTitle)
    upsertMeta('property', 'og:description', resolvedDescription)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE)
    upsertMeta('property', 'og:site_name', BRAND_NAME)

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', resolvedTitle)
    upsertMeta('name', 'twitter:description', resolvedDescription)
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE)

    // JSON-LD Structured Data
    const schemas = [getOrganizationSchema(), getWebsiteSchema()]
    const breadcrumb = getBreadcrumbSchema(config.breadcrumbs)
    if (breadcrumb) schemas.push(breadcrumb)

    let script = document.head.querySelector('script[data-seo-jsonld="true"]')
    if (!script) {
      script = document.createElement('script')
      script.setAttribute('type', 'application/ld+json')
      script.setAttribute('data-seo-jsonld', 'true')
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(schemas)
  }, [resolvedTitle, resolvedDescription, resolvedKeywords, canonicalUrl, robots, config.breadcrumbs])

  return null
}

export default SEO
