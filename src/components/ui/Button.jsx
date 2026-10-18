import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function Button({ children, to, variant = 'primary', className = '', ...props }) {
  const classes = `button button-${variant} ${className}`
  const content = (
    <>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </>
  )
  return to ? (
    <Link to={to} className={classes} {...props}>
      {content}
    </Link>
  ) : (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}
