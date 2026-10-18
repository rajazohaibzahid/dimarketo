import { services } from '../../data/services'
import ServiceCard from '../ui/ServiceCard'
import AnimatedReveal from '../ui/AnimatedReveal'
export default function ServicesGrid() {
  return (
    <div className="services-grid">
      {services.map((service, index) => (
        <AnimatedReveal key={service.slug} delay={(index % 3) * 0.06}>
          <ServiceCard service={service} index={index} />
        </AnimatedReveal>
      ))}
    </div>
  )
}
