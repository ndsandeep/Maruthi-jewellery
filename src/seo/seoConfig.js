export const SITE_URL = 'https://marutijewellers.in'
export const BRAND_NAME = 'Maruti Jewellery'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.png`

export const SEO_PAGES = {
  home: {
    title: `Elegant Jewellery Collections | ${BRAND_NAME}`,
    description:
      'Explore beautiful jewellery collections at Maruti Jewellery featuring hallmarked gold, natural diamond, platinum, and heritage bridal designs.',
    keywords:
      'Maruti Jewellery, jewellery collections, gold jewellery designs, diamond jewellery, bridal jewellery, platinum jewellery, Secunderabad jewellers',
    path: '/',
    robots: 'index, follow',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  'our-story': {
    title: `Our Story | ${BRAND_NAME}`,
    description:
      'Discover the story of Maruti Jewellery, our 20+ years of craftsmanship, family values, and dedication to purity and transparent service.',
    keywords:
      'Maruti Jewellery story, heritage jewellery, traditional jewellery craftsmanship, family jewellers, BIS hallmarked gold',
    path: '/our-story',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Story', path: '/our-story' },
    ],
  },
  jewellery: {
    title: `Explore Gold, Diamond and Bridal Jewellery | ${BRAND_NAME}`,
    description:
      'Discover curated gold jewellery, diamond rings, bridal necklaces, earrings, bracelets, and platinum jewellery at Maruti Jewellery.',
    keywords:
      'gold jewellery, diamond jewellery, bridal jewellery, gold necklaces, diamond rings, elegant earrings, bracelets, platinum jewellery',
    path: '/jewellery',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Jewellery', path: '/jewellery' },
    ],
  },
  reviews: {
    title: `Customer Reviews & Stories | ${BRAND_NAME}`,
    description:
      'Read verified customer experiences and reflections on gold, diamond, and bridal jewellery craftsmanship at Maruti Jewellery.',
    keywords:
      'Maruti Jewellery reviews, customer testimonials, gold jewellery feedback, Secunderabad jewellery showroom reviews',
    path: '/reviews',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Reviews', path: '/reviews' },
    ],
  },
  contact: {
    title: `Contact Us | ${BRAND_NAME}`,
    description:
      'Get in touch with Maruti Jewellery for showroom visits, bespoke jewellery enquiries, collection details, and customer assistance.',
    keywords:
      'contact Maruti Jewellery, jewellery showroom Secunderabad, bespoke jewellery enquiry, gold jewellery appointment',
    path: '/contact',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  admin: {
    title: `Admin Portal | ${BRAND_NAME}`,
    description: `Internal management portal for ${BRAND_NAME}.`,
    keywords: '',
    path: '/admin',
    robots: 'noindex, nofollow',
    breadcrumbs: [],
  },
}
