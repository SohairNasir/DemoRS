'use client'
import { useState } from 'react'
import { propertyImage } from '@/lib/properties'

export function PropertyGallery({ name, images }) {
  const [active, setActive] = useState(0)

  return (
    <section className="property-gallery" aria-label={`${name} photo gallery`}>
      <div className="site-container">
        <div className="gallery-main">
          <img src={propertyImage(images[active], 1600)} alt={`${name} — photo ${active + 1} of ${images.length}`} />
          <span className="gallery-counter" aria-live="polite">
            {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>
        <div className="gallery-thumbs">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              className="gallery-thumb"
              aria-label={`Show photo ${index + 1} of ${images.length}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <img src={propertyImage(image, 400)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}