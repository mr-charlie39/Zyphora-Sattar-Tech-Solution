'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ZoomIn, CalendarCheck, Phone } from 'lucide-react';
import LightboxModal from '@/components/ui/LightboxModal';
import CounterStats from '@/components/ui/CounterStats';
import { HeroMotion } from '@/components/ui/MotionPrimitives';
import { galleryItems, heroStats, companyInfo } from '@/data/siteData';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'office', label: 'Office & Facilities' },
    { id: 'team', label: 'Team & Culture' },
    { id: 'workspaces', label: 'Workstations' },
    { id: 'events', label: 'Events & Summits' },
  ];

  const filtered =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setCurrentIdx(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % filtered.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  return (
    <>
      {/* Gallery Hero */}
      <section className="gallery-hero hero" style={{ minHeight: '50vh', display: 'flex', alignItems: 'center' }}>
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/background.mp4" type="video/mp4" />
          <source src="/background 2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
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
              Behind the Scenes
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', color: '#ffffff', marginBottom: '18px', fontWeight: 800 }}>
              Our <span style={{ color: 'var(--color-brand-yellow)' }}>Gallery</span>
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.12rem', lineHeight: 1.75 }}>
              A glimpse into the culture, workstations, client workshops, and state-of-the-art facilities at Zyphora Sattar Tech Solutions in Islamabad.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="gallery-categories" style={{ padding: '60px 0 20px', backgroundColor: 'var(--color-soft-beige, #F8E2C5)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '30px',
                  border: activeCategory === cat.id ? '1px solid var(--color-brand-red)' : '1px solid var(--color-border)',
                  backgroundColor: activeCategory === cat.id ? 'var(--color-brand-red)' : 'var(--color-warm-cream-light)',
                  color: activeCategory === cat.id ? '#ffffff' : 'var(--color-deep-black)',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  boxShadow: activeCategory === cat.id ? 'var(--shadow-primary)' : 'none',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-grid-section" style={{ padding: '30px 0 80px', backgroundColor: 'var(--color-soft-beige, #F8E2C5)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '26px',
            }}
          >
            {filtered.map((item, index) => (
              <div
                key={item.id}
                className="gallery-item"
                style={{
                  backgroundColor: 'var(--color-soft-beige, #F8E2C5)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  cursor: 'pointer',
                  position: 'relative',
                  border: '1px solid var(--border-color)',
                }}
                onClick={() => openLightbox(index)}
              >
                <div style={{ height: '260px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'rgba(17, 17, 17, 0.55)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '2rem',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0')}
                  >
                    <ZoomIn size={28} aria-hidden="true" />
                  </div>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--dark)', marginBottom: '6px' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>
                    {item.description}
                  </p>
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
          <h2 style={{ fontSize: '2.4rem', marginBottom: '18px', color: '#ffffff' }}>
            Experience Our Professional Environment
          </h2>
          <p style={{ maxWidth: '650px', margin: '0 auto 30px', color: 'var(--border-color)', fontSize: '1.1rem' }}>
            Schedule an in-person meeting at our Islamabad office or book a virtual tour with our project managers.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '14px 28px' }}>
              <CalendarCheck size={18} strokeWidth={2} aria-hidden="true" />
              <span>Book an Office Visit</span>
            </Link>
            <a href={`tel:${companyInfo.phone}`} className="btn-outline-light" style={{ padding: '14px 28px' }}>
              <Phone size={18} strokeWidth={2} aria-hidden="true" />
              <span>Call Us Directly</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        items={filtered}
        currentIndex={currentIdx}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </>
  );
}
