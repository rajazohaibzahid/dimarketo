import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function ProjectCard({ project, expanded = false }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.style}`} aria-hidden="true">
        <div className="mock-browser">
          <div className="mock-bar">
            <span>{project.name.toLowerCase().replaceAll(' ', '')}</span>
            <span>
              Explore <ArrowUpRight size={12} />
            </span>
          </div>
          <div className="mock-content">
            <span className="mock-label">{project.label.split(' / ')[0]}</span>
            <strong>{project.title}</strong>
            {project.style === 'orbit' ? (
              <div className="mock-dashboard">
                <div className="chart-label">
                  YOUR OVERVIEW <span>↗</span>
                </div>
                <div className="chart">
                  {[30, 48, 39, 62, 53, 74, 67, 90, 78, 100].map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="dashboard-bottom">
                  <span>Understand the signal.</span>
                  <span>01 — 10</span>
                </div>
              </div>
            ) : (
              <div className="mock-sculpture">
                <i />
                <i />
                <i />
                <i />
              </div>
            )}
            <div className="mock-bottom">
              <span>DESIGNED WITH INTENTION</span>
              <ArrowDown size={17} />
            </div>
          </div>
        </div>
        <span className="sample-badge">Independent concept</span>
      </div>
      <div className="project-meta">
        <div>
          <p className="mono">{project.label}</p>
          <h3>{project.name}</h3>
        </div>
        <Link
          className="project-arrow"
          to={expanded ? '/contact' : '/work'}
          aria-label={
            expanded
              ? `Discuss a project inspired by ${project.name}`
              : `Explore ${project.name} and more concepts`
          }
        >
          <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
      </div>
      {expanded && (
        <div className="project-details">
          <p>{project.description}</p>
          <p>{project.detail}</p>
        </div>
      )}
    </article>
  )
}
