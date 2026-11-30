import './Navbar.css'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Our story', href: '/about' },
  { label: 'Jewellery', href: '/jewellery' },
  { label: 'Contact', href: '/contact' },
]

function Navbar({ currentPath }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Maruthi Jewellery home">
        <img className="brand__logo" src="/logo.png" alt="" aria-hidden="true" />
        <span className="brand__wordmark">
          <span className="brand__name">MARUTHI</span>
          <span className="brand__descriptor"> JEWELLERY</span>
        </span>
      </a>

      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map((item) => {
          const isCurrent = currentPath === item.href
          return (
            <a
              className={`primary-nav__link${isCurrent ? ' is-current' : ''}`}
              href={item.href}
              key={item.href}
              aria-current={isCurrent ? 'page' : undefined}
            >
              {item.label}
            </a>
          )
        })}
      </nav>

      <a className="header-cta" href="/jewellery">
        <span>Discover the collection</span>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3.5 10h12m-5-5 5 5-5 5" />
        </svg>
      </a>
    </header>
  )
}

export default Navbar
