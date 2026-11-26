'use client';

import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookiesAccepted');
      if (!consent) {
        setIsVisible(true);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('cookiesAccepted', 'true');
    } catch {}
    setIsVisible(false);
  };

  const handleReject = () => {
    try {
      localStorage.setItem('cookiesAccepted', 'false');
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="cookie-consent"
      id="cookieConsent"
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        maxWidth: '400px',
        width: 'calc(100vw - 40px)',
        backgroundColor: 'var(--color-warm-cream)',
        padding: '20px',
        borderRadius: '14px',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 99999,
        border: '1px solid var(--color-border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
        <Cookie size={24} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <div>
          <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 700, color: 'var(--color-deep-black)' }}>
            Cookie Preferences
          </h4>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
            We use cookies to improve your browsing experience and analyze our website traffic to serve you better.
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={handleReject}
          style={{
            padding: '8px 16px',
            fontSize: '0.85rem',
            fontWeight: 600,
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            background: 'transparent',
            color: 'var(--color-deep-black)',
            cursor: 'pointer',
          }}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="btn-primary"
          style={{
            padding: '8px 18px',
            minHeight: '36px',
            fontSize: '0.85rem',
          }}
        >
          Accept All
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
