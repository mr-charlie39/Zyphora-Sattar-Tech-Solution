import React from 'react';
import Link from 'next/link';
import { Home, Settings } from 'lucide-react';
import CompanyLogo from '@/components/ui/CompanyLogo';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 20px',
        backgroundColor: 'var(--color-warm-cream, #FFF0D8)',
      }}
    >
      <div
        style={{
          maxWidth: '620px',
          backgroundColor: 'var(--color-surface, #F8E2C5)',
          padding: '48px 36px',
          borderRadius: 'var(--radius-card, 16px)',
          border: '1px solid var(--color-border, #E8CFB0)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{ marginBottom: '24px' }}>
          <CompanyLogo variant="light" width={220} height={56} />
        </div>
        <h1 style={{ fontSize: '5rem', color: 'var(--color-brand-red, #E30613)', margin: 0, fontWeight: 900, lineHeight: 1 }}>
          404
        </h1>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--color-deep-black, #111111)', margin: '14px 0' }}>
          Page Not Found
        </h2>
        <p style={{ color: 'var(--color-text-muted, #55483B)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '28px' }}>
          The page you requested could not be located or has moved. Partner with Pakistan&apos;s leading technology firm or return to the main portal.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn-primary">
            <Home size={17} strokeWidth={2} aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
          <Link href="/services" className="btn-outline">
            <Settings size={17} strokeWidth={2} aria-hidden="true" />
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
