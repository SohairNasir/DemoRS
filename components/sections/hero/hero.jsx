import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { ActionButton } from '@/components/shared/action-button'

export function HeroSection() {
  return (
    <section className="hero-section hero-surface">
      <div className="site-container  hero-layout">
        <div className="hero-copy ">
          {/* <p className="eyebrow">Real estate, with a human touch</p> */}
          <h1 className="section-heading  hero-heading">A home is built with love and dreams.</h1>
          <p className="body-copy hero-description">Find a place that feels like yours. We bring thoughtful homes and the people who love them together across Dubai.</p>
          <div className="hero-actions">
            <ActionButton href="#projects">Explore our projects <ArrowRight data-icon="inline-end" /></ActionButton>
            <ActionButton href="#contact" variant="outline">Talk to our team</ActionButton>
          </div>
          {/* <a className="hero-scroll" href="#about"><span>Scroll to explore</span><ArrowDownRight size={16} /></a> */}
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src="/heroHomeImg.jpg" alt="Sculptural white modern residence against a pale blue sky" />
          {/* <div className="hero-image-caption"><span>01 / 04</span><span>Spaces for living well</span></div> */}
        </div>
      </div>
    </section>
  )
}
