'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Rocket,
  LayoutGrid,
  Quote,
  UserCircle,
  MapPin,
  Laptop,
  Info,
  Phone,
  Star,
  Coins,
  Clock,
  CheckCircle2,
  Headphones,
  Users,
  Lightbulb,
  Code2,
  Video,
  Send,
  Settings,
  ArrowRight,
  Briefcase,
  Maximize2,
  GraduationCap,
  Mail,
  Handshake,
  BookOpen,
  Calendar,
  HelpCircle,
  Smartphone,
  TrendingUp,
  Bot,
  Palette,
  Cloud,
  Check,
} from 'lucide-react';
import CallbackForm from '@/components/forms/CallbackForm';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CounterStats from '@/components/ui/CounterStats';
import PortfolioModal from '@/components/ui/PortfolioModal';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';
import BrandSection from '@/components/ui/BrandSection';
import { FacebookIcon, LinkedInIcon, GitHubIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import {
  companyInfo,
  servicesData,
  teamMembers,
  portfolioProjects,
  faqData,
  heroStats,
} from '@/data/siteData';
import { PortfolioProject } from '@/types';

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

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'web' | 'mobile' | 'seo' | 'uiux'>('all');

  const filteredProjects =
    portfolioFilter === 'all'
      ? portfolioProjects.slice(0, 6)
      : portfolioProjects.filter((p) => p.category === portfolioFilter);

  return (
    <>
      {/* 1. Hero Section with Video Background */}
      <section id="home" className="hero">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/background.mp4" type="video/mp4" />
          <source src="/background 2.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>

        <div className="container">
          <div className="hero-content">
            <HeroMotion className="hero-left">
              <h1>
                Best Software House in Pakistan -{' '}
                <span style={{ color: 'var(--color-brand-yellow)' }}>Web Development</span> &amp;{' '}
                <span style={{ color: 'var(--color-brand-yellow)' }}>IT Solutions</span>
              </h1>
              <p>
                ZYPHORA SATTAR is the <strong style={{ color: '#fff' }}>BEST SOFTWARE HOUSE IN PAKISTAN</strong>,
                specializing in professional{' '}
                <strong style={{ color: 'var(--color-brand-yellow)' }}>web development</strong>,{' '}
                <strong style={{ color: 'var(--color-brand-yellow)' }}>mobile app development</strong>,{' '}
                <strong style={{ color: 'var(--color-brand-yellow)' }}>SEO services</strong>, and{' '}
                <strong style={{ color: 'var(--color-brand-yellow)' }}>automation solutions</strong>. Trusted by 40+
                global clients.
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '26px' }}>
                <Link href="/contact" className="btn-primary">
                  <Rocket size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Get Free Consultation</span>
                </Link>
                <Link href="/services" className="btn-outline-light">
                  <LayoutGrid size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Explore Services</span>
                </Link>
              </div>

              {/* Testimonial Card */}
              <div
                className="testimonial-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-card)',
                  padding: '20px 24px',
                  color: 'var(--color-deep-black)',
                  boxShadow: 'var(--shadow-md)',
                  maxWidth: '520px',
                }}
              >
                <Quote
                  size={20}
                  strokeWidth={2}
                  style={{ color: 'var(--color-brand-red)', marginBottom: '8px', display: 'block' }}
                  aria-hidden="true"
                />
                <p style={{ margin: '0 0 10px 0', fontSize: '0.96rem', lineHeight: 1.6, fontStyle: 'italic', color: 'var(--color-deep-black)' }}>
                  &ldquo;The best IT company in Pakistan! Zyphora team delivered beyond expectations. Highly
                  recommended for web development and automation services.&rdquo;
                </p>
                <p
                  className="testimonial-author"
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    color: 'var(--color-brand-red)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <UserCircle size={16} aria-hidden="true" />
                  <span>Bilal Hassan, CEO TechCorp</span>
                </p>
              </div>
            </HeroMotion>

            {/* Right Side Callback Form */}
            <HeroMotion className="hero-right" delay={0.1}>
              <CallbackForm />
            </HeroMotion>
          </div>
        </div>
      </section>

      {/* 2. Intro Section with Animated Stats */}
      <section id="about" className="intro" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection className="intro-content" style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 50px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--color-brand-red)',
                fontWeight: 700,
                marginBottom: '10px',
                fontSize: '0.92rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
            >
              <MapPin size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>Best Software House in Islamabad, Pakistan</span>
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.4rem)',
                color: 'var(--color-deep-black)',
                marginBottom: '20px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                flexWrap: 'wrap',
              }}
            >
              <Laptop size={28} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Top Web Development Company in Pakistan</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '16px' }}>
              As the leading <strong>web development company in Pakistan</strong>, ZYPHORA SATTAR offers innovative IT
              solutions, <strong>software development</strong>, <strong>automation services</strong>, and{' '}
              <strong>digital marketing</strong> to help businesses enhance their market share. We are recognized among
              the <strong>top 10 Pakistani companies</strong> for digital excellence.
            </p>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '28px' }}>
              With expertise in <strong>website development services</strong>, <strong>mobile app development</strong>,
              and comprehensive <strong>IT solutions</strong>, we deliver custom-built platforms that drive growth and
              engagement for clients worldwide.
            </p>
            <Link href="/about" className="btn-primary">
              <Info size={17} strokeWidth={2} aria-hidden="true" />
              <span>Learn More About Us</span>
            </Link>
          </FadeInSection>

          <CounterStats stats={heroStats} />
        </div>
      </section>

      {/* 3. CEO Message Section */}
      <section className="ceo-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <div
            className="ceo-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '44px',
              alignItems: 'center',
            }}
          >
            <FadeInSection className="ceo-content">
              <span style={{ color: 'var(--color-brand-red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.88rem' }}>
                Leadership Message
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.25rem)', color: 'var(--color-deep-black)', marginTop: '8px', marginBottom: '14px', fontWeight: 800 }}>
                Message from Our CEO
              </h2>
              <div className="ceo-name" style={{ fontSize: '1.38rem', fontWeight: 800, color: 'var(--color-brand-red)' }}>
                Abdul Sattar Mehsud
              </div>
              <div className="ceo-title" style={{ color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '20px' }}>
                Founder &amp; Chief Executive Officer
              </div>
              <p
                className="ceo-message"
                style={{
                  fontStyle: 'italic',
                  color: 'var(--color-deep-black)',
                  lineHeight: 1.8,
                  fontSize: '1.04rem',
                  borderLeft: '4px solid var(--color-brand-red)',
                  paddingLeft: '20px',
                  marginBottom: '24px',
                }}
              >
                &ldquo;At ZYPHORA SATTAR, we believe in the transformative power of technology. As Pakistan&apos;s
                premier <strong>software development company</strong>, we&apos;ve been helping businesses across the
                globe turn their digital visions into reality. Our commitment to excellence, innovation, and client
                success has made us one of Pakistan&apos;s most trusted <strong>IT solutions companies</strong>. I
                invite you to partner with us on your digital journey – together, we&apos;ll build something
                extraordinary.&rdquo;
              </p>
              <div
                className="ceo-signature"
                style={{
                  fontFamily: 'cursive',
                  fontSize: '1.6rem',
                  color: 'var(--color-brand-red)',
                  marginBottom: '20px',
                }}
              >
                Abdul Sattar
              </div>
              <div className="ceo-social" style={{ display: 'flex', gap: '12px' }}>
                <a
                  href={companyInfo.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--color-brand-red)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  aria-label="Facebook Profile"
                >
                  <FacebookIcon size={17} />
                </a>
                <a
                  href={companyInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--color-brand-red)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon size={17} />
                </a>
                <a
                  href={`tel:${companyInfo.phone}`}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--color-brand-yellow)',
                    color: 'var(--color-deep-black)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  aria-label="Call Direct"
                >
                  <Phone size={17} strokeWidth={2} />
                </a>
              </div>
            </FadeInSection>

            <FadeInSection className="ceo-image" style={{ textAlign: 'center' }} delay={0.1}>
              <div
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '4px solid var(--color-brand-yellow)',
                }}
              >
                <img
                  src="/ceoMessage.png"
                  alt="Abdul Sattar - CEO of Zyphora Sattar Tech Solutions"
                  style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Section (Theme 01: Flowing Red & Gold) */}
      <BrandSection
        variant="flowing-gold"
        eyebrow="Why Partner With Us"
        eyebrowIcon={<Star size={14} strokeWidth={2.2} fill="currentColor" aria-hidden="true" />}
        heading="Why Choose ZYPHORA SATTAR?"
        description="As a top IT company in Pakistan, we deliver enterprise-grade digital excellence through agile engineering, transparent delivery, and dedicated 24/7 technical support."
        features={[
          { text: '100% In-House Senior Engineers' },
          { text: 'Milestone-Based Transparent Pricing' },
          { text: 'Post-Launch Warranty & SLA Support' },
          { text: 'Global Time-Zone Overlap (US, UK, UAE)' },
        ]}
        primaryCta={{
          label: 'Explore Our Services',
          href: '/services',
          icon: <LayoutGrid size={17} strokeWidth={2} aria-hidden="true" />,
        }}
        secondaryCta={{
          label: 'Meet Our Team',
          href: '/about',
          icon: <Users size={17} strokeWidth={2} aria-hidden="true" />,
        }}
        mediaSlot={
          <div
            className="benefits-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(140px, 1fr))',
              gap: '16px',
              width: '100%',
            }}
          >
            {[
              { icon: <Coins size={24} strokeWidth={1.9} aria-hidden="true" />, title: 'Cost Efficient' },
              { icon: <Clock size={24} strokeWidth={1.9} aria-hidden="true" />, title: 'Minimal Timelines' },
              { icon: <CheckCircle2 size={24} strokeWidth={1.9} aria-hidden="true" />, title: 'Quality Standards' },
              { icon: <Headphones size={24} strokeWidth={1.9} aria-hidden="true" />, title: '24/7 Support' },
              { icon: <Users size={24} strokeWidth={1.9} aria-hidden="true" />, title: 'Expert Team' },
              { icon: <Lightbulb size={24} strokeWidth={1.9} aria-hidden="true" />, title: 'Innovative Ideas' },
            ].map((b, i) => (
              <div
                key={i}
                className="benefit-item"
                style={{
                  padding: '22px 14px',
                  backgroundColor: 'var(--color-warm-cream-light)',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-md)',
                  textAlign: 'center',
                }}
              >
                <div style={{ color: 'var(--color-brand-red)', marginBottom: '8px', display: 'inline-flex' }}>
                  {b.icon}
                </div>
                <h4 style={{ color: 'var(--color-deep-black)', fontSize: '0.96rem', margin: 0, fontWeight: 800 }}>
                  {b.title}
                </h4>
              </div>
            ))}
          </div>
        }
      />

      {/* 5. Video Showcase Section */}
      <section className="video-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <div
            className="video-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <FadeInSection className="video-content">
              <span style={{ color: 'var(--color-brand-red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem' }}>
                <Code2 size={16} aria-hidden="true" />
                <span>Pakistan Web Development</span>
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.25rem)', color: 'var(--color-deep-black)', margin: '12px 0 16px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <Video size={26} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
                <span>Website Development Company</span>
              </h2>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.04rem', marginBottom: '24px' }}>
                As a top <strong>web design and development company in Pakistan</strong>, we offer our clients the best{' '}
                <strong>website development services</strong> to help them increase their market share and accomplish
                their goals and objectives within the allotted time frame.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '28px' }}>
                {['100% Hand-coded', 'Fast Loading Speed', 'SEO Optimized', 'Mobile Friendly'].map((feat) => (
                  <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--color-deep-black)' }}>
                    <CheckCircle2 size={17} style={{ color: 'var(--color-brand-red)', flexShrink: 0 }} aria-hidden="true" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn-primary">
                <Send size={17} strokeWidth={2} aria-hidden="true" />
                <span>Start Your Web Project</span>
              </Link>
            </FadeInSection>

            <FadeInSection className="video-container" delay={0.1}>
              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '4px solid var(--color-brand-yellow)',
                  backgroundColor: '#000',
                }}
              >
                <video
                  className="showcase-video"
                  controls
                  poster="/meeting.png"
                  style={{ width: '100%', display: 'block', borderRadius: '12px' }}
                >
                  <source src="/1.mp4" type="video/mp4" />
                  <source src="/2.mp4" type="video/mp4" />
                </video>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 6. Services Section */}
      <section id="services" className="services" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <Settings size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Services</span>
            </h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Comprehensive digital and software solutions crafted to scale your business internationally.
            </p>
          </FadeInSection>

          <div
            className="services-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '28px',
            }}
          >
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="service-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  padding: '32px 26px',
                  borderRadius: 'var(--radius-card)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                }}
              >
                {service.badge && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '18px',
                      right: '18px',
                      backgroundColor: 'var(--color-brand-yellow)',
                      color: 'var(--color-deep-black)',
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                    }}
                  >
                    {service.badge}
                  </span>
                )}
                <div>
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(227, 6, 19, 0.1)',
                      color: 'var(--color-brand-red)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '18px',
                    }}
                  >
                    {getServiceIcon(service.id)}
                  </div>
                  <h3 style={{ fontSize: '1.32rem', color: 'var(--color-deep-black)', marginBottom: '12px', fontWeight: 800 }}>
                    {service.title}
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '20px' }}>
                    {service.shortDesc}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
                    {service.features.slice(0, 3).map((f, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          color: 'var(--color-deep-black)',
                          fontSize: '0.88rem',
                          marginBottom: '8px',
                        }}
                      >
                        <Check size={15} strokeWidth={2.5} style={{ color: 'var(--color-brand-red)', flexShrink: 0 }} aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/services" className="btn-outline" style={{ width: '100%' }}>
                  <span>View Service Details</span>
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5 Featured Service Promotion (Theme 02: Crimson & Golden Geometric Ribbons) */}
      <BrandSection
        variant="geometric-ribbons"
        eyebrow="Enterprise Digital Transformation"
        eyebrowIcon={<Rocket size={14} strokeWidth={2.2} aria-hidden="true" />}
        heading="Scale Your Business With Custom Web, Mobile & AI Automation"
        description="From high-converting Next.js web platforms and Flutter mobile apps to n8n workflow automation and technical SEO, our Islamabad engineering team builds systems that outperform."
        features={[
          { text: 'Next.js, React & Node.js Architecture' },
          { text: 'Flutter & Native Android Mobile Apps' },
          { text: 'AI Workflows & CRM Automation' },
          { text: 'Technical SEO & Core Web Vitals' },
        ]}
        primaryCta={{
          label: 'Request Free Consultation',
          href: '/contact',
          icon: <Send size={17} strokeWidth={2} aria-hidden="true" />,
        }}
        secondaryCta={{
          label: 'Chat on WhatsApp',
          href: companyInfo.socials.whatsapp,
          external: true,
          icon: <WhatsAppIcon size={17} />,
        }}
        mediaSlot={
          <div
            style={{
              backgroundColor: 'var(--color-warm-cream-light)',
              borderRadius: '18px',
              padding: '14px',
              border: '3px solid var(--color-brand-yellow)',
              boxShadow: 'var(--shadow-lg)',
              maxWidth: '430px',
              width: '100%',
            }}
          >
            <img
              src="/meeting.png"
              alt="Zyphora Sattar Engineering Strategy Session"
              style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '12px', display: 'block' }}
            />
            <div style={{ padding: '14px 8px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div>
                <div style={{ fontWeight: 800, color: 'var(--color-deep-black)', fontSize: '1rem' }}>
                  24-Hour Project Roadmap
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  Direct technical scoping with senior architects
                </div>
              </div>
              <span
                style={{
                  backgroundColor: 'var(--color-brand-red)',
                  color: '#FFFFFF',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                }}
              >
                Free Audit
              </span>
            </div>
          </div>
        }
      />

      {/* 7. Portfolio Section */}
      <section id="portfolio" className="portfolio" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '38px' }}>
            <h2 className="section-title">
              <Briefcase size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Portfolio</span>
            </h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Explore real-world software solutions and web platforms delivered for clients worldwide.
            </p>
          </FadeInSection>

          {/* Filter Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '38px' }}>
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'web', label: 'Web Development' },
              { id: 'mobile', label: 'Mobile Apps' },
              { id: 'seo', label: 'SEO & Marketing' },
              { id: 'uiux', label: 'UI/UX Design' },
            ].map((tab) => {
              const active = portfolioFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`filter-btn ${active ? 'active' : ''}`}
                  onClick={() => setPortfolioFilter(tab.id as 'all' | 'web' | 'mobile' | 'seo' | 'uiux')}
                  style={{
                    padding: '9px 20px',
                    borderRadius: '24px',
                    border: active ? '1px solid var(--color-brand-red)' : '1px solid var(--color-border)',
                    backgroundColor: active ? 'var(--color-brand-red)' : 'var(--color-warm-cream-light)',
                    color: active ? '#ffffff' : 'var(--color-deep-black)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    boxShadow: active ? 'var(--shadow-primary)' : 'none',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="portfolio-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '28px' }}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="portfolio-item"
                style={{
                  backgroundColor: 'var(--color-warm-cream-light)',
                  borderRadius: 'var(--radius-card)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--color-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                onClick={() => setSelectedProject(project)}
              >
                <div>
                  <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        backgroundColor: 'var(--color-deep-black)',
                        color: 'var(--color-brand-yellow)',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        border: '1px solid rgba(244, 194, 13, 0.4)',
                      }}
                    >
                      {project.categoryLabel}
                    </div>
                  </div>
                  <div style={{ padding: '22px 22px 0 22px' }}>
                    <h3 style={{ fontSize: '1.22rem', color: 'var(--color-deep-black)', marginBottom: '8px', fontWeight: 800 }}>
                      {project.title}
                    </h3>
                    <p
                      style={{
                        color: 'var(--color-text-muted)',
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        marginBottom: '16px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {project.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          style={{
                            backgroundColor: 'var(--color-soft-beige)',
                            color: 'var(--color-brand-red)',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ padding: '0 22px 22px 22px' }}>
                  <button type="button" className="btn-outline" style={{ width: '100%' }}>
                    <span>View Project Details</span>
                    <Maximize2 size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/portfolio" className="btn-primary">
              <Briefcase size={17} strokeWidth={2} aria-hidden="true" />
              <span>View Complete Portfolio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Team Section */}
      <section className="team-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <Users size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Expert Team</span>
            </h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Experienced software engineers, cloud architects, designers, and growth strategists dedicated to your success.
            </p>
          </FadeInSection>

          <div className="team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
            {teamMembers.slice(0, 6).map((member) => (
              <div
                key={member.id}
                className="team-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  borderRadius: 'var(--radius-card)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--color-border)',
                  textAlign: 'center',
                  padding: '28px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      width: '124px',
                      height: '124px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      margin: '0 auto 16px',
                      border: '4px solid var(--color-brand-yellow)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <h3 style={{ fontSize: '1.22rem', color: 'var(--color-deep-black)', marginBottom: '4px', fontWeight: 800 }}>
                    {member.name}
                  </h3>
                  <div style={{ color: 'var(--color-brand-red)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px' }}>
                    {member.role}
                  </div>
                  {member.education && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '10px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <GraduationCap size={14} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
                      <span>{member.education}</span>
                    </div>
                  )}
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.86rem', lineHeight: 1.55, marginBottom: '14px' }}>
                    {member.bio}
                  </p>
                  {member.skills && member.skills.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '5px', marginBottom: '16px' }}>
                      {member.skills.slice(0, 3).map((s, idx) => (
                        <span
                          key={idx}
                          style={{
                            backgroundColor: 'rgba(227, 6, 19, 0.08)',
                            color: 'var(--color-brand-red)',
                            fontSize: '0.72rem',
                            padding: '2px 8px',
                            borderRadius: '10px',
                            fontWeight: 700,
                            border: '1px solid rgba(227, 6, 19, 0.15)',
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
                  <a
                    href={member.social?.linkedin || companyInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-brand-red)' }}
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <LinkedInIcon size={18} />
                  </a>
                  {member.social?.github && (
                    <a
                      href={member.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--color-deep-black)' }}
                      aria-label={`${member.name} GitHub`}
                    >
                      <GitHubIcon size={18} />
                    </a>
                  )}
                  <a
                    href={`mailto:${member.email || companyInfo.email}`}
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail size={18} />
                  </a>
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      style={{ color: 'var(--color-brand-red)' }}
                      aria-label={`Call ${member.name}`}
                    >
                      <Phone size={18} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/about" className="btn-outline">
              <span>Meet Full Team of Specialists</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Global Clients & Achievements (Theme 03: Asymmetric Red & Gold Waves) */}
      <BrandSection
        variant="asymmetric-waves"
        eyebrow="Global Recognition & Partnerships"
        eyebrowIcon={<Handshake size={14} strokeWidth={2.2} aria-hidden="true" />}
        heading="Trusted by 40+ International Clients & Tech Leaders"
        description="We engineer production software across Pakistan, the UAE, the UK, the USA, and Canada—building on modern cloud, mobile, and payment ecosystems."
        primaryCta={{
          label: 'View Complete Portfolio',
          href: '/portfolio',
          icon: <Briefcase size={17} strokeWidth={2} aria-hidden="true" />,
        }}
        secondaryCta={{
          label: 'Start Your Project',
          href: '/contact',
          icon: <Rocket size={17} strokeWidth={2} aria-hidden="true" />,
        }}
        mediaSlot={
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(135px, 1fr))',
              gap: '14px',
              width: '100%',
            }}
          >
            {[
              { name: 'GOOGLE CLOUD', sub: 'Search & Web Vitals' },
              { name: 'MICROSOFT', sub: 'Enterprise Systems' },
              { name: 'AWS CLOUD', sub: 'DevOps & Infrastructure' },
              { name: 'APPLE IOS', sub: 'Mobile Ecosystem' },
              { name: 'META TECH', sub: 'React & Growth' },
              { name: 'STRIPE', sub: 'FinTech & SaaS' },
            ].map((partner) => (
              <div
                key={partner.name}
                style={{
                  padding: '16px 14px',
                  borderRadius: '14px',
                  backgroundColor: 'var(--color-warm-cream-light)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <div style={{ fontWeight: 800, color: 'var(--color-deep-black)', fontSize: '0.94rem', marginBottom: '2px' }}>
                  {partner.name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-brand-red)', fontWeight: 700 }}>
                  {partner.sub}
                </div>
              </div>
            ))}
          </div>
        }
      />

      {/* 10. Blog Preview Section */}
      <section id="blog" className="blog" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <BookOpen size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Latest Tech Insights &amp; Articles</span>
            </h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Stay ahead of the curve with articles on web architecture, SEO optimization, and mobile trends.
            </p>
          </FadeInSection>

          <div className="blog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {[
              {
                img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
                alt: 'Next.js 14 App Router Enterprise Architecture',
                date: 'Mar 15, 2025 • Web Engineering',
                title: 'Enterprise Next.js 14 App Router: Server Components & Architecture',
                desc: 'Learn how our senior architects structure high-throughput enterprise platforms using Next.js 14 App Router.',
                href: '/blog/nextjs-14-app-router-enterprise-architecture',
              },
              {
                img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
                alt: 'Cross-Platform Mobile Apps: Flutter vs Native Android',
                date: 'Feb 24, 2025 • Mobile Engineering',
                title: 'Cross-Platform Mobile Engineering: Flutter vs Native Android in 2025',
                desc: 'An architectural comparison of rendering performance, memory overhead, and native bridges.',
                href: '/blog/cross-platform-mobile-development-flutter-android',
              },
              {
                img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1115&q=80',
                alt: 'Technical SEO Blueprint',
                date: 'Jan 28, 2025 • Technical SEO',
                title: 'Technical SEO Blueprint: How to Rank Enterprise Websites on Page 1',
                desc: 'The engineering guide to passing Core Web Vitals, JSON-LD schema, and crawl budget mastery.',
                href: '/blog/technical-seo-google-rankings-guide',
              },
            ].map((post) => (
              <div
                key={post.href}
                className="blog-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  borderRadius: 'var(--radius-card)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ height: '200px', overflow: 'hidden' }}>
                    <img src={post.img} alt={post.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '0.82rem', color: 'var(--color-brand-red)', marginBottom: '8px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={14} aria-hidden="true" />
                      <span>{post.date}</span>
                    </div>
                    <h4 style={{ fontSize: '1.18rem', color: 'var(--color-deep-black)', marginBottom: '12px', lineHeight: 1.4, fontWeight: 800 }}>
                      {post.title}
                    </h4>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                      {post.desc}
                    </p>
                  </div>
                </div>
                <div style={{ padding: '0 24px 24px' }}>
                  <Link
                    href={post.href}
                    className="read-more"
                    style={{
                      color: 'var(--color-brand-red)',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.9rem',
                    }}
                  >
                    <span>READ ARTICLE</span>
                    <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section className="faq-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 className="section-title">
              <HelpCircle size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Everything you need to know about partnering with Pakistan&apos;s best software house.
            </p>
          </FadeInSection>

          <FAQAccordion items={faqData} />
        </div>
      </section>

      <PortfolioModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
