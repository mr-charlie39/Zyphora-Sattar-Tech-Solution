import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Search,
  Network,
  PencilRuler,
  Laptop,
  ShieldCheck,
  Rocket,
  Boxes,
  ListChecks,
  Tags,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MessageSquare,
  Code2,
  Smartphone,
  TrendingUp,
  Bot,
  Palette,
  Cloud,
} from 'lucide-react';
import { servicesData, pricingPlans, companyInfo } from '@/data/siteData';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

export const metadata: Metadata = {
  title: 'Our Services - ZYPHORA SATTAR | Best Software House in Pakistan',
  description:
    'Comprehensive IT services including Web Development, Mobile Apps, SEO, Digital Marketing, AI Automation, UI/UX Design, and Cloud DevOps Solutions.',
};

const getServiceIcon = (id: string) => {
  switch (id) {
    case 'web-dev':
      return <Code2 size={28} strokeWidth={1.75} aria-hidden="true" />;
    case 'mobile-dev':
      return <Smartphone size={28} strokeWidth={1.75} aria-hidden="true" />;
    case 'seo-marketing':
      return <TrendingUp size={28} strokeWidth={1.75} aria-hidden="true" />;
    case 'automation-ai':
      return <Bot size={28} strokeWidth={1.75} aria-hidden="true" />;
    case 'ui-ux':
      return <Palette size={28} strokeWidth={1.75} aria-hidden="true" />;
    case 'cloud-devops':
      return <Cloud size={28} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Code2 size={28} strokeWidth={1.75} aria-hidden="true" />;
  }
};

