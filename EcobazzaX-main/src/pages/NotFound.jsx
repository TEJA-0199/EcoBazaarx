import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'

export function NotFound() {
  return (
    <Container>
      <div className="mx-auto w-full max-w-2xl rounded-xl bg-eco-bg p-8 shadow-softSm">
        <div className="text-xs font-semibold tracking-wide text-eco-primary/70">404</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-eco-primary">
          This page doesn’t exist.
        </h1>
        <p className="mt-3 text-sm text-eco-primary/75">
          Let’s get you back to sustainable shopping.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button as={Link} to="/" className="lift">
            Go home
          </Button>
          <Button as={Link} to="/shop" variant="subtle">
            Browse shop
          </Button>
        </div>
      </div>
    </Container>
  )
}

