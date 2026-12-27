"use client ";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { properties } from "@/lib/properties";
import { random } from "nano-crypto";

export const projects = [
  {
        slug: 'vintage-villa',
    id: random(10).alphanumeric(),
    name: "Vintage Villa",
    type: "Private residence",
    location: "Jumeirah, Dubai",
    image: "photo-1600585154340-be6161a56a0c",
    tag: "Ready to move",
  },
  {
        slug: 'tonga-villa',

    id: random(10).alphanumeric(),
    name: "Tonga Villa",
    type: "Modern villa",
    location: "Al Barari, Dubai",
    image: "photo-1600607687920-4e2a09cf159d",
    tag: "Coming soon",
  },
  {
        slug: 'penthouse-08',

    id: random(10).alphanumeric(),
    name: "Penthouse 08",
    type: "Skyline apartment",
    location: "Downtown Dubai",
    image: "photo-1600607687939-ce8a6c25118c",
    tag: "Now selling",
  },
  {
        slug: 'the-grove',

    id: random(10).alphanumeric(),
    name: "The Grove",
    type: "Garden residence",
    location: "Dubai Hills Estate",
    image: "photo-1600566753086-00f18fb6b3ea",
    tag: "Limited release",
  },
];

export function ProjectsSection() {
  return (
    <section className="projects-surface section-space" id="projects">
      <div className="site-container">
        <div className="section-topline">
          <div>
            <p className="eyebrow">Find your place</p>
            <h2 className="section-heading">Ongoing projects</h2>
            <p className="body-copy section-intro">
              Places with a little more thought in every detail.
            </p>
          </div>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <a
                className="project-image-link"
                href={`Project/${project.slug}`}
                aria-label={`Ask about ${project.name}`}
              >
                <img
                  src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=900&q=85`}
                  alt={`${project.type} in ${project.location}`}
                  loading="lazy"
                />
                <span className="project-tag">{project.tag}</span>
                <span className="project-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <div className="project-details">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>
                <span className="project-location">
                  <MapPin size={13} />
                  {project.location}
                </span>
              </div>
            </article>
          ))}
        </div>
        <a className="text-link projects-link" href="#contact">
          View all projects <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
