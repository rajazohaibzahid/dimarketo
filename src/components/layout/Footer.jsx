import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Container from '../ui/Container'
import { Brand } from './Navbar'
import { navigation } from '../../data/site'
export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="footer-top">
          <div>
            <Brand />
            <p>
              Thoughtful strategy. Distinctive design.
              <br />
              Digital experiences built to move you forward.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <Link to="/contact">
              Contact <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dimarketo. All rights reserved.</span>
          <span className="mono">INDEPENDENT MINDSET. CONNECTED THINKING.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </Container>
    </footer>
  )
}
