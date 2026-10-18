import { useParams, Link } from 'react-router-dom'
import { Check, ArrowLeft } from 'lucide-react'
import { services } from '../data/services'
import Container from '../components/ui/Container'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'
import ServiceCard from '../components/ui/ServiceCard'
import AnimatedReveal from '../components/ui/AnimatedReveal'
import ContactCTA from '../components/sections/ContactCTA'
import NotFound from './NotFound'
export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  if (!service) return <NotFound />
  return (
    <>
      <SEO title={service.title} description={service.description} />
      <section className="page-intro">
        <Container>
          <Link to="/services" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            All services
          </Link>
          <AnimatedReveal key={slug}>
            <p className="eyebrow">
              <span />
              {service.category}
            </p>
            <h1>{service.headline}</h1>
            <p className="intro-description">{service.description}</p>
            <Button to={`/contact?service=${service.slug}`}>Discuss your project</Button>
          </AnimatedReveal>
        </Container>
      </section>
      <section className="section">
        <Container className="detail-grid">
          <div>
            <p className="eyebrow">
              <span />
              THE RIGHT FIT
            </p>
            <h2>
              Built around
              <br />
              <em>your next step.</em>
            </h2>
            <p className="section-description">{service.fit}</p>
          </div>
          <div className="deliverables">
            <p className="eyebrow">WHAT WE CAN HELP WITH</p>
            {service.deliverables.map((item) => (
              <div key={item}>
                <Check size={19} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
            <p className="disclosure">
              Your proposal will define the specific deliverables and scope.
            </p>
          </div>
        </Container>
      </section>
      <section className="section process-section">
        <Container>
          <h2 className="related-title">Connected expertise.</h2>
          <div className="services-grid">
            {services
              .filter((item) => item.slug !== slug)
              .slice(0, 3)
              .map((item, index) => (
                <ServiceCard key={item.slug} service={item} index={index} />
              ))}
          </div>
        </Container>
      </section>
      <ContactCTA />
    </>
  )
}
