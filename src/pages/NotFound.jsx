import { Compass, Home } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, Container } from '../components/ui'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <Seo title="Page Not Found" description="The page you are looking for does not exist." />
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-royal-600/30 blur-3xl" aria-hidden="true" />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-gradient animate-floaty font-heading text-8xl font-extrabold sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">This page took a wrong turn</h1>
        <p className="mt-4 max-w-md text-lg text-white/70">The page you are looking for may have moved or no longer exists. Let us get you back on track.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/" variant="mint"><Home size={16} /> Back to Home</Button>
          <Button to="/services" variant="ghostDark"><Compass size={16} /> Explore Services</Button>
        </div>
      </Container>
    </section>
  )
}
