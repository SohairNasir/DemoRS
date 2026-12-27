import { Check } from 'lucide-react'

export function PropertyDetails({ property }) {
  return (
    <section className="property-details" aria-labelledby="details-heading">
      <div className="site-container property-details-grid">
        <div>
          <p className="eyebrow">Specifications</p>
          <h2 className="section-heading property-subheading" id="details-heading">The details, in full.</h2>
          <div className="spec-panel">
            <dl className="spec-list">
              {property.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div>
          <p className="eyebrow">Amenities &amp; finishes</p>
          <h2 className="section-heading property-subheading">Everything you need.</h2>
          <ul className="amenity-list">
            {property.amenities.map((amenity) => (
              <li key={amenity}><Check size={15} />{amenity}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}