'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Calendar, Clock, ArrowRight, MessageSquare, LayoutGrid, Code2, Smartphone, TrendingUp, Palette, Bot, Cloud } from 'lucide-react';
import { realBlogPosts } from '@/data/blogArticles';
import { companyInfo } from '@/data/siteData';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';

const getCatIcon = (id: string) => {
  switch (id) {
    case 'web': return <Code2 size={14} aria-hidden="true" />;
    case 'mobile': return <Smartphone size={14} aria-hidden="true" />;
    case 'seo': return <TrendingUp size={14} aria-hidden="true" />;
    case 'uiux': return <Palette size={14} aria-hidden="true" />;
    case 'ai': return <Bot size={14} aria-hidden="true" />;
    case 'cloud': return <Cloud size={14} aria-hidden="true" />;
    default: return <LayoutGrid size={14} aria-hidden="true" />;
  }
};

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'web', label: 'Web Engineering' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'seo', label: 'Technical SEO' },
    { id: 'uiux', label: 'UI/UX Design' },
    { id: 'ai', label: 'Automation & AI' },
    { id: 'cloud', label: 'Cloud & DevOps' },
  ];

  const filteredPosts = useMemo(() => {
    return realBlogPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.author.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      {/* Blog Hero */}
      <section className="blog-hero hero" style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/blogHero.mp4" type="video/mp4" />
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
              Engineering Insights &amp; Case Studies
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', color: '#ffffff', marginBottom: '20px', fontWeight: 800 }}>
              Our <span style={{ color: 'var(--color-brand-yellow)' }}>Blog</span> &amp; Knowledge Hub
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.15rem', lineHeight: 1.8 }}>
              Real-world architectural deep dives, production benchmarks, and software engineering playbooks written by senior specialists at Pakistan&apos;s leading software house.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Filter and Search Bar Section */}
      <section style={{ backgroundColor: 'var(--color-warm-cream, #FFF0D8)', borderBottom: '1px solid var(--border-color)', padding: '30px 0' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            {/* Category Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '24px',
                      border: isActive ? '1px solid var(--color-brand-red)' : '1px solid var(--color-border)',
                      backgroundColor: isActive ? 'var(--color-brand-red)' : 'var(--color-warm-cream-light)',
                      color: isActive ? '#ffffff' : 'var(--color-deep-black)',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'var(--transition)',
                      boxShadow: isActive ? 'var(--shadow-primary)' : 'none',
                    }}
                  >
                    <span style={{ color: isActive ? 'var(--color-brand-yellow)' : 'var(--color-brand-red)', display: 'inline-flex' }}>
                      {getCatIcon(cat.id)}
                    </span>
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Keyword Search Input */}
            <div className="input-icon" style={{ minWidth: '260px', maxWidth: '320px' }}>
              <Search size={16} strokeWidth={2} aria-hidden="true" />
              <input
                type="text"
                aria-label="Search articles by keyword"
                placeholder="Search articles by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ borderRadius: '20px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid Section */}
      <section className="blog-grid-section" style={{ padding: '70px 0 90px', backgroundColor: 'var(--color-soft-beige, #F8E2C5)' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--primary-dark)', margin: 0, fontWeight: 700 }}>
                {selectedCategory === 'all' ? 'All Published Articles' : `${categories.find((c) => c.id === selectedCategory)?.label}`}
              </h2>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', margin: '4px 0 0' }}>
                Showing {filteredPosts.length} in-depth technical guides
              </p>
            </div>
            {selectedCategory !== 'all' || searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Reset filters
              </button>
            ) : null}
          </div>

          {filteredPosts.length === 0 ? (
            <div
              style={{
                backgroundColor: 'var(--color-warm-cream, #FFF0D8)',
                padding: '60px 30px',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <Search size={36} style={{ color: 'var(--color-text-muted)', margin: '0 auto 16px' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.4rem', color: 'var(--dark)', marginBottom: '8px' }}>No matching articles found</h3>
              <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
                Try adjusting your search keyword or selecting a different category.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                View All Articles
              </button>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                gap: '35px',
              }}
            >
              {filteredPosts.map((post) => {
                const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <article
                    key={post.slug}
                    className="blog-card"
                    style={{
                      backgroundColor: 'var(--color-soft-beige, #F8E2C5)',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-md)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease',
                      position: 'relative',
                    }}
                  >
                    <div>
                      {/* Image Container with Hover Zoom */}
                      <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
                        <div style={{ height: '230px', overflow: 'hidden', position: 'relative' }}>
                          <img
                            src={post.coverImage.url}
                            alt={post.coverImage.alt || post.title}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transition: 'transform 0.5s ease',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              top: '14px',
                              left: '14px',
                              backgroundColor: 'rgba(17, 17, 17, 0.88)',
                              backdropFilter: 'blur(4px)',
                              color: 'var(--color-brand-yellow)',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              padding: '4px 10px',
                              borderRadius: '12px',
                              letterSpacing: '0.5px',
                              textTransform: 'uppercase',
                            }}
                          >
                            {post.categoryLabel}
                          </span>
                        </div>
                      </Link>

                      {/* Card Content */}
                      <div style={{ padding: '26px' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            color: 'var(--text-light)',
                            fontSize: '0.84rem',
                            marginBottom: '12px',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            <Calendar size={14} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
                            {formattedDate}
                          </span>
                          <span>•</span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            <Clock size={14} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
                            {post.readTimeInMinutes} min read
                          </span>
                        </div>

                        <h3 style={{ fontSize: '1.25rem', color: 'var(--dark)', marginBottom: '12px', lineHeight: 1.45, fontWeight: 700 }}>
                          <Link href={`/blog/${post.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                            {post.title}
                          </Link>
                        </h3>

                        <p
                          style={{
                            color: 'var(--text-light)',
                            fontSize: '0.92rem',
                            lineHeight: 1.65,
                            marginBottom: '18px',
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {post.excerpt}
                        </p>

                        {/* Author Micro Profile */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '14px', borderTop: '1px solid var(--color-border)' }}>
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--dark)' }}>{post.author.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>{post.author.role}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA Button */}
                    <div style={{ padding: '0 26px 24px' }}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="btn-outline"
                        style={{
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          width: '100%',
                          textAlign: 'center',
                          padding: '10px 18px',
                          borderRadius: '8px',
                          fontWeight: 700,
                          fontSize: '0.92rem',
                          backgroundColor: 'var(--color-soft-beige, #F8E2C5)',
                        }}
                      >
                        <span>Read Full Article</span>
                        <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Consultation Banner */}
      <section
        className="cta-section"
        style={{
          padding: '80px 0',
          background: 'var(--gradient-dark)',
          color: '#ffffff',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px' }}>
          <span style={{ color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>
            Innovate with Pakistan&apos;s Best Software House
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', margin: '14px 0 18px', color: '#ffffff' }}>
            Have a Technical Project or Vision to Discuss?
          </h2>
          <p style={{ margin: '0 auto 30px', color: 'var(--border-color)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Our engineering leaders in Islamabad are available to review your system requirements and provide a detailed implementation roadmap.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '14px 32px' }}>
              <MessageSquare size={18} strokeWidth={2} aria-hidden="true" />
              <span>Request Technical Consultation</span>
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
