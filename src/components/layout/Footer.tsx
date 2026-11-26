'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Handshake,
  MessageSquare,
  ChevronRight,
  Check,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { companyInfo } from '@/data/siteData';
import CompanyLogo from '@/components/ui/CompanyLogo';
import {
  InstagramIcon,
  FacebookIcon,
  WhatsAppIcon,
  LinkedInIcon,
  TikTokIcon,
} from '@/components/ui/BrandIcons';

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const isContactPage = pathname === '/contact';

  return (
    <div className="footer-wrapper" style={{ width: '100%', position: 'relative' }}>
      {/* TOP CALL-TO-ACTION BANNER */}
      {!isContactPage && (
        <section
          className="footer-cta-banner"
          style={{
            backgroundColor: 'var(--color-warm-cream)',
            borderTop: '1px solid var(--color-border)',
            borderBottom: '1px solid var(--color-border)',
            padding: '70px 20px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '120px',
              height: '4px',
              backgroundColor: 'var(--color-brand-yellow)',
              borderRadius: '0 0 4px 4px',
            }}
          />

          <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '30px',
                backgroundColor: 'rgba(244, 194, 13, 0.25)',
                border: '1px solid var(--color-brand-yellow)',
                color: 'var(--color-deep-black)',
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '18px',
              }}
            >
              <Handshake size={16} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              Partner With Pakistan&apos;s Best Software House
            </div>

            <h2
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
                color: 'var(--color-deep-black)',
                fontWeight: 800,
                lineHeight: 1.25,
                margin: '0 0 16px 0',
              }}
            >
              Ready to <span style={{ color: 'var(--color-brand-red)' }}>Transform</span> Your Business?
            </h2>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                margin: '0 auto 32px auto',
                maxWidth: '680px',
              }}
            >
              Let&apos;s discuss your next digital project and engineer a bespoke software solution that drives
              measurable growth for your enterprise.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '16px',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link href="/contact" className="btn-primary" style={{ padding: '14px 30px', fontSize: '1rem' }}>
                <MessageSquare size={18} strokeWidth={2} aria-hidden="true" />
                <span>Request a Free Consultation</span>
              </Link>

              <a
                href={companyInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '14px 28px', fontSize: '1rem' }}
              >
                <WhatsAppIcon size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* MAIN FOOTER (Deep Black #111111 with 4 Clean Columns) */}
      <footer
        className="main-site-footer"
        id="footer"
        style={{
          backgroundColor: '#111111',
          color: '#E5DED5',
          width: '100%',
          padding: '76px 0 30px',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '3px solid #E30613',
          boxSizing: 'border-box',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-40px',
            right: '-40px',
            width: '320px',
            height: '320px',
            pointerEvents: 'none',
            opacity: 0.12,
            background: 'radial-gradient(circle, #E30613 0%, #F4C20D 60%, transparent 80%)',
            filter: 'blur(45px)',
            zIndex: 1,
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            className="footer-columns-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '42px',
              alignItems: 'flex-start',
            }}
          >
            {/* COLUMN 1 — COMPANY BRANDING */}
            <div className="footer-col footer-col-brand">
              <div style={{ marginBottom: '20px' }}>
                <Link href="/" aria-label="Zyphora Sattar Tech Solutions Homepage" style={{ textDecoration: 'none' }}>
                  <CompanyLogo
                    variant="dark"
                    width={240}
                    height={66}
                    priority
                    alt="Zyphora Sattar Tech Solutions - Official Dark Logo"
                  />
                </Link>
              </div>

              <p style={{ color: '#E5DED5', fontSize: '0.94rem', lineHeight: 1.75, margin: '0 0 24px 0' }}>
                Pakistan&apos;s premier software house delivering enterprise-grade web development, cross-platform mobile
                apps, technical SEO growth, and custom AI workflow automation for global clients.
              </p>

              <div>
                <span
                  style={{
                    color: '#FFF0D8',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    display: 'block',
                    marginBottom: '12px',
                  }}
                >
                  Follow Our Journey
                </span>
                <div className="footer-social-links" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {[
                    { href: companyInfo.socials.instagram, icon: <InstagramIcon size={16} />, label: 'Instagram' },
                    { href: companyInfo.socials.facebook, icon: <FacebookIcon size={16} />, label: 'Facebook' },
                    { href: companyInfo.socials.whatsapp, icon: <WhatsAppIcon size={16} />, label: 'WhatsApp' },
                    { href: companyInfo.socials.linkedin, icon: <LinkedInIcon size={16} />, label: 'LinkedIn' },
                    { href: companyInfo.socials.tiktok, icon: <TikTokIcon size={16} />, label: 'TikTok' },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="footer-social-btn"
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#1E1E1E',
                        border: '1px solid #38312D',
                        color: '#FFF0D8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                      }}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMN 2 — QUICK LINKS */}
            <div className="footer-col footer-col-links">
              <h3 style={{ color: '#FFF0D8', fontSize: '1.2rem', fontWeight: 700, margin: '0 0 10px 0' }}>
                Quick Links
              </h3>
              <div style={{ width: '36px', height: '3px', backgroundColor: '#F4C20D', borderRadius: '2px', marginBottom: '22px' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About Us' },
                  { href: '/portfolio', label: 'Our Work' },
                  { href: '/services', label: 'Our Services' },
                  { href: '/blog', label: 'Tech Blog' },
                  { href: '/careers', label: 'Careers' },
                  { href: '/gallery', label: 'Company Gallery' },
                  { href: '/contact', label: 'Contact Us' },
                ].map((item) => (
                  <li key={item.href} style={{ marginBottom: '11px' }}>
                    <Link
                      href={item.href}
                      className="footer-nav-link"
                      style={{
                        color: '#E5DED5',
                        textDecoration: 'none',
                        fontSize: '0.94rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <ChevronRight size={14} strokeWidth={2.5} style={{ color: '#E30613' }} aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3 — OUR SERVICES */}
            <div className="footer-col footer-col-services">
              <h3 style={{ color: '#FFF0D8', fontSize: '1.2rem', fontWeight: 700, margin: '0 0 10px 0' }}>
                Our Services
              </h3>
              <div style={{ width: '36px', height: '3px', backgroundColor: '#F4C20D', borderRadius: '2px', marginBottom: '22px' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  'Web Design & Development',
                  'Mobile App Development',
                  'Custom Software Engineering',
                  'E-Commerce Architecture',
                  'Technical SEO & Growth',
                  'Automation & AI Integration',
                  'Cloud Infrastructure & DevOps',
                  'UI/UX Design Systems',
                ].map((label, idx) => (
                  <li key={idx} style={{ marginBottom: '11px' }}>
                    <Link
                      href="/services"
                      className="footer-nav-link"
                      style={{
                        color: '#E5DED5',
                        textDecoration: 'none',
                        fontSize: '0.94rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <Check size={14} strokeWidth={2.5} style={{ color: '#E30613' }} aria-hidden="true" />
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 4 — CONTACT INFORMATION */}
            <div className="footer-col footer-col-contact">
              <h3 style={{ color: '#FFF0D8', fontSize: '1.2rem', fontWeight: 700, margin: '0 0 10px 0' }}>
                Get in Touch
              </h3>
              <div style={{ width: '36px', height: '3px', backgroundColor: '#F4C20D', borderRadius: '2px', marginBottom: '22px' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(227, 6, 19, 0.15)',
                      border: '1px solid rgba(227, 6, 19, 0.3)',
                      color: '#E30613',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#B5ACA2', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Headquarters
                    </span>
                    <span style={{ color: '#E5DED5', fontSize: '0.94rem', fontWeight: 600 }}>
                      {companyInfo.address}, {companyInfo.city}, {companyInfo.country}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(227, 6, 19, 0.15)',
                      border: '1px solid rgba(227, 6, 19, 0.3)',
                      color: '#E30613',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={16} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#B5ACA2', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Direct Phone
                    </span>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      style={{ color: '#FFF0D8', fontSize: '1rem', fontWeight: 700, textDecoration: 'none' }}
                      className="footer-contact-link"
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(227, 6, 19, 0.15)',
                      border: '1px solid rgba(227, 6, 19, 0.3)',
                      color: '#E30613',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={16} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#B5ACA2', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Official Inquiries
                    </span>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      style={{ color: '#E5DED5', fontSize: '0.92rem', textDecoration: 'none', wordBreak: 'break-all' }}
                      className="footer-contact-link"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(244, 194, 13, 0.15)',
                      border: '1px solid rgba(244, 194, 13, 0.3)',
                      color: '#F4C20D',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={16} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#B5ACA2', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Office Hours
                    </span>
                    <span style={{ color: '#E5DED5', fontSize: '0.92rem', fontWeight: 600 }}>
                      {companyInfo.hours}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: '6px',
                    padding: '10px 14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid #38312D',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <ShieldCheck size={20} strokeWidth={1.9} style={{ color: '#F4C20D', flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ fontSize: '0.82rem', color: '#E5DED5', lineHeight: 1.4 }}>
                    <strong style={{ color: '#FFF0D8' }}>24/7 Rapid Consultation</strong>
                    <br />
                    Technical response within 24 hours
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM COPYRIGHT BAR */}
          <div
            className="footer-bottom-bar"
            style={{
              marginTop: '52px',
              paddingTop: '24px',
              borderTop: '1px solid #38312D',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              fontSize: '0.88rem',
              color: '#B5ACA2',
            }}
          >
            <div>
              &copy; {new Date().getFullYear()}{' '}
              <strong style={{ color: '#FFF0D8', fontWeight: 700 }}>Zyphora Sattar Tech Solutions</strong>. All Rights Reserved.
              <span style={{ marginLeft: '12px', color: '#F4C20D', fontWeight: 600 }}>
                Innovating Today. Empowering Tomorrow.
              </span>
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <Link href="/privacy-policy" style={{ color: '#E5DED5', textDecoration: 'none' }} className="footer-legal-link">
                Privacy Policy
              </Link>
              <span style={{ color: '#38312D' }}>|</span>
              <Link href="/terms" style={{ color: '#E5DED5', textDecoration: 'none' }} className="footer-legal-link">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
