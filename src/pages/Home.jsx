import { ArrowDownRight, Asterisk, ArrowUpRight } from 'lucide-react'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import AnimatedReveal from '../components/ui/AnimatedReveal'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectCard from '../components/ui/ProjectCard'
import SEO from '../components/ui/SEO'
import ServicesGrid from '../components/sections/ServicesGrid'
import ContactCTA from '../components/sections/ContactCTA'
import Process from '../components/sections/Process'
import { projects } from '../data/projects'
import { principles, site } from '../data/site'

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-grid" />
      <div className="orbit-line orbit-one" />
      <div className="orbit-line orbit-two" />
      <div className="sculpture">
        <div className="sculpture-piece piece-one" />
        <div className="sculpture-piece piece-two" />
        <div className="sculpture-piece piece-three" />
      </div>
      <span className="art-coordinate coordinate-top">D / DIGITAL EXCELLENCE</span>
      <span className="art-coordinate coordinate-bottom">STRATEGY × DESIGN × TECHNOLOGY</span>
      <span className="art-cross cross-one">+</span>
      <span className="art-cross cross-two">+</span>
      <div className="art-caption">
        <span className="status-dot" /> IDEAS INTO IMPACT <ArrowUpRight size={15} />
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <SEO title="Strategy, design & digital experiences" description={site.description} />
      <section className="hero-section">
        <Container>
          <div className="hero-grid">
            <AnimatedReveal className="hero-copy">
              <p className="eyebrow">
                <span />
                INDEPENDENT DIGITAL AGENCY
              </p>
              <h1>
                Built to stand out.
                <br />
                Designed to
                <br />
                <em>move forward.</em>
              </h1>
              <p className="hero-description">
                We turn ambitious ideas into meaningful digital experiences. Strategy, design,
                development, and marketing — connected by purpose.
              </p>
              <div className="hero-actions">
                <Button to="/contact">Start a project</Button>
                <Button to="/work" variant="text">
                  Explore our work
                </Button>
              </div>
              <div className="hero-note">
                <span className="status-dot" />
                <span>BIG IDEAS WELCOME. LET’S BUILD WHAT’S NEXT.</span>
              </div>
            </AnimatedReveal>
            <AnimatedReveal delay={0.15} className="hero-art-wrapper">
              <HeroArtwork />
            </AnimatedReveal>
          </div>
          <div className="hero-bottom">
            <span className="mono">A CREATIVE MINDSET. A STRATEGIC APPROACH.</span>
            <a href="#what-we-do" className="scroll-cue">
              Scroll to explore <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>
      <div className="capabilities-strip" aria-label="Our connected capabilities">
        {['Strategy', 'Design', 'Development', 'Marketing', 'Growth'].map((word) => (
          <span key={word}>
            {word}
            <Asterisk size={21} aria-hidden="true" />
          </span>
        ))}
      </div>
      <section className="section" id="what-we-do">
        <Container>
          <AnimatedReveal>
            <SectionHeading
              label="WHAT WE DO"
              title={
                <>
                  One agency.
                  <br />A world of possibilities.
                </>
              }
              description="From the first idea to your next stage of growth, we bring the right skills together to help your business move forward."
            >
              <Button to="/services" variant="text">
                All services
              </Button>
            </SectionHeading>
          </AnimatedReveal>
          <ServicesGrid />
        </Container>
      </section>
      <section className="statement-section section">
        <Container>
          <div className="statement-grid">
            <p className="eyebrow">
              <span />
              THE DIMARKETO APPROACH
            </p>
            <AnimatedReveal>
              <h2>
                Good design gets attention.
                <br />
                <span>Great thinking gives it</span>
                <br />
                <em>somewhere to go.</em>
              </h2>
              <div className="statement-bottom">
                <p>
                  We believe your digital presence should do more than look the part. It should tell
                  your story, solve real problems, and open new possibilities for your business.
                </p>
                <Button to="/about" variant="text">
                  Meet Dimarketo
                </Button>
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <SectionHeading
            label="SELECTED EXPLORATIONS"
            title="Ideas made tangible."
            description="A look at our creative direction through independent concept projects."
          >
            <Button to="/work" variant="text">
              Explore all work
            </Button>
          </SectionHeading>
          <div className="project-grid">
            {projects.slice(0, 2).map((project, index) => (
              <AnimatedReveal key={project.id} delay={index * 0.1}>
                <ProjectCard project={project} />
              </AnimatedReveal>
            ))}
          </div>
          <p className="disclosure">
            Concept work shown for illustration. These are sample projects, not commissioned client
            work.
          </p>
        </Container>
      </section>
      <section className="section process-section">
        <Container>
          <Process />
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="why-grid">
            <AnimatedReveal>
              <p className="eyebrow">
                <span />
                WHY DIMARKETO
              </p>
              <h2>
                A partner in
                <br />
                your <em>next move.</em>
              </h2>
              <p className="section-description">
                Big-picture thinking. Detail-level care.
                <br />A shared ambition to build something better.
              </p>
              <div className="why-symbol" aria-hidden="true">
                <Asterisk strokeWidth={0.65} />
              </div>
            </AnimatedReveal>
            <div className="principles">
              {principles.map((principle, index) => (
                <AnimatedReveal key={principle.title}>
                  <article>
                    <span className="mono">0{index + 1}</span>
                    <div>
                      <h3>{principle.title}</h3>
                      <p>{principle.text}</p>
                    </div>
                  </article>
                </AnimatedReveal>
              ))}
            </div>
          </div>
          <div className="promise-bar">
            <span className="mono">OUR COMMITMENT</span>
            <span>Clear scope.</span>
            <span>Open communication.</span>
            <span>Considered craft.</span>
            <span>
              Work you can own. <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </div>
        </Container>
      </section>
      <ContactCTA />
    </>
  )
}
