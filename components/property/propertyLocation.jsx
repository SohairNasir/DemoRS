import { ExternalLink, MapPin } from 'lucide-react'

export function PropertyLocation({ property }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`

  return (
    <section className="property-location" aria-labelledby="location-heading">
      <div className="site-container property-location-grid">
        <div>
          <p className="eyebrow">The location</p>
          <h2 className="section-heading property-subheading" id="location-heading">Well placed. Quietly connected.</h2>
          <p className="location-address"><MapPin size={17} /><span>{property.address}</span></p>
          <a className="text-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps <ExternalLink size={15} />
          </a>
        </div>
        <div>
          <h3 className="property-list-heading">Nearby</h3>
          <ul className="nearby-list">
            {property.nearby.map((place) => (
              <li key={place.name}><span>{place.name}</span><strong>{place.detail}</strong></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}