import { AboutSection } from '@/components/sections/about/about.jsx'
import { ContactSection } from '@/components/sections/contact/contact.jsx'
import { HeroSection } from '@/components/sections/hero/hero.jsx'
import { ProjectsSection } from '@/components/sections/projects/projects.jsx'
import { TestimonialsSection } from '@/components/sections/testimonials/testimonials.jsx'
import SiteHeader from '@/components/layout/siteHeader.jsx'

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection />
      {/* <SiteFooter /> */}
    </main>
  )
}
 
