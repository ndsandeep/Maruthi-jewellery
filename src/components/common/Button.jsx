import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './Button.css'

function Button({
  children,
  to,
  href,
  variant = 'gold',
  size = 'md',
  showArrow = true,
  className = '',
  ...props
}) {
  const classes = `mj-btn mj-btn--${variant} mj-btn--${size} gold-shimmer ${className}`.trim()

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight className="mj-btn__icon" size={16} aria-hidden="true" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}

export default Button
