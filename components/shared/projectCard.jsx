import { ArrowUpRight, MapPin } from 'lucide-react'
import { propertyImage } from '@/lib/properties'

export function ProjectCard({ property }) {
  return (
    <article className="project-card">
      <a className="project-image-link" href={`/projects/${property.slug}`} aria-label={`View details for ${property.name}`}>
        <img src={propertyImage(property.images[0], 900)} alt={`${property.type} — ${property.name}, ${property.location}`} loading="lazy" />
        <span className="project-tag">{property.tag}</span>
        <span className="project-arrow"><ArrowUpRight size={18} /></span>
      </a>
      <div className="project-details">
        <div>
          <h3><a href={`/projects/${property.slug}`}>{property.name}</a></h3>
          <p>{property.type}</p>
        </div>
        <div className="project-meta">
          <span className="project-location"><MapPin size={13} />{property.location}</span>
          <span className="project-price">{property.price}</span>
        </div>
      </div>
    </article>
  )
}