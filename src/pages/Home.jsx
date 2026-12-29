import Seo from '../components/Seo'
import {
  Hero, Intro, ServicesOverview, WhyChooseUs, FeaturedProjects, ProcessOverview,
  TechStack, Industries, Testimonials, FAQSection, CTASection,
} from '../components/sections'

export default function Home() {
  return (
    <>
      <Seo description="Webxplore Technologies is a Noida-based digital agency delivering website design, React development, mobile apps, SEO and digital marketing that grow your business." />
      <Hero />
      <Intro />
      <ServicesOverview limit={6} />
      <WhyChooseUs />
      <FeaturedProjects limit={3} />
      <ProcessOverview />
      <TechStack />
      <Industries />
      <Testimonials />
      <FAQSection />
      <CTASection />
    </>
  )
}
