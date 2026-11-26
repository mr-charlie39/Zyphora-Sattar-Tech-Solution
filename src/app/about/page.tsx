import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  Target,
  Eye,
  Gem,
  Award,
  Handshake,
  Lightbulb,
  Heart,
  Users,
  GraduationCap,
  Mail,
  Phone,
  Building2,
  Briefcase,
} from 'lucide-react';
import CounterStats from '@/components/ui/CounterStats';
import CompanyLogo from '@/components/ui/CompanyLogo';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';
import { LinkedInIcon, GitHubIcon } from '@/components/ui/BrandIcons';
import { teamMembers, heroStats, companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'About Us - ZYPHORA SATTAR | Best Software House in Pakistan',
  description:
    "Discover the story, mission, and leadership behind Zyphora Sattar Tech Solutions, Pakistan's premier software development company delivering digital excellence worldwide.",
};

export default function AboutPage() {
  return (
    <>
      {/* About Hero Section */}
      <section className="about-hero hero" style={{ minHeight: '48vh', display: 'flex', alignItems: 'center' }}>
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/AboutHero.mp4" type="video/mp4" />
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
              Pioneering Excellence Since 2020
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', color: '#ffffff', marginBottom: '18px', fontWeight: 800 }}>
              About <span style={{ color: 'var(--color-brand-yellow)' }}>ZYPHORA SATTAR</span>
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.12rem', lineHeight: 1.75 }}>
              Pakistan&apos;s leading software development and IT solutions company, dedicated to transforming global
              enterprises through bespoke engineering and digital innovation.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ marginBottom: '16px' }}>
                <CompanyLogo variant="light" width={220} height={55} alt="ZYPHORA SATTAR Tech Solutions - Official Light Logo" />
              </div>
              <span style={{ color: 'var(--color-brand-red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.88rem' }}>
                Our Foundation
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.35rem)', fontWeight: 800, color: 'var(--color-deep-black)', margin: '10px 0 20px' }}>
                The Story Behind Pakistan&apos;s Best Software House
              </h2>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.03rem', marginBottom: '16px' }}>
                Founded in Islamabad with a bold vision to elevate Pakistan&apos;s IT footprint on the global stage,
                <strong> ZYPHORA SATTAR Tech Solutions</strong> has rapidly grown into an award-winning technology
                powerhouse trusted by over 40 enterprise clients across North America, the UK, UAE, and Pakistan.
              </p>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.03rem', marginBottom: '24px' }}>
                From high-security FinTech web portals and scalable mobile applications to cutting-edge AI workflow
                automation and technical SEO mastery, we treat every client project as our own enterprise asset.
              </p>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={20} style={{ color: '#059669' }} aria-hidden="true" />
                  <span style={{ fontWeight: 700, color: 'var(--color-deep-black)' }}>100% In-House Engineers</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={20} style={{ color: '#059669' }} aria-hidden="true" />
                  <span style={{ fontWeight: 700, color: 'var(--color-deep-black)' }}>Zero Outsourcing Compromise</span>
                </div>
              </div>
            </div>

            <div>
              <div
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '5px solid var(--color-soft-beige)',
                }}
              >
                <img
                  src="/story.jpeg"
                  alt="Zyphora Sattar Tech Solution Office Story"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div
              style={{
                backgroundColor: 'var(--color-warm-cream-light)',
                padding: '38px',
                borderRadius: '16px',
                boxShadow: 'var(--shadow-md)',
                borderLeft: '5px solid var(--color-brand-red)',
              }}
            >
              <div style={{ color: 'var(--color-brand-red)', marginBottom: '16px' }}>
                <Target size={34} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '12px' }}>
                Our Mission
              </h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.75, fontSize: '1rem', margin: 0 }}>
                To empower startups, mid-market enterprises, and global brands by engineering robust, beautiful, and
                high-performance digital solutions that deliver tangible business ROI and sustainable competitive advantage.
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--color-warm-cream-light)',
                padding: '38px',
                borderRadius: '16px',
                boxShadow: 'var(--shadow-md)',
                borderLeft: '5px solid var(--color-brand-yellow)',
              }}
            >
              <div style={{ color: 'var(--color-brand-red)', marginBottom: '16px' }}>
                <Eye size={34} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '12px' }}>
                Our Vision
              </h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.75, fontSize: '1rem', margin: 0 }}>
                To be recognized worldwide as Pakistan&apos;s foremost benchmark in technology innovation, renowned for
                unmatched software craftsmanship, ethical partnerships, and nurturing top-tier engineering talent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="values-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <Gem size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Core Values</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              The foundational principles guiding every line of code we write and every client relationship we foster.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              {
                icon: <Award size={30} strokeWidth={1.75} aria-hidden="true" />,
                title: 'Technical Excellence',
                desc: 'We adhere to clean code, microservices architecture, and rigorous automated testing.',
              },
              {
                icon: <Handshake size={30} strokeWidth={1.75} aria-hidden="true" />,
                title: 'Transparent Integrity',
                desc: 'Open communication, honest timelines, transparent billing, and zero hidden surprises.',
              },
              {
                icon: <Lightbulb size={30} strokeWidth={1.75} aria-hidden="true" />,
                title: 'Continuous Innovation',
                desc: 'Always adopting the latest proven frameworks, AI tools, and high-performance paradigms.',
              },
              {
                icon: <Heart size={30} strokeWidth={1.75} aria-hidden="true" />,
                title: 'Client Centricity',
                desc: 'Your business growth is our ultimate metric. We succeed only when your product wins.',
              },
            ].map((val, idx) => (
              <div
                key={idx}
                className="benefit-item"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  padding: '34px 24px',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  textAlign: 'center',
                }}
              >
                <div style={{ color: 'var(--color-brand-red)', marginBottom: '16px', display: 'inline-flex' }}>
                  {val.icon}
                </div>
                <h4 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '10px' }}>
                  {val.title}
                </h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem', lineHeight: 1.6, margin: 0 }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & CEO Bio */}
      <section className="leadership-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'center',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '5px solid var(--color-brand-yellow)',
                }}
              >
                <img
                  src="/ceo.png"
                  alt="Abdul Sattar Mehsud - Founder and CEO"
                  style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--color-brand-red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.88rem' }}>
                Executive Leadership
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.35rem)', fontWeight: 800, color: 'var(--color-deep-black)', margin: '8px 0 10px' }}>
                Abdul Sattar Mehsud
              </h2>
              <div style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: '18px' }}>
                Founder &amp; Chief Executive Officer
              </div>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.03rem', marginBottom: '16px' }}>
                Under the strategic guidance of Abdul Sattar Mehsud, Zyphora Sattar Tech Solutions has established itself
                as a vanguard in Pakistan&apos;s digital revolution. With deep expertise across software architecture,
                cross-border business development, and agile project delivery, he has championed an engineering-first culture.
              </p>
              <p style={{ color: 'var(--color-deep-black)', fontStyle: 'italic', lineHeight: 1.8, fontSize: '1.03rem', marginBottom: '26px', borderLeft: '4px solid var(--color-brand-red)', paddingLeft: '16px' }}>
                &ldquo;Our vision extends beyond building software — we engineer digital infrastructure that empowers
                global clients to outperform their competitors.&rdquo;
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a
                  href={companyInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <LinkedInIcon size={17} />
                  <span>Connect on LinkedIn</span>
                </a>
                <Link href="/contact" className="btn-outline">
                  <Mail size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Message CEO</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Team Grid */}
      <section className="team-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <Users size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>The Minds Behind the Code</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Meet our full roster of senior engineers, mobile developers, UX designers, and digital growth specialists.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="team-card"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  borderRadius: '16px',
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
                      width: '126px',
                      height: '126px',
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
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '4px' }}>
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
                      {member.skills.slice(0, 4).map((s, idx) => (
                        <span
                          key={idx}
                          style={{
                            backgroundColor: 'rgba(227, 6, 19, 0.08)',
                            color: 'var(--color-brand-red)',
                            fontSize: '0.72rem',
                            padding: '3px 8px',
                            borderRadius: '10px',
                            fontWeight: 700,
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', paddingTop: '8px' }}>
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
        </div>
      </section>

      {/* Modern Facilities Section */}
      <section className="facilities-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <Building2 size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Modern Development Facilities</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              State-of-the-art office infrastructure in F-10 Markaz, Islamabad, equipped for collaboration, high security, and hybrid delivery.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '3px solid var(--color-brand-yellow)', backgroundColor: 'var(--color-warm-cream-light)' }}>
              <img
                src="/Our Modern Facilities.jpg"
                alt="Modern Facilities at Zyphora Sattar Tech Solutions"
                style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '22px' }}>
                <h4 style={{ color: 'var(--color-deep-black)', margin: '0 0 6px 0', fontSize: '1.15rem', fontWeight: 800 }}>
                  Ergonomic High-Tech Workspaces
                </h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', margin: 0 }}>
                  High-speed fiber connectivity, dedicated QA testing lab, and dual-display workstations.
                </p>
              </div>
            </div>

            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '3px solid var(--color-brand-yellow)', backgroundColor: 'var(--color-warm-cream-light)' }}>
              <img
                src="/meeting.png"
                alt="Conference Meeting Room at Zyphora Sattar"
                style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '22px' }}>
                <h4 style={{ color: 'var(--color-deep-black)', margin: '0 0 6px 0', fontSize: '1.15rem', fontWeight: 800 }}>
                  Executive Hybrid Conference Room
                </h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', margin: 0 }}>
                  Equipped with HD video conferencing for seamless sprint reviews with North American and European clients.
                </p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '56px' }}>
            <CounterStats stats={heroStats} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: '80px 0',
          background: 'var(--gradient-dark)',
          color: '#ffffff',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', marginBottom: '16px', color: '#ffffff', fontWeight: 800 }}>
            Want to Join Our High-Growth Engineering Team?
          </h2>
          <p style={{ maxWidth: '650px', margin: '0 auto 30px', color: 'rgba(255, 240, 216, 0.88)', fontSize: '1.08rem', lineHeight: 1.7 }}>
            We are always scouting for ambitious developers, designers, and marketers in Islamabad and remotely.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/careers" className="btn-primary" style={{ padding: '14px 28px' }}>
              <Briefcase size={18} strokeWidth={2} aria-hidden="true" />
              <span>View Open Positions</span>
            </Link>
            <Link href="/contact" className="btn-outline-light" style={{ padding: '14px 28px' }}>
              <Mail size={18} strokeWidth={2} aria-hidden="true" />
              <span>Contact Office</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
