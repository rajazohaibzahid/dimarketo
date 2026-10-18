import Container from '../ui/Container'
import Button from '../ui/Button'
import AnimatedReveal from '../ui/AnimatedReveal'
export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <Container>
        <AnimatedReveal>
          <p className="eyebrow">
            <span />
            GOOD THINGS START WITH A CONVERSATION
          </p>
          <h2>
            Have a big idea?
            <br />
            Let’s make it <em>happen.</em>
          </h2>
          <div className="cta-bottom">
            <p>
              Tell us where you want to go.
              <br />
              We’ll help you work out how to get there.
            </p>
            <Button to="/contact">Start a project</Button>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  )
}
