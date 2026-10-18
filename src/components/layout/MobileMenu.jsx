import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import { navigation } from '../../data/site'
export default function MobileMenu({ onClose }) {
  const menu = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const background = [...document.querySelectorAll('header, main, footer')]
    const inertState = background.map((element) => element.inert)
    background.forEach((element) => {
      element.inert = true
    })
    const items = menu.current.querySelectorAll('a, button')
    items[0]?.focus()
    function onKey(event) {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const first = items[0],
        last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = oldOverflow
      background.forEach((element, index) => {
        element.inert = inertState[index]
      })
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [onClose])
  return (
    <motion.div
      ref={menu}
      id="mobile-navigation"
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <nav>
        {navigation.map((item, index) => (
          <NavLink to={item.to} end={item.to === '/'} key={item.to} onClick={onClose}>
            <span className="mono">0{index + 1}</span>
            {item.label}
          </NavLink>
        ))}
        <NavLink to="/contact" onClick={onClose}>
          <span className="mono">05</span>Start a project
        </NavLink>
        <button onClick={onClose} className="menu-close">
          Close menu
        </button>
      </nav>
    </motion.div>
  )
}
