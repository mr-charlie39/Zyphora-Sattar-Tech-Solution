import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Privacy Policy - ZYPHORA SATTAR Tech Solutions',
  description: 'Privacy Policy and data protection commitments of Zyphora Sattar Tech Solutions.',
};

export default function PrivacyPolicyPage() {
  return (
    <div style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream, #FFF0D8)', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--dark)', marginBottom: '16px' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-light)', marginBottom: '30px', fontSize: '0.95rem' }}>
          Last Updated: November 2026
        </p>

        <div style={{ color: 'var(--dark-light)', lineHeight: 1.8, fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>1. Introduction</h2>
            <p>
              ZYPHORA SATTAR Tech Solutions (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;)
              respects your privacy and is committed to protecting the personal information you share with us through our
              website (<strong>www.zyphorasattar.com</strong>) and our IT consulting services.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>2. Information We Collect</h2>
            <p>
              When you submit an inquiry, request a quote, apply for a job, or contact us via WhatsApp, we collect:
            </p>
            <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
              <li>Full Name and Contact Phone Number</li>
              <li>Email Address and Company Information</li>
              <li>Project requirements, specifications, and budget estimates</li>
              <li>Resumes, portfolios, and job application attachments</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>3. How We Use Your Data</h2>
            <p>
              We utilize collected information strictly to:
            </p>
            <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
              <li>Deliver project consultations, software estimates, and milestone reports</li>
              <li>Respond to direct customer service requests and WhatsApp inquiries</li>
              <li>Evaluate job candidate credentials for open engineering roles</li>
              <li>Maintain platform security and comply with legal requirements</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>4. Non-Disclosure &amp; Confidentiality</h2>
            <p>
              We never sell, rent, or trade your personal or project data with third parties. All client source code,
              intellectual property, and technical specifications are protected under strict Non-Disclosure Agreements
              (NDA) by default.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>5. Contact Us</h2>
            <p>
              If you have any questions regarding this Privacy Policy or wish to request data deletion, contact us at:
            </p>
            <p style={{ marginTop: '8px' }}>
              <strong>Email:</strong> {companyInfo.email}
              <br />
              <strong>Phone:</strong> {companyInfo.phoneDisplay}
              <br />
              <strong>Address:</strong> {companyInfo.address}, {companyInfo.city}, {companyInfo.country}
            </p>
          </section>
        </div>

        <div style={{ marginTop: '40px', borderTop: '1px solid var(--color-border)', paddingTop: '20px' }}>
          <Link href="/" className="btn-primary">
            <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
