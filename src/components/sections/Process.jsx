import { process } from '../../data/site'
import SectionHeading from '../ui/SectionHeading'
import AnimatedReveal from '../ui/AnimatedReveal'
export default function Process() {
  return (
    <>
      <SectionHeading
        label="THE WAY WE WORK"
        title={
          <>
            Good work doesn’t
            <br />
            happen by accident.
          </>
        }
        description="A clear process. Space for ideas. Care at every step."
      />
      <div className="process-grid">
        {process.map((step, index) => (
          <AnimatedReveal key={step.title} delay={index * 0.07}>
            <article className="process-step">
              <span className="step-number mono">
                0{index + 1}
                <i />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          </AnimatedReveal>
        ))}
      </div>
    </>
  )
}
