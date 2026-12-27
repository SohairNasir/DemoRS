import { AboutSection } from '@/components/sections/about/about'
import { ContactSection } from '@/components/sections/contact/contact'
import { HeroSection } from '@/components/sections/hero/hero'
import { ProjectsSection } from '@/components/sections/projects/projects'
import { TestimonialsSection } from '@/components/sections/testimonials/testimonials'
import { ActionButton } from '@/components/shared/action-button'
import SiteHeader from '@/components/layout/siteHeader'
import SiterFooter from '@/components/layout/siteFooter'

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
 
