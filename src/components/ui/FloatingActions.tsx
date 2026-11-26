'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { companyInfo } from '@/data/siteData';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="floating-buttons">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="float-btn"
          title="Back to Top"
          aria-label="Back to top"
          style={{
            background: 'var(--color-deep-black)',
            color: 'var(--color-brand-yellow)',
            border: '2px solid var(--color-brand-yellow)',
            cursor: 'pointer',
          }}
        >
          <ArrowUp size={20} strokeWidth={2.25} />
        </button>
      )}

      <a
        href={`tel:${companyInfo.phone}`}
        className="float-btn call-btn"
        title="Call Us"
        aria-label="Call Us"
      >
        <Phone size={20} strokeWidth={2} />
      </a>

      <a
        href={companyInfo.socials.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn whatsapp-btn"
        title="WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={22} />
      </a>
    </div>
  );
};

export default FloatingActions;
