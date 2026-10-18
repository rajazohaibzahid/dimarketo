import {
  ArrowUpRight,
  Code2,
  Layers3,
  MessagesSquare,
  Target,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
const icons = {
  code: Code2,
  layers: Layers3,
  message: MessagesSquare,
  target: Target,
  search: Search,
  shield: ShieldCheck,
}
export default function ServiceCard({ service, index }) {
  const Icon = icons[service.icon]
  return (
    <Link to={`/services/${service.slug}`} className="service-card">
      <div className="service-top">
        <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
        <span className="mono">0{index + 1}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <span className="service-link">
        Explore service <ArrowUpRight size={17} aria-hidden="true" />
      </span>
    </Link>
  )
}
