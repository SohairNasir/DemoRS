import { Bath, BedDouble, Car, Check, Layers, Ruler } from 'lucide-react'
import { ActionButton } from '@/components/shared/action-button'

export function PropertyOverview({ property }) {
  const handover = property.specs.find((spec) => spec.label === 'Handover')?.value
  const facts = [
    { icon: BedDouble, label: 'Bedrooms', value: property.bedrooms },
    { icon: Bath, label: 'Bathrooms', value: property.bathrooms },
    { icon: Ruler, label: 'Built-up area', value: property.area },
    { icon: Layers, label: property.plotLabel, value: property.plot },
    { icon: Car, label: 'Parking', value: `${property.parking} cars` },
  ]

  return (
    <section className="property-overview" aria-labelledby="overview-heading">
      <div className="site-container">
        <dl className="property-facts">
          {facts.map((fact) => (
            <div className="property-fact" key={fact.label}>
              <dt className="property-fact-top"><fact.icon size={15} />{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="property-overview-grid">
          <div className="property-about">
            <p className="eyebrow">About this home</p>
            <h2 className="section-heading property-subheading" id="overview-heading">A closer look.</h2>
            <p className="property-lead">{property.summary}</p>
            {property.description.map((paragraph) => (
              <p className="body-copy" key={paragraph}>{paragraph}</p>
            ))}
            <h3 className="property-list-heading">What makes it special</h3>
            <ul className="property-perks">
              {property.perks.map((perk) => (
                <li key={perk}><Check size={15} />{perk}</li>
              ))}
            </ul>
          </div>

          <aside className="enquiry-card" aria-label={`${property.name} summary and enquiry`}>
            <span className="property-status">{property.tag}</span>
            <span className="property-price-label">{property.priceNote}</span>
            <p className="enquiry-price">{property.price}</p>
            <ul className="enquiry-card-list">
              <li><span>Reference</span><strong>{property.reference}</strong></li>
              <li><span>Handover</span><strong>{handover}</strong></li>
            </ul>
            <div className="enquiry-actions">
              <ActionButton href="#contact">Enquire about this home</ActionButton>
              <ActionButton href="/#projects" variant="outline">Back to all projects</ActionButton>
            </div>
            <p className="enquiry-note">Our team replies within one working day with the full brochure, floor plans and available viewing times.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}