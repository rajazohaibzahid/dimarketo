import Container from '../components/ui/Container'
import SEO from '../components/ui/SEO'
import AnimatedReveal from '../components/ui/AnimatedReveal'
import ServicesGrid from '../components/sections/ServicesGrid'
import ContactCTA from '../components/sections/ContactCTA'
import Process from '../components/sections/Process'
export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Website development, custom software, social media, digital advertising, SEO, and technical maintenance. Connected expertise for your next move."
      />
      <section className="page-intro">
        <Container>
          <AnimatedReveal>
            <p className="eyebrow">
              <span />
              OUR EXPERTISE
            </p>
            <h1>
              Different disciplines.
              <br />
              <em>One clear direction.</em>
            </h1>
            <p className="intro-description">
              The right mix of strategy, creativity, and technology. Built around what your business
              actually needs.
            </p>
          </AnimatedReveal>
        </Container>
      </section>
      <section className="section section-tight">
        <Container>
          <ServicesGrid />
          <p className="disclosure">
            Every engagement starts with a conversation. Scope, timelines, and pricing are agreed
            around your goals.
          </p>
        </Container>
      </section>
      <section className="section process-section">
        <Container>
          <Process />
        </Container>
      </section>
      <ContactCTA />
    </>
  )
}
