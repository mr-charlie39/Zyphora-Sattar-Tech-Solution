'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Quote, Star, Rocket } from 'lucide-react';
import PortfolioModal from '@/components/ui/PortfolioModal';
import CounterStats from '@/components/ui/CounterStats';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { portfolioProjects, testimonialsData, heroStats, companyInfo } from '@/data/siteData';
import { PortfolioProject } from '@/types';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'seo', label: 'SEO & Marketing' },
    { id: 'uiux', label: 'UI/UX Design' },
  ];

  const filtered =
    activeCategory === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Portfolio Hero */}
      <section className="portfolio-hero hero" style={{ minHeight: '48vh', display: 'flex', alignItems: 'center' }}>
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/portfolioHero.mp4" type="video/mp4" />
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
              Proven Track Record
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', color: '#ffffff', marginBottom: '18px', fontWeight: 800 }}>
              Our <span style={{ color: 'var(--color-brand-yellow)' }}>Portfolio</span>
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.12rem', lineHeight: 1.75 }}>
              Explore our curated showcase of successful web applications, mobile platforms, enterprise integrations, and high-impact SEO campaigns.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="portfolio-grid-section" style={{ padding: '64px 0 80px', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '42px' }}>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-btn ${active ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '10px 22px',
                    borderRadius: '9999px',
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
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {filtered.map((proj) => (
              <div
                key={proj.id}
                className="portfolio-item"
                style={{
                  backgroundColor: 'var(--color-warm-cream-light)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--color-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                onClick={() => setSelectedProject(proj)}
              >
                <div>
                  <div style={{ position: 'relative', height: '230px', overflow: 'hidden' }}>
                    <img
                      src={proj.image}
                      alt={proj.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        backgroundColor: 'var(--color-deep-black)',
                        color: 'var(--color-brand-yellow)',
                        padding: '4px 12px',
                        borderRadius: '14px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        border: '1px solid rgba(244, 194, 13, 0.35)',
                      }}
                    >
                      {proj.categoryLabel}
                    </div>
                  </div>

                  <div style={{ padding: '24px 24px 0 24px' }}>
                    <h3 style={{ fontSize: '1.28rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '10px' }}>
                      {proj.title}
                    </h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.93rem', lineHeight: 1.65, marginBottom: '16px' }}>
                      {proj.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            backgroundColor: 'rgba(227, 6, 19, 0.08)',
                            color: 'var(--color-brand-red)',
                            padding: '3px 9px',
                            borderRadius: '6px',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 24px 24px' }}>
                  <button type="button" className="btn-outline" style={{ width: '100%' }}>
                    <span>Explore Case Study</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & Verified Metrics Section */}
      <section className="testimonials-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <Quote size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>What Our Clients Say</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Authentic feedback from international startup founders, CEOs, and technical directors.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
            {testimonialsData.map((t) => (
              <div
                key={t.id}
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  padding: '28px',
                  borderRadius: '16px',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '4px', color: 'var(--color-brand-yellow)', marginBottom: '14px' }}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p style={{ fontStyle: 'italic', color: 'var(--color-deep-black)', lineHeight: 1.7, marginBottom: '20px', fontSize: '0.96rem' }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-brand-red)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-deep-black)' }}>{t.author}</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      {t.role}, {t.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '60px' }}>
            <CounterStats stats={heroStats} />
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
            Have a Similar Project in Mind?
          </h2>
          <p style={{ maxWidth: '650px', margin: '0 auto 30px', color: 'rgba(255, 240, 216, 0.88)', fontSize: '1.08rem', lineHeight: 1.7 }}>
            Let our team of engineers turn your specifications into a production-ready software product.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '14px 28px' }}>
              <Rocket size={18} strokeWidth={2} aria-hidden="true" />
              <span>Start Your Project</span>
            </Link>
            <a
              href={companyInfo.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '14px 28px' }}
            >
              <WhatsAppIcon size={18} />
              <span>Chat with Us</span>
            </a>
          </div>
        </div>
      </section>

      <PortfolioModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
