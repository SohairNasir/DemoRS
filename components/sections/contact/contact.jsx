'use client'

import { useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { ActionButton } from '@/components/shared/action-button'

export function ContactSection() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Thanks for reaching out. This preview form is not connected to an inbox yet.')
    event.currentTarget.reset()
  }

  return (
    <section className="contact-surface section-space" id="contact">
      <div className="site-container contact-layout">
        <div className="contact-photo">
          <img src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1100&q=85" alt="Modern home framed by a quiet garden" loading="lazy" />
          <div className="contact-photo-label"><span>Come home to</span><strong>something special.</strong></div>
        </div>
        <div className="contact-copy">
          <p className="eyebrow">We’re here to help</p>
          <h2 className="section-heading">Let’s find your place.</h2>
          <p className="body-copy">Tell us what home means to you. Our team will help you take the next step.</p>
          <div className="contact-details">
            <span><MapPin size={16} />Dubai, UAE</span>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>First name<input name="firstName" autoComplete="given-name" placeholder="Your first name" required /></label>
              <label>Last name<input name="lastName" autoComplete="family-name" placeholder="Your last name" required /></label>
            </div>
            <div className="form-row">
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+971" /></label>
            </div>
            <label>Your message<textarea name="message" rows="3" placeholder="Tell us a little about what you’re looking for" required /></label>
            <div className="form-submit-row">
              <ActionButton type="submit">Send an enquiry <ArrowUpRight data-icon="inline-end" /></ActionButton>
              <span>We’ll be in touch soon.</span>
            </div>
            {message && <p className="form-feedback" role="status">{message}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
