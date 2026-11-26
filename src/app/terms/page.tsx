import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Terms of Service - ZYPHORA SATTAR Tech Solutions',
  description: 'Terms of service and software development engagement standards of Zyphora Sattar Tech Solutions.',
};

export default function TermsPage() {
  return (
    <div style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream, #FFF0D8)', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--dark)', marginBottom: '16px' }}>Terms of Service</h1>
        <p style={{ color: 'var(--text-light)', marginBottom: '30px', fontSize: '0.95rem' }}>
          Last Updated: November 2026
        </p>

        <div style={{ color: 'var(--dark-light)', lineHeight: 1.8, fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>1. Scope of Engagement</h2>
            <p>
              These Terms of Service govern the software development, mobile application engineering, UI/UX design,
              and digital marketing services provided by ZYPHORA SATTAR Tech Solutions. By engaging our services or using
              this website, you agree to comply with these terms.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>2. Project Proposals &amp; Deliverables</h2>
            <p>
              Every custom software project is governed by a mutually agreed Statement of Work (SOW), defining scope,
              deliverable milestones, sprint schedules, acceptance criteria, and fee structures. Any out-of-scope feature
              requests will be estimated separately.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>3. Intellectual Property Rights</h2>
            <p>
              Upon receipt of full payment for each deliverable milestone, complete intellectual property and source
              code ownership for custom software engineered on your behalf transfers exclusively to you, the client.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>4. Warranty &amp; Post-Launch Support</h2>
            <p>
              We provide a 30 to 90-day defect-free warranty period following production launch to ensure any functional
              bugs within the agreed SOW are rectified promptly at zero additional cost. Ongoing SLAs are available.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '10px' }}>5. Contact &amp; Legal Inquiries</h2>
            <p>
              For legal inquiries or service agreements:
              <br />
              <strong>Email:</strong> {companyInfo.email}
              <br />
              <strong>Phone:</strong> {companyInfo.phoneDisplay}
              <br />
              <strong>Headquarters:</strong> {companyInfo.address}, {companyInfo.city}, {companyInfo.country}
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
