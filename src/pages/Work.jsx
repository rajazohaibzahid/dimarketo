import { useState } from 'react'
import Container from '../components/ui/Container'
import SEO from '../components/ui/SEO'
import ProjectCard from '../components/ui/ProjectCard'
import AnimatedReveal from '../components/ui/AnimatedReveal'
import ContactCTA from '../components/sections/ContactCTA'
import { projects } from '../data/projects'
const filters = ['All projects', ...new Set(projects.map((project) => project.category))]
export default function Work() {
  const [filter, setFilter] = useState('All projects')
  const visible = projects.filter(
    (project) => filter === 'All projects' || project.category === filter,
  )
  return (
    <>
      <SEO
        title="Work & creative explorations"
        description="Explore Dimarketo’s independent design concepts across websites, software interfaces, and brand direction. All projects are explicitly labeled samples."
      />
      <section className="page-intro">
        <Container>
          <AnimatedReveal>
            <p className="eyebrow">
              <span />
              CREATIVE EXPLORATIONS
            </p>
            <h1>
              A little perspective.
              <br />
              <em>A lot of possibility.</em>
            </h1>
            <p className="intro-description">
              Independent concepts exploring the meeting point of clarity, character, and digital
              craft.
            </p>
          </AnimatedReveal>
        </Container>
      </section>
      <section className="section section-tight">
        <Container>
          <div className="filter-row" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          <p className="disclosure work-disclosure">
            Sample projects only. The brands and interfaces below are creative concepts, not client
            engagements or evidence of business results.
          </p>
          <p className="sr-only" role="status">
            {visible.length} projects shown.
          </p>
          <div className="project-grid">
            {visible.map((project) => (
              <AnimatedReveal key={project.id}>
                <ProjectCard project={project} expanded />
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>
      <ContactCTA />
    </>
  )
}
