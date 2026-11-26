'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Briefcase,
  Link as LinkIcon,
  FileText,
  MessageSquare,
  Send,
  Loader2,
} from 'lucide-react';

interface JobApplicationFormProps {
  positionTitle: string;
  onClose: () => void;
}

export const JobApplicationForm: React.FC<JobApplicationFormProps> = ({ positionTitle, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '1-3 years',
    portfolioUrl: '',
    notes: '',
  });

  const [fileName, setFileName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName || !formData.email || !formData.phone) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));
      setIsSuccess(true);
      confetti({
        particleCount: 90,
        spread: 60,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch {
      setErrorMsg('Submission failed. Please email your CV directly to abdulsattar1717asm@gmail.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.85)',
        backdropFilter: 'blur(5px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '580px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '32px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(17, 17, 17, 0.08)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-deep-black)',
            cursor: 'pointer',
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-brand-red)', marginBottom: '6px' }}>
          Apply for Position
        </h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px', fontSize: '0.95rem' }}>
          Role: <strong style={{ color: 'var(--color-deep-black)' }}>{positionTitle}</strong>
        </p>

        {isSuccess ? (
          <div
            style={{
              padding: '24px',
              backgroundColor: '#ecfdf5',
              border: '1px solid #10b981',
              borderRadius: '12px',
              textAlign: 'center',
              color: '#065f46',
            }}
          >
            <CheckCircle2 size={40} style={{ color: '#10b981', margin: '0 auto 12px' }} aria-hidden="true" />
            <h4 style={{ margin: '0 0 8px 0', fontSize: '1.2rem' }}>Application Submitted!</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.5 }}>
              Thank you for applying to Zyphora Sattar Tech Solutions. Our HR talent acquisition team will review your
              profile and contact you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {errorMsg && (
              <div
                style={{
                  padding: '10px 14px',
                  marginBottom: '16px',
                  backgroundColor: '#fef2f2',
                  border: '1px solid #ef4444',
                  borderRadius: '8px',
                  color: '#991b1b',
                  fontSize: '0.85rem',
                }}
              >
                {errorMsg}
              </div>
            )}

            <div className="input-icon" style={{ marginBottom: '14px' }}>
              <User size={17} strokeWidth={1.9} aria-hidden="true" />
              <input
                type="text"
                name="fullName"
                aria-label="Full Name"
                placeholder="Full Name *"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-icon" style={{ marginBottom: '14px' }}>
              <Mail size={17} strokeWidth={1.9} aria-hidden="true" />
              <input
                type="email"
                name="email"
                aria-label="Email Address"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-icon" style={{ marginBottom: '14px' }}>
              <Phone size={17} strokeWidth={1.9} aria-hidden="true" />
              <input
                type="tel"
                name="phone"
                aria-label="Contact Phone Number"
                placeholder="Contact Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-icon" style={{ marginBottom: '14px' }}>
              <Briefcase size={17} strokeWidth={1.9} aria-hidden="true" />
              <select name="experience" aria-label="Years of experience" value={formData.experience} onChange={handleChange}>
                <option value="Fresh Graduate / < 1 year">Fresh Graduate / Less than 1 year</option>
                <option value="1-3 years">1 - 3 Years</option>
                <option value="3-5 years">3 - 5 Years</option>
                <option value="5+ years">5+ Years (Senior)</option>
              </select>
            </div>

            <div className="input-icon" style={{ marginBottom: '14px' }}>
              <LinkIcon size={17} strokeWidth={1.9} aria-hidden="true" />
              <input
                type="url"
                name="portfolioUrl"
                aria-label="LinkedIn or GitHub URL"
                placeholder="LinkedIn or GitHub Profile / Portfolio URL"
                value={formData.portfolioUrl}
                onChange={handleChange}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--color-deep-black)',
                  marginBottom: '6px',
                }}
              >
                Upload Resume / CV (PDF, DOCX)
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px dashed var(--color-border)',
                  borderRadius: '8px',
                  backgroundColor: '#FFFFFF',
                  fontSize: '0.85rem',
                }}
              />
              {fileName && (
                <div style={{ marginTop: '6px', fontSize: '0.82rem', color: 'var(--color-brand-red)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileText size={14} aria-hidden="true" />
                  <span>Selected: {fileName}</span>
                </div>
              )}
            </div>

            <div className="input-icon textarea-icon" style={{ marginBottom: '20px' }}>
              <MessageSquare size={17} strokeWidth={1.9} aria-hidden="true" />
              <textarea
                name="notes"
                aria-label="Cover Note"
                rows={3}
                placeholder="Briefly describe your relevant experience or why you want to join Zyphora Sattar..."
                value={formData.notes}
                onChange={handleChange}
                style={{ resize: 'vertical' }}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ width: '100%' }}>
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                  <span>Submitting Application...</span>
                </>
              ) : (
                <>
                  <Send size={18} strokeWidth={2} aria-hidden="true" />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default JobApplicationForm;
