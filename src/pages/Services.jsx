import Seo from '../components/Seo'
import { PageHero } from '../components/ui'
import { ServicesOverview, WhyChooseUs, CTASection } from '../components/sections'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Website development, WordPress, React.js, e-commerce, mobile apps, UI/UX, SEO, social media, digital marketing, custom software and AI solutions from Webxplore Technologies." />
      <PageHero
        eyebrow="Our services"
        title="End-to-end digital services for ambitious businesses"
        text="Design, development and marketing delivered by one accountable team, so your project moves faster and works better."
        crumbs={[{ label: 'Services' }]}
      />
      <ServicesOverview limit={services.length} showAll={false} />
      <WhyChooseUs />
      <CTASection />
    </>
  )
}
