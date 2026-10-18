import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import SEO from '../components/ui/SEO'
export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found"
        description="This page could not be found. Explore Dimarketo’s services or return to the homepage."
        noIndex
      />
      <section className="not-found">
        <Container>
          <p className="eyebrow">
            <span />A SMALL DETOUR
          </p>
          <span className="error-number" aria-hidden="true">
            404
          </span>
          <h1>
            This page took
            <br />a different direction.
          </h1>
          <p>Let’s get you back to something worth exploring.</p>
          <Button to="/">Back to home</Button>
        </Container>
      </section>
    </>
  )
}
