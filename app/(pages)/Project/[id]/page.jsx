import { notFound } from 'next/navigation'
import  SiteFooter  from '@/components/layout/siteFooter.jsx'
import  SiteHeader  from '@/components/layout/siteHeader.jsx'
import { PropertyDetails } from '@/components/property/propertyDetails.jsx'
import { PropertyGallery } from '@/components/property/propertyGallery.jsx'
import { PropertyHero } from '@/components/property/propertyHero.jsx'
import { PropertyLocation } from '@/components/property/propertyLocation.jsx'
import { PropertyOverview } from '@/components/property/propertyOverView.jsx'
import { RelatedProperties } from '@/components/property/relatedProperties.jsx'
import { getPropertyBySlug, properties } from '@/lib/properties.jsx'
// import { ContactSection } from '@/components/sections/contact/contact'


export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }))
}

export async function generateMetadata({ params }) {
  const { id: slug } = await params
    
  const property = getPropertyBySlug(slug)


  if (!property) {
    return { title: 'Property not found — LUGAR' }
  }

  return {
    title: `${property.name} — ${property.type} in ${property.location} | LUGAR`,
    description: property.summary,
  }
}

export default async function PropertyPage({ params }) {
  const {id : slug} = await params
  const property = getPropertyBySlug(slug)

  console.log(property)
  if (!property) notFound()

  return (
    <main>
      <div className="hero-surface">
        <SiteHeader />
        <PropertyHero property={property} />
      </div>
      <PropertyGallery name={property.name} images={property.images} />
      <PropertyOverview property={property} />
      <PropertyDetails property={property} />
      <PropertyLocation property={property} />
      <RelatedProperties property={property} />
      {/* <ContactSection
        eyebrow={`Enquire about ${property.name}`}
        heading="Make it yours."
        intro="Share your details and our team will send the full brochure, floor plans and viewing times."
      /> */}
      <SiteFooter />
    </main>
  )
}