import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Calendar,
  Clock,
  GraduationCap,
  Lightbulb,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
} from 'lucide-react';
import { WhatsAppIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { HeroMotion } from '@/components/ui/MotionPrimitives';
import { realBlogPosts } from '@/data/blogArticles';
import { companyInfo } from '@/data/siteData';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return realBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = realBlogPosts.find((p) => p.slug === params.slug);
  if (!post) {
    return {
      title: 'Article Not Found - ZYPHORA SATTAR',
    };
  }

  return {
    title: `${post.title} | ZYPHORA SATTAR Tech Solutions`,
    description: post.subtitle || post.excerpt,
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.subtitle,
      url: `https://www.zyphorasattar.com/blog/${post.slug}`,
      type: 'article',
      images: [
        {
          url: post.coverImage.url,
          width: 1200,
          height: 630,
          alt: post.coverImage.alt || post.title,
        },
      ],
    },
  };
}

export default function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const post = realBlogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const relatedPosts = realBlogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="blog-detail-wrapper" style={{ backgroundColor: 'var(--color-warm-cream, #FFF0D8)', minHeight: '100vh', paddingTop: '40px' }}>
      {/* Breadcrumb Navigation */}
      <div className="container" style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px 20px' }}>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-light)', flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
            Blog
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--dark-light)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '300px' }}>
            {post.title}
          </span>
        </nav>
      </div>

      {/* Article Header */}
      <header className="container" style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <span
            style={{
              backgroundColor: 'var(--primary-soft)',
              color: 'var(--primary)',
              fontWeight: 700,
              fontSize: '0.82rem',
              padding: '4px 14px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {post.categoryLabel}
          </span>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={15} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
            {formattedDate}
          </span>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={15} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
            {post.readTimeInMinutes} min read
          </span>
        </div>

        <HeroMotion>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', color: 'var(--color-deep-black)', lineHeight: 1.25, marginBottom: '20px', fontWeight: 800 }}>
            {post.title}
          </h1>

          <p style={{ fontSize: '1.18rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '30px' }}>
            {post.subtitle}
          </p>
        </HeroMotion>

        {/* Author Card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            backgroundColor: 'var(--color-soft-beige)',
            borderRadius: '14px',
            border: '1px solid var(--color-border)',
          }}
        >
          <img
            src={post.author.avatar}
            alt={post.author.name}
            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-brand-yellow)' }}
          />
          <div>
            <div style={{ fontWeight: 700, color: 'var(--color-deep-black)', fontSize: '1.05rem' }}>{post.author.name}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-brand-red)', fontWeight: 700 }}>{post.author.role}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <GraduationCap size={14} aria-hidden="true" />
              <span>University of Gujrat • Zyphora Sattar Tech</span>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Cover Image */}
      <div className="container" style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px 50px' }}>
        <div
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-color)',
            maxHeight: '480px',
          }}
        >
          <img
            src={post.coverImage.url}
            alt={post.coverImage.alt || post.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>

      {/* Main Content Body */}
      <main className="container" style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px 60px' }}>
        {/* Introduction */}
        <div
          style={{
            fontSize: '1.18rem',
            lineHeight: 1.85,
            color: 'var(--dark-light)',
            marginBottom: '40px',
            paddingLeft: '20px',
            borderLeft: '4px solid var(--primary)',
            fontStyle: 'italic',
          }}
        >
          {post.content.introduction}
        </div>

        {/* Dynamic Sections */}
        {post.content.sections.map((section, idx) => (
          <section key={idx} style={{ marginBottom: '45px' }}>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-dark)', marginBottom: '18px', fontWeight: 700 }}>
              {section.heading}
            </h2>

            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx} style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'var(--dark)', marginBottom: '18px' }}>
                {p}
              </p>
            ))}

            {/* Code Snippet Box */}
            {section.codeSnippet && (
              <div
                style={{
                  margin: '24px 0',
                  borderRadius: '12px',
                  backgroundColor: '#0f172a',
                  color: '#e2e8f0',
                  padding: '20px',
                  overflowX: 'auto',
                  fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid #334155',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.78rem', marginBottom: '10px', textTransform: 'uppercase' }}>
                  <span>{section.codeSnippet.language}</span>
                  <span>Zyphora Sattar Reference</span>
                </div>
                <pre style={{ margin: 0 }}>
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            {/* Key Takeaway Highlight Callout */}
            {section.keyTakeaway && (
              <div
                style={{
                  margin: '22px 0',
                  padding: '16px 20px',
                  backgroundColor: 'var(--primary-soft)',
                  borderLeft: '4px solid var(--accent-gold)',
                  borderRadius: '0 10px 10px 0',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <Lightbulb size={20} style={{ color: 'var(--color-brand-red)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--color-deep-black)', fontSize: '0.95rem', display: 'block', marginBottom: '2px' }}>
                    Key Takeaway
                  </strong>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {section.keyTakeaway}
                  </span>
                </div>
              </div>
            )}
          </section>
        ))}

        {/* Conclusion */}
        <section
          style={{
            padding: '30px',
            backgroundColor: 'var(--color-soft-beige, #F8E2C5)',
            borderRadius: '16px',
            border: '1px solid var(--color-border)',
            marginBottom: '40px',
          }}
        >
          <h3 style={{ fontSize: '1.4rem', color: 'var(--color-deep-black)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={20} style={{ color: '#059669' }} aria-hidden="true" />
            <span>Strategic Takeaway</span>
          </h3>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--dark)', margin: 0 }}>
            {post.content.conclusion}
          </p>
        </section>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '40px' }}>
          <span style={{ fontWeight: 600, color: 'var(--dark)', fontSize: '0.9rem', marginRight: '6px' }}>
            Tags:
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: 'var(--light)',
                border: '1px solid var(--border-color)',
                color: 'var(--primary)',
                fontSize: '0.82rem',
                padding: '4px 12px',
                borderRadius: '16px',
                fontWeight: 600,
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Social Share & Back */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '25px',
            borderTop: '1px solid var(--border-color)',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <Link href="/blog" className="btn-outline">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            <span>Back to All Articles</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Share:</span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(post.title + ' - https://www.zyphorasattar.com/blog/' + post.slug)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#25D366',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
              }}
              title="Share on WhatsApp"
              aria-label="Share on WhatsApp"
            >
              <WhatsAppIcon size={17} />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://www.zyphorasattar.com/blog/' + post.slug)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#0077b5',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
              }}
              title="Share on LinkedIn"
              aria-label="Share on LinkedIn"
            >
              <LinkedInIcon size={17} />
            </a>
          </div>
        </div>
      </main>

      {/* In-Article Consultation Banner */}
      <section style={{ background: 'var(--gradient-dark)', color: '#fff', padding: '64px 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <span style={{ color: 'var(--color-brand-yellow)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
            Enterprise Software Excellence
          </span>
          <h2 style={{ fontSize: '2.2rem', color: '#ffffff', margin: '12px 0 16px', fontWeight: 800 }}>
            Ready to Implement This Architecture in Your Next Project?
          </h2>
          <p style={{ color: 'rgba(255, 240, 216, 0.9)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '25px' }}>
            Schedule a free 30-minute discovery call with {post.author.name} and the senior engineering team at Zyphora Sattar Tech Solutions.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ padding: '12px 28px' }}>
              <CalendarCheck size={17} strokeWidth={2} aria-hidden="true" />
              <span>Book Free Consultation</span>
            </Link>
            <a
              href={companyInfo.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '12px 24px' }}
            >
              <WhatsAppIcon size={17} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section style={{ padding: '70px 0', backgroundColor: 'var(--color-soft-beige, #F8E2C5)' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--dark)', marginBottom: '30px', textAlign: 'center' }}>
            Related Insights &amp; Engineering Case Studies
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {relatedPosts.map((related) => (
              <div
                key={related.slug}
                className="blog-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige, #F8E2C5)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ height: '180px', overflow: 'hidden' }}>
                    <img
                      src={related.coverImage.url}
                      alt={related.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: '20px' }}>
                    <span
                      style={{
                        backgroundColor: 'var(--primary-soft)',
                        color: 'var(--primary)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '10px',
                      }}
                    >
                      {related.categoryLabel}
                    </span>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--dark)', margin: '10px 0 8px', lineHeight: 1.4 }}>
                      {related.title}
                    </h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                      {related.subtitle}
                    </p>
                  </div>
                </div>
                <div style={{ padding: '0 20px 20px' }}>
                  <Link
                    href={`/blog/${related.slug}`}
                    style={{
                      color: 'var(--color-brand-red)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span>Read Article</span>
                    <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