export default function ServicesPage() {
  const steps = [
    {
      num: '01',
      title: 'Discovery & Consultation',
      desc: 'We analyze your core business objectives, user audience, technical constraints, and competitive landscape.',
      icon: <Search size={26} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      num: '02',
      title: 'Strategic Architecture',
      desc: 'Formulating the system architecture, selecting optimal technology stacks, and designing data models.',
      icon: <Network size={26} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      num: '03',
      title: 'UI/UX Prototyping',
      desc: 'Crafting interactive Figma wireframes and high-fidelity clickable prototypes for user validation.',
      icon: <PencilRuler size={26} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      num: '04',
      title: 'Agile Development',
      desc: 'Executing two-week development sprints with continuous CI/CD integration, code reviews, and staging previews.',
      icon: <Laptop size={26} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      num: '05',
      title: 'Rigorous QA & Testing',
      desc: 'Comprehensive automated, unit, security vulnerability, and cross-browser performance testing.',
      icon: <ShieldCheck size={26} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      num: '06',
      title: 'Deployment & Scaling',
      desc: 'Zero-downtime production deployment, DNS configuration, SSL setup, and 24/7 SLA monitoring.',
      icon: <Rocket size={26} strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  return (
    <>
      {/* Services Hero */}
      <section className="services-hero hero" style={{ minHeight: '48vh', display: 'flex', alignItems: 'center' }}>
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/ServicesHero.mp4" type="video/mp4" />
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
              End-to-End Digital Engineering
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', color: '#ffffff', marginBottom: '18px', fontWeight: 800 }}>
              Our <span style={{ color: 'var(--color-brand-yellow)' }}>Services</span>
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.12rem', lineHeight: 1.75 }}>
              Empowering modern businesses with custom web platforms, scalable mobile apps, data-driven SEO, and enterprise automation.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="services-grid-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="section-title">
              <Boxes size={28} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>What We Offer</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Every solution is custom-engineered to meet international standards of speed, reliability, security, and user experience.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="service-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  borderRadius: '16px',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--color-border)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  {service.image && (
                    <div style={{ height: '200px', overflow: 'hidden' }}>
                      <img
                        src={service.image}
                        alt={service.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                  )}
                  <div style={{ padding: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div
                        style={{
                          width: '52px',
                          height: '52px',
                          borderRadius: '12px',
                          backgroundColor: 'rgba(227, 6, 19, 0.1)',
                          color: 'var(--color-brand-red)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {getServiceIcon(service.id)}
                      </div>
                      {service.badge && (
                        <span className="brand-badge brand-badge-yellow">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '12px' }}>
                      {service.title}
                    </h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '20px' }}>
                      {service.fullDesc}
                    </p>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-deep-black)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                      Key Capabilities
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {service.features.map((feat, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            color: 'var(--color-deep-black)',
                            fontSize: '0.9rem',
                            marginBottom: '9px',
                          }}
                        >
                          <CheckCircle2 size={16} style={{ color: '#059669', flexShrink: 0 }} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ padding: '0 28px 28px 28px' }}>
                  <Link href="/contact" className="btn-primary" style={{ width: '100%' }}>
                    <span>Consult on {service.title.split(' ')[0]}</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our 6-Step Process */}
      <section className="process-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="section-title">
              <ListChecks size={28} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Engineering Process</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              How we take your idea from concept to production-grade deployment with engineering precision.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {steps.map((st) => (
              <div
                key={st.num}
                style={{
                  backgroundColor: 'var(--color-warm-cream-light)',
                  padding: '32px 26px',
                  borderRadius: '16px',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--color-border)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '20px',
                    fontSize: '2.4rem',
                    fontWeight: 900,
                    color: 'rgba(227, 6, 19, 0.1)',
                  }}
                >
                  {st.num}
                </div>
                <div style={{ color: 'var(--color-brand-red)', marginBottom: '16px' }}>{st.icon}</div>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '10px' }}>
                  {st.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem', lineHeight: 1.7, margin: 0 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Tiers */}
      <section className="pricing-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="section-title">
              <Tags size={28} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Transparent Pricing Tiers</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Clear, competitive packages with zero surprise costs. Custom enterprise scoping available on request.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'stretch' }}>
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  backgroundColor: plan.popular ? 'var(--color-warm-cream-light)' : 'var(--color-soft-beige)',
                  borderRadius: '16px',
                  padding: '38px 30px',
                  boxShadow: plan.popular ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
                  border: plan.popular ? '2px solid var(--color-brand-red)' : '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                }}
              >
                {plan.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-14px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--color-brand-yellow)',
                      color: 'var(--color-deep-black)',
                      padding: '4px 16px',
                      borderRadius: '20px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      boxShadow: 'var(--shadow-sm)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {plan.badge}
                  </div>
                )}
                <div>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '8px' }}>
                    {plan.name}
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '22px', lineHeight: 1.6 }}>
                    {plan.description}
                  </p>
                  <div style={{ marginBottom: '26px' }}>
                    <span style={{ fontSize: '2.6rem', fontWeight: 800, color: 'var(--color-brand-red)' }}>{plan.price}</span>
                    <span style={{ color: 'var(--color-text-muted)', marginLeft: '6px', fontWeight: 600 }}>/ {plan.period}</span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 30px 0' }}>
                    {plan.features.map((feat, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          color: feat.included ? 'var(--color-deep-black)' : '#7A6B5D',
                          fontSize: '0.9rem',
                          marginBottom: '12px',
                        }}
                      >
                        {feat.included ? (
                          <CheckCircle2 size={17} style={{ color: '#059669', flexShrink: 0 }} aria-hidden="true" />
                        ) : (
                          <XCircle size={17} style={{ color: '#9E9082', flexShrink: 0 }} aria-hidden="true" />
                        )}
                        <span style={{ textDecoration: feat.included ? 'none' : 'line-through' }}>{feat.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={plan.popular ? 'btn-primary' : 'btn-outline'}
                  style={{ width: '100%' }}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="cta-section"
        style={{
          padding: '80px 0',
          background: 'var(--gradient-dark)',
          color: '#ffffff',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', marginBottom: '16px', color: '#ffffff', fontWeight: 800 }}>
            Ready to Build Something Extraordinary?
          </h2>
          <p style={{ maxWidth: '650px', margin: '0 auto 30px', color: 'rgba(255, 240, 216, 0.88)', fontSize: '1.08rem', lineHeight: 1.7 }}>
            Speak directly with our senior software architects today to discuss your project scope and receive a customized quote.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '14px 28px' }}>
              <MessageSquare size={18} strokeWidth={2} aria-hidden="true" />
              <span>Request Custom Quote</span>
            </Link>
            <a
              href={companyInfo.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '14px 28px' }}
            >
              <WhatsAppIcon size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
