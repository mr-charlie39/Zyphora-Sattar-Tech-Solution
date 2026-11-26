'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Send,
  User,
  Mail,
  Phone,
  Settings,
  DollarSign,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Development',
    budget: '$1,000 - $3,000',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please complete all required fields.');
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E30613', '#F4C20D', '#111111'],
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Web Development',
        budget: '$1,000 - $3,000',
        message: '',
      });
    } catch {
      setErrorMessage('Failed to send message. Please contact us via WhatsApp or Phone directly.');
    } finally {
      setLoading(false);
    }
  };

  const currentLength = formData.message.length;
  const isNearLimit = currentLength >= 480;

  return (
    <div
      className="contact-form-wrapper"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        padding: '32px',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <h3
        style={{
          fontSize: '1.55rem',
          fontWeight: 800,
          color: 'var(--color-deep-black)',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <Send size={22} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
        <span>Send Us a Message</span>
      </h3>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '0.95rem' }}>
        Fill out the form below and Pakistan&apos;s leading software team will get back to you within 24 hours.
      </p>

      {submitted && (
        <div
          className="success-message"
          role="status"
          style={{
            padding: '16px',
            marginBottom: '20px',
            backgroundColor: '#ecfdf5',
            border: '1px solid #10b981',
            borderRadius: '10px',
            color: '#065f46',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 600,
          }}
        >
          <CheckCircle2 size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>Thank you for contacting Pakistan&apos;s best software house! We will get back to you within 24 hours.</span>
        </div>
      )}

      {errorMessage && (
        <div
          className="error-message"
          role="alert"
          style={{
            padding: '14px',
            marginBottom: '20px',
            backgroundColor: '#fef2f2',
            border: '1px solid #ef4444',
            borderRadius: '10px',
            color: '#991b1b',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 600,
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form id="contactForm" onSubmit={handleSubmit}>
        <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div className="input-icon">
            <User size={17} strokeWidth={1.9} aria-hidden="true" />
            <input
              type="text"
              name="name"
              aria-label="Your Full Name"
              placeholder="Your Full Name *"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon">
            <Mail size={17} strokeWidth={1.9} aria-hidden="true" />
            <input
              type="email"
              name="email"
              aria-label="Your Email Address"
              placeholder="Your Email Address *"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '14px' }}>
          <div className="input-icon">
            <Phone size={17} strokeWidth={1.9} aria-hidden="true" />
            <input
              type="tel"
              name="phone"
              aria-label="Your Phone Number"
              placeholder="Your Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-icon">
            <Settings size={17} strokeWidth={1.9} aria-hidden="true" />
            <select name="service" aria-label="Select Service" value={formData.service} onChange={handleChange}>
              <option value="Web Development">Web Design &amp; Development</option>
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="SEO Services">SEO &amp; Growth Marketing</option>
              <option value="UI/UX Design">UI/UX Design &amp; Prototyping</option>
              <option value="Automation & AI">Automation &amp; AI Integration</option>
              <option value="Cloud & DevOps">Cloud &amp; DevOps Engineering</option>
            </select>
          </div>
        </div>

        <div className="input-icon" style={{ marginTop: '14px' }}>
          <DollarSign size={17} strokeWidth={1.9} aria-hidden="true" />
          <select name="budget" aria-label="Estimated Budget" value={formData.budget} onChange={handleChange}>
            <option value="Less than $1,000">Less than $1,000</option>
            <option value="$1,000 - $3,000">$1,000 - $3,000</option>
            <option value="$3,000 - $5,000">$3,000 - $5,000</option>
            <option value="$5,000+">$5,000+</option>
          </select>
        </div>

        <div className="input-icon textarea-icon" style={{ marginTop: '14px' }}>
          <MessageSquare size={17} strokeWidth={1.9} aria-hidden="true" />
          <textarea
            name="message"
            id="message"
            aria-label="Project Requirements"
            rows={5}
            maxLength={500}
            placeholder="Tell us about your project requirements, goals, and timeline... *"
            value={formData.message}
            onChange={handleChange}
            required
            style={{ resize: 'vertical' }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.84rem',
            color: isNearLimit ? 'var(--color-brand-red)' : 'var(--color-text-muted)',
            marginTop: '8px',
            marginBottom: '20px',
          }}
        >
          <span>Max 500 characters</span>
          <span>
            <strong id="charCount">{currentLength}</strong> / 500
          </span>
        </div>

        <button
          type="submit"
          className="btn-primary submit-btn"
          disabled={loading}
          style={{ width: '100%', padding: '14px 20px', fontSize: '1rem' }}
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              <span>Processing Request...</span>
            </>
          ) : (
            <>
              <Send size={18} strokeWidth={2} aria-hidden="true" />
              <span>Send Inquiry Now</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
