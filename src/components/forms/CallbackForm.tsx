'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  PhoneCall,
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Tag,
  MessageSquare,
  Send,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

export const CallbackForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Web Development',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#E30613', '#F4C20D', '#111111'],
      });
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Web Development',
        message: '',
      });
    } catch {
      setErrorMsg('Something went wrong. Please call us directly at 0335 9476448.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="contact-form"
      id="callbackForm"
      onSubmit={handleSubmit}
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '2px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-lg)',
        padding: '30px 26px',
        width: '100%',
        maxWidth: '460px',
      }}
    >
      <h3
        style={{
          color: 'var(--color-deep-black)',
          fontSize: '1.35rem',
          fontWeight: 800,
          marginBottom: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <PhoneCall size={20} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
        <span>Get Free Consultation</span>
      </h3>
      <p
        className="form-info"
        style={{
          color: 'var(--color-text-muted)',
          fontSize: '0.88rem',
          marginBottom: '18px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <Clock size={15} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
        <span>Guaranteed response within 24 hours</span>
      </p>

      {submitted && (
        <div
          role="status"
          style={{
            padding: '12px 14px',
            marginBottom: '16px',
            backgroundColor: '#ecfdf5',
            border: '1px solid #10b981',
            borderRadius: '8px',
            color: '#065f46',
            fontSize: '0.88rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <CheckCircle2 size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>Thank you for reaching out to ZYPHORA SATTAR! Our technical team will connect with you within 24 hours.</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          style={{
            padding: '10px 14px',
            marginBottom: '16px',
            backgroundColor: '#fef2f2',
            border: '1px solid var(--color-brand-red)',
            borderRadius: '8px',
            color: 'var(--color-brand-red)',
            fontSize: '0.85rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <AlertTriangle size={16} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
        <div className="input-icon">
          <User size={16} strokeWidth={1.9} aria-hidden="true" />
          <input
            type="text"
            name="name"
            aria-label="Full Name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-icon">
          <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
          <input
            type="tel"
            name="phone"
            aria-label="Phone Number"
            placeholder="Phone Number *"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="input-icon" style={{ marginBottom: '12px' }}>
        <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
        <input
          type="email"
          name="email"
          aria-label="Email Address"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="input-icon" style={{ marginBottom: '12px' }}>
        <Tag size={16} strokeWidth={1.9} aria-hidden="true" />
        <select name="service" aria-label="Service" value={formData.service} onChange={handleChange} required>
          <option value="Web Development">Web Development &amp; Architecture</option>
          <option value="Mobile App Development">Mobile App Development (iOS &amp; Android)</option>
          <option value="SEO Services">Technical SEO &amp; Digital Marketing</option>
          <option value="UI/UX Design">UI/UX Design &amp; Brand Systems</option>
          <option value="Automation & AI">Automation &amp; AI Engineering</option>
          <option value="Cloud & DevOps">Cloud Infrastructure &amp; DevOps</option>
        </select>
      </div>

      <div className="input-icon textarea-icon" style={{ marginBottom: '16px' }}>
        <MessageSquare size={16} strokeWidth={1.9} aria-hidden="true" />
        <textarea
          name="message"
          aria-label="Project requirements"
          placeholder="Tell us about your project requirements or goals..."
          rows={3}
          value={formData.message}
          onChange={handleChange}
          style={{ resize: 'vertical' }}
        />
      </div>

      <button type="submit" className="btn-submit" disabled={loading} style={{ width: '100%' }}>
        {loading ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <Send size={17} strokeWidth={2} aria-hidden="true" />
            <span>Get Free Consultation</span>
          </>
        )}
      </button>

      <div
        className="privacy-note"
        style={{
          marginTop: '12px',
          fontSize: '0.78rem',
          color: 'var(--color-text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
        }}
      >
        <ShieldCheck size={14} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
        <span>100% Confidential &amp; NDA Protected</span>
      </div>
    </form>
  );
};

export default CallbackForm;
