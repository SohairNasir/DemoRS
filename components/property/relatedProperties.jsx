import { ProjectCard } from '@/components/shared/projectCard'
import { properties } from '@/lib/properties'
import { getOtherProperties } from '../../lib/properties'

export function RelatedProperties({ property }) {
  const others = getOtherProperties(property.slug)

  return (
    <section className="projects-surface related-surface section-space" aria-labelledby="related-heading">
      <div className="site-container">
        <div className="section-topline">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 className="section-heading" id="related-heading">More homes from Lugar</h2>
          </div>
        </div>
        <div className="related-grid">
          {others.map((item) => <ProjectCard key={item.slug} property={item} />)}
        </div>
      </div>
    </section>
  )
}