import { ArrowUpRight } from 'lucide-react'

const companyFacts = [
  { value: '34+', label: 'Prestigious projects' },
  { value: '20y', label: 'Years of experience' },
  { value: '12', label: 'Global partners' },
]

export function AboutSection() {
  return (
    <section className="section-space" id="about">
      <div className="site-container about-layout">
        <div className="about-image-frame">
          <img src="/aboutHome.jpg" alt="Light-filled contemporary home with a calm, open interior" loading="lazy" />
          {/* <span className="image-label">A different kind of home</span> */}
        </div>
        <div className="about-copy">
          <p className="eyebrow">A little about us</p>
          <h2 className="section-heading">Award-winning real estate, rooted in Dubai.</h2>
          <p className="body-copy">We believe finding a home should feel as considered as living in one. Our team brings local knowledge, a thoughtful eye, and a personal approach to every move.</p>
          {/* <a className="text-link" href="#contact">Get to know Lugar <ArrowUpRight size={16} /></a> */}
          <div className="fact-row">
            {companyFacts.map((fact) => <div className="fact" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}
