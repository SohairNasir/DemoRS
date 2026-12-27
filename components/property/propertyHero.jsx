import { ArrowLeft, MapPin } from 'lucide-react'

export function PropertyHero({ property }) {
  return (
    <section className="property-hero" aria-labelledby="property-title">
      <div className="site-container property-hero-inner">
        <a className="back-link" href="/#projects"><ArrowLeft size={15} />All projects</a>
        <div className="property-hero-row">
          <div className="property-hero-copy">
            <p className="eyebrow">{property.type} · Ref {property.reference}</p>
            <h1 className="section-heading property-title" id="property-title">{property.name}</h1>
            <p className="property-hero-location"><MapPin size={15} />{property.location}</p>
          </div>
          <div className="property-price-card">
            <span className="property-status">{property.tag}</span>
            <span className="property-price-label">{property.priceNote}</span>
            <strong>{property.price}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}