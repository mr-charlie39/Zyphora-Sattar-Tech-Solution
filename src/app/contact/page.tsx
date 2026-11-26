import React from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, Map, Share2 } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CompanyLogo from '@/components/ui/CompanyLogo';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';
import {
  WhatsAppIcon,
  LinkedInIcon,
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
} from '@/components/ui/BrandIcons';
import { companyInfo, faqData } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Contact Us - ZYPHORA SATTAR | Best Software House in Pakistan',
  description:
    'Get in touch with Zyphora Sattar Tech Solutions in Islamabad, Pakistan. Call 0335 9476448, email abdulsattar1717asm@gmail.com, or request a free quote.',
};

export default function ContactPage() {
  return (
    <>
      {/* Contact Hero */}
      <section className="contact-hero hero" style={{ minHeight: '48vh', display: 'flex', alignItems: 'center' }}>
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/contactHero.mp4" type="video/mp4" />
          <source src="/background 2.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '40px 24px' }}>
          <HeroMotion>
            <span
              style={{
                color: 'var(--color-brand-yellow)',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontSize: '0.9rem',
                display: 'inline-block',
                marginBottom: '12px',
              }}
            >
              Start the Conversation
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', color: '#ffffff', marginBottom: '18px', fontWeight: 800 }}>
              Contact <span style={{ color: 'var(--color-brand-yellow)' }}>ZYPHORA SATTAR</span>
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.12rem', lineHeight: 1.75 }}>
              Have a project in mind, an existing system to modernize, or a strategic partnership to propose? We are here to help.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="contact-info-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'flex-start',
            }}
          >
            {/* Left: Contact Info Cards */}
            <div>
              <div style={{ marginBottom: '16px' }}>
                <CompanyLogo variant="light" width={220} height={55} alt="ZYPHORA SATTAR Tech Solutions Headquarters" />
              </div>
              <span style={{ color: 'var(--color-brand-red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.88rem' }}>
                Direct Channels
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', fontWeight: 800, color: 'var(--color-deep-black)', margin: '10px 0 20px' }}>
                Get in Touch With Our Islamabad Headquarters
              </h2>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.75, fontSize: '1.02rem', marginBottom: '32px' }}>
                Whether you need a full enterprise development team or a rapid consultation on web architecture, our
                specialists respond within 24 hours.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  {
                    icon: <Phone size={20} strokeWidth={2} aria-hidden="true" />,
                    label: 'Call Us Directly',
                    value: companyInfo.phoneDisplay,
                    href: `tel:${companyInfo.phone}`,
                  },
                  {
                    icon: <Mail size={20} strokeWidth={2} aria-hidden="true" />,
                    label: 'Official Email',
                    value: companyInfo.email,
                    href: `mailto:${companyInfo.email}`,
                  },
                  {
                    icon: <MapPin size={20} strokeWidth={2} aria-hidden="true" />,
                    label: 'Office Address',
                    value: `${companyInfo.address}, ${companyInfo.city}, ${companyInfo.country}`,
                  },
                  {
                    icon: <Clock size={20} strokeWidth={2} aria-hidden="true" />,
                    label: 'Operating Hours',
                    value: companyInfo.hours,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      backgroundColor: 'var(--color-warm-cream-light)',
                      padding: '20px 24px',
                      borderRadius: '14px',
                      boxShadow: 'var(--shadow-sm)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(227, 6, 19, 0.1)',
                        color: 'var(--color-brand-red)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <span style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          style={{
                            fontSize: '1.08rem',
                            fontWeight: 700,
                            color: 'var(--color-deep-black)',
                            textDecoration: 'none',
                            wordBreak: 'break-word',
                          }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <strong style={{ fontSize: '1.05rem', color: 'var(--color-deep-black)' }}>{item.value}</strong>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section" style={{ padding: '70px 0 80px', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '38px' }}>
            <h2 className="section-title">
              <Map size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Find Us on Google Maps</span>
            </h2>
            <p style={{ maxWidth: '650px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
              Conveniently located in F-10 Markaz, Islamabad, close to tech hubs and business facilities.
            </p>
          </FadeInSection>

          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '3px solid var(--color-border)',
              height: '420px',
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13279.791550993952!2d73.0039294!3d33.6844209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbe05a2b3780d%3A0xe7a5611394c8b357!2sF-10%20Markaz%20F%2010%20Markaz%20F-10%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zyphora Sattar Tech Solution Location - F-10 Markaz Islamabad"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Social Connect Section */}
      <section className="social-section" style={{ padding: '70px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="section-title">
              <Share2 size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Connect on Social Media</span>
            </h2>
            <p style={{ maxWidth: '650px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
              Follow our official channels for real-time announcements, tech tips, and company updates.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '18px' }}>
            {[
              { name: 'WhatsApp', icon: <WhatsAppIcon size={24} />, color: '#25D366', url: companyInfo.socials.whatsapp },
              { name: 'LinkedIn', icon: <LinkedInIcon size={24} />, color: '#0A66C2', url: companyInfo.socials.linkedin },
              { name: 'Instagram', icon: <InstagramIcon size={24} />, color: '#E4405F', url: companyInfo.socials.instagram },
              { name: 'Facebook', icon: <FacebookIcon size={24} />, color: '#1877F2', url: companyInfo.socials.facebook },
              { name: 'TikTok', icon: <TikTokIcon size={24} />, color: '#111111', url: companyInfo.socials.tiktok },
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: 'var(--color-warm-cream-light)',
                  padding: '24px 20px',
                  borderRadius: '14px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  color: 'var(--color-deep-black)',
                }}
              >
                <span style={{ color: soc.color }}>{soc.icon}</span>
                <strong style={{ fontSize: '1rem' }}>{soc.name}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
              Quick answers about timelines, pricing, and working with our team.
            </p>
          </FadeInSection>
          <FAQAccordion items={faqData} />
        </div>
      </section>
    </>
  );
}
