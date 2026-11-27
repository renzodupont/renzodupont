import Header from '../components/Header'
import HeroSection from '../components/hero/HeroSection'
import CapabilitiesSection from '../components/sections/CapabilitiesSection'
import SelectedWorkSection from '../components/sections/SelectedWorkSection'
import ApproachSection from '../components/sections/ApproachSection'
import TestimonialSection from '../components/sections/TestimonialSection'
import ContactSection from '../components/sections/ContactSection'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { profile } from '../data/profile'

const description =
  'Technical leader and hands-on engineer. Delivery pipelines, agentic engineering with guardrails, and security reviews, for teams that need technical work shipped.'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-dark-900 text-text-primary">
      <PageMeta
        title={`${profile.name} — ${profile.title}`}
        description={description}
        canonicalUrl="https://renzodupont.com"
        ogImage="https://renzodupont.com/images/profile.jpg"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          description,
          url: 'https://renzodupont.com',
          image: 'https://renzodupont.com/images/profile.jpg',
          email: profile.email,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Lehi',
            addressRegion: 'UT',
            addressCountry: 'US',
          },
          knowsAbout: [
            'Technical Leadership',
            'CI/CD Pipelines',
            'GitHub Actions',
            'Agentic Engineering',
            'AI Agent Orchestration',
            'Security Review',
            'Data Migration',
            'Systems Integration',
            'Cloudflare Workers',
            'Salesforce Architecture',
          ],
          sameAs: [profile.linkedin, profile.github],
        }}
      />
      <Header />
      <main>
        <HeroSection />
        <CapabilitiesSection />
        <SelectedWorkSection />
        <ApproachSection />
        <TestimonialSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
