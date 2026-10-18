import Container from '../components/ui/Container'
import SEO from '../components/ui/SEO'
import AnimatedReveal from '../components/ui/AnimatedReveal'
import ContactForm from '../components/sections/ContactForm'
export default function Contact() {
  return (
    <>
      <SEO
        title="Start a project"
        description="Have a website, software, or marketing project in mind? Share your goals with Dimarketo and take the first step toward your next digital experience."
      />
      <section className="page-intro contact-intro">
        <Container>
          <p className="eyebrow">
            <span />
            LET’S MAKE SOMETHING MEANINGFUL
          </p>
          <h1>
            Your next big thing
            <br />
            <em>starts here.</em>
          </h1>
        </Container>
      </section>
      <section className="section section-tight">
        <Container className="contact-grid">
          <AnimatedReveal>
            <h2>
              A conversation.
              <br />A fresh perspective.
              <br />
              <em>A way forward.</em>
            </h2>
            <p className="section-description">
              Have a clear brief or just the start of an idea? Tell us a little about your business
              and what you have in mind.
            </p>
            <div className="contact-next">
              <p className="eyebrow">WHAT HAPPENS NEXT</p>
              <ol>
                <li>We get to understand your goals.</li>
                <li>We explore the right approach together.</li>
                <li>You receive a clear scope and proposal.</li>
              </ol>
            </div>
            <p className="disclosure">
              No pressure. No one-size-fits-all packages.
              <br />
              Just a thoughtful start to something good.
            </p>
          </AnimatedReveal>
          <ContactForm />
        </Container>
      </section>
    </>
  )
}
