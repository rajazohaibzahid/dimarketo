import { Asterisk } from 'lucide-react'
import Container from '../components/ui/Container'
import SEO from '../components/ui/SEO'
import AnimatedReveal from '../components/ui/AnimatedReveal'
import ContactCTA from '../components/sections/ContactCTA'
import { principles } from '../data/site'
export default function About() {
  return (
    <>
      <SEO
        title="About us"
        description="Meet the thinking behind Dimarketo: an independent digital agency bringing strategy, creativity, and technology together with purpose."
      />
      <section className="page-intro">
        <Container>
          <AnimatedReveal>
            <p className="eyebrow">
              <span />
              THE THINKING BEHIND THE WORK
            </p>
            <h1>
              Independent in spirit.
              <br />
              <em>Connected by purpose.</em>
            </h1>
            <p className="intro-description">
              Dimarketo brings design, development, and marketing into the same conversation.
              Because the best digital experiences happen when the whole picture makes sense.
            </p>
          </AnimatedReveal>
        </Container>
      </section>
      <section className="about-banner" aria-label="Our philosophy">
        <Container>
          <span className="mono">THE DIMARKETO MINDSET</span>
          <p>
            Think clearly.
            <br />
            Create boldly.
            <br />
            <em>Build thoughtfully.</em>
          </p>
          <Asterisk aria-hidden="true" strokeWidth={0.6} />
        </Container>
      </section>
      <section className="section">
        <Container className="detail-grid">
          <div>
            <p className="eyebrow">
              <span />
              OUR VISION
            </p>
            <h2>
              Make the digital
              <br />
              world more <em>meaningful.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              There’s no shortage of noise online. We want to help ambitious businesses create
              something with substance: a clear story, a useful product, a stronger connection.
            </p>
            <p>
              Our approach starts with understanding. We ask questions, challenge assumptions, and
              find the thread that connects your business goals to your audience’s needs.
            </p>
            <p>
              Then we bring that thinking to life through careful design, purposeful technology, and
              communication that feels like you. Work that is considered from the first sketch to
              the final handover.
            </p>
          </div>
        </Container>
      </section>
      <section className="section process-section">
        <Container>
          <p className="eyebrow">
            <span />
            WHAT WE STAND FOR
          </p>
          <h2>
            Good principles.
            <br />
            <em>Better partnerships.</em>
          </h2>
          <div className="values-grid">
            {principles.map((item, index) => (
              <AnimatedReveal key={item.title} delay={index * 0.06}>
                <span className="mono">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>
      <ContactCTA />
    </>
  )
}
