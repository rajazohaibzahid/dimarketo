import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
export default function useRouteFocus() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [pathname])
}
