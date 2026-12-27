import { Quote } from 'lucide-react'

export function TestimonialsSection() {
  return (
    <section className="section-space testimonial-section" aria-labelledby="testimonial-title">
      <div className="site-container testimonial-layout">
        <div className="testimonial-photo">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjsnDAfVIb3xDOpNL-LTtDNdwhXHH-MQ4upvCQvvdWzQ&s=10" alt="Portrait of a Lugar client" loading="lazy" />
          <span>Brooklyn Simmons · Artist</span>
        </div>
        <div className="testimonial-copy">
          <p className="eyebrow">The best part of what we do</p>
          <h2 className="section-heading" id="testimonial-title">A few smiles and kind words.</h2>
          <Quote className="quote-mark" size={31} aria-hidden="true" />
          <blockquote>“Dream house isn’t a dream anymore. Lugar made every step feel easy, personal, and full of possibility.”</blockquote>
          <p className="body-copy testimonial-author">Brooklyn Simmons <span>Homeowner · Dubai</span></p>
          <p className="testimonial-indicator">01 <span></span> 03</p>
        </div>
      </div>
    </section>
  )
}
