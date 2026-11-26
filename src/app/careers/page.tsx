'use client';

import React, { useState } from 'react';
import {
  Banknote,
  HeartPulse,
  Laptop,
  GraduationCap,
  Plane,
  Monitor,
  FileText,
  MessageSquare,
  Code2,
  Handshake,
  Gift,
  Briefcase,
  Building2,
  MapPin,
  Clock,
  UserCheck,
  ArrowRight,
  Check,
  UserPlus,
  HelpCircle,
  Mail,
} from 'lucide-react';
import JobApplicationForm from '@/components/forms/JobApplicationForm';
import FAQAccordion from '@/components/ui/FAQAccordion';
import { FadeInSection, HeroMotion } from '@/components/ui/MotionPrimitives';
import { jobPositions } from '@/data/siteData';
import { FAQItem } from '@/types';

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const perks = [
    {
      icon: <Banknote size={28} strokeWidth={1.75} aria-hidden="true" />,
      title: 'Market-Leading Salary',
      desc: 'Top-tier compensation packages with performance bonuses and regular bi-annual reviews.',
    },
    {
      icon: <HeartPulse size={28} strokeWidth={1.75} aria-hidden="true" />,
      title: 'Health & Wellness',
      desc: 'Comprehensive medical coverage for you and your dependents, plus mental health support.',
    },
    {
      icon: <Laptop size={28} strokeWidth={1.75} aria-hidden="true" />,
      title: 'Hybrid & Remote Flexibility',
      desc: 'Flexible working options allowing balance between office collaboration and focus time.',
    },
    {
      icon: <GraduationCap size={28} strokeWidth={1.75} aria-hidden="true" />,
      title: 'Learning & Certification',
      desc: 'Annual stipend for Udemy, Coursera, AWS, and Google Cloud technical certifications.',
    },
    {
      icon: <Plane size={28} strokeWidth={1.75} aria-hidden="true" />,
      title: 'Annual Company Retreats',
      desc: 'Recreational trips across Northern Pakistan, team dinners, gaming tournaments, and hackathons.',
    },
    {
      icon: <Monitor size={28} strokeWidth={1.75} aria-hidden="true" />,
      title: 'Latest Hardware & Tools',
      desc: 'Dual-monitor ergonomic workstations, high-end laptops, and licenses for GitHub Copilot & JetBrains.',
    },
  ];

  const hiringSteps = [
    {
      step: '01',
      title: 'Application Review',
      desc: 'Our hiring team reviews your CV, GitHub, or portfolio within 48 hours.',
      icon: <FileText size={24} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      step: '02',
      title: 'Technical Discussion',
      desc: 'A 45-minute conversation with a senior engineer covering architecture and past projects.',
      icon: <MessageSquare size={24} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      step: '03',
      title: 'Practical Assessment',
      desc: 'A concise take-home coding challenge or live pair programming session.',
      icon: <Code2 size={24} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      step: '04',
      title: 'Offer & Onboarding',
      desc: 'Welcome to Zyphora Sattar! Formal offer letter followed by a structured 2-week orientation.',
      icon: <Handshake size={24} strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  const careersFaq: FAQItem[] = [
    {
      question: 'What is the work culture like at Zyphora Sattar?',
      answer:
        'We operate with a collaborative, engineering-driven mindset. There is minimal bureaucracy, senior engineers mentor newcomers, and we celebrate milestone successes together.',
    },
    {
      question: 'Does Zyphora Sattar hire fresh graduates or interns?',
      answer:
        'Yes! We run quarterly software engineering internship and graduate trainee cohorts for promising candidates passionate about React, Next.js, Flutter, and SEO.',
    },
    {
      question: 'Where is the office located and what are the working hours?',
      answer:
        'Our central development center is located in F-10 Markaz, Islamabad. Standard working hours are Monday to Friday (with alternate Saturdays) from 9:00 AM to 7:00 PM PKT.',
    },
    {
      question: 'Can I apply for multiple open positions?',
      answer:
        'Yes, you can submit your application for the roles that best match your skill set. Our talent team will match you with the most suitable team.',
    },
  ];

  return (
    <>
      {/* Careers Hero */}
      <section className="careers-hero hero" style={{ minHeight: '48vh', display: 'flex', alignItems: 'center' }}>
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
              Build Your Future With Zyphora
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', color: '#ffffff', marginBottom: '18px', fontWeight: 800 }}>
              Join <span style={{ color: 'var(--color-brand-yellow)' }}>Our Team</span>
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'rgba(255, 240, 216, 0.92)', fontSize: '1.12rem', lineHeight: 1.75 }}>
              Join a passionate team working on innovative software, web development, automation, and digital solutions for international clients.
            </p>
          </HeroMotion>
        </div>
      </section>

      {/* Why Join Us / Perks */}
      <section className="why-join-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="section-title">
              <Gift size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Why Work With Us</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              We invest deeply in our people with industry-leading benefits, mentorship, and high-impact international projects.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
            {perks.map((p, i) => (
              <div
                key={i}
                className="benefit-item"
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  padding: '32px 24px',
                  borderRadius: '16px',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ color: 'var(--color-brand-red)', marginBottom: '16px' }}>{p.icon}</div>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '10px' }}>
                  {p.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.93rem', lineHeight: 1.65, margin: 0 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="positions-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="section-title">
              <Briefcase size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Current Open Positions</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Find your next role in Islamabad or remotely. We review applications on a rolling basis.
            </p>
          </FadeInSection>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
            {jobPositions.map((job) => (
              <div
                key={job.id}
                style={{
                  backgroundColor: 'var(--color-warm-cream-light)',
                  borderRadius: '16px',
                  padding: '30px',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.32rem', fontWeight: 800, color: 'var(--color-deep-black)', margin: '0 0 10px 0' }}>
                      {job.title}
                    </h3>
                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '0.86rem' }}>
                      <span style={{ color: 'var(--color-brand-red)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Building2 size={14} aria-hidden="true" />
                        {job.department}
                      </span>
                      <span style={{ color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <MapPin size={14} aria-hidden="true" />
                        {job.location}
                      </span>
                      <span style={{ color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Clock size={14} aria-hidden="true" />
                        {job.type}
                      </span>
                      <span style={{ color: 'var(--color-deep-black)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <UserCheck size={14} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
                        {job.experience}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setSelectedJob(job.title)}
                    style={{ padding: '10px 22px', fontSize: '0.92rem' }}
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>

                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.65, margin: 0 }}>
                  {job.description}
                </p>

                <div>
                  <h4 style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-deep-black)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Key Requirements:
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '8px' }}>
                    {job.requirements.slice(0, 3).map((req, rIdx) => (
                      <li key={rIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-deep-black)', fontSize: '0.88rem' }}>
                        <Check size={15} style={{ color: '#059669', flexShrink: 0 }} aria-hidden="true" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setSelectedJob('General Talent Application')}
              style={{ padding: '12px 28px', fontSize: '1rem' }}
            >
              <UserPlus size={18} strokeWidth={2} aria-hidden="true" />
              <span>Submit General Application</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="process-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="section-title">
              <UserCheck size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Our Hiring Process</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Transparent, respectful of your time, and designed to evaluate real-world engineering capability.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {hiringSteps.map((st) => (
              <div
                key={st.step}
                style={{
                  backgroundColor: 'var(--color-soft-beige)',
                  padding: '30px 24px',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  style={{
                    color: 'var(--color-brand-red)',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  {st.icon}
                  <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'rgba(17, 17, 17, 0.2)' }}>{st.step}</span>
                </div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '8px' }}>
                  {st.title}
                </h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Testimonials */}
      <section className="testimonials-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-soft-beige)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">
              <MessageSquare size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>What Our Engineers Say</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Hear directly from the software engineers and designers who shape our products daily.
            </p>
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '28px' }}>
            {[
              {
                name: 'Ahmad',
                role: 'Lead Backend Developer',
                image: '/Ahmad.png',
                quote:
                  'Working at Zyphora Sattar has elevated my engineering skills ten-fold. We solve difficult distributed systems problems and have the freedom to propose architectural innovations.',
              },
              {
                name: 'Bakhtawar',
                role: 'SEO & Growth Strategist',
                image: '/Bakhtawar.png',
                quote:
                  'The supportive culture here is unmatched. From day one, I was entrusted with international campaigns and received all the tools and resources needed to win.',
              },
              {
                name: 'Ihtesham',
                role: 'Mobile App Developer',
                image: '/ihtesham.png',
                quote:
                  'Building Flutter applications for 50,000+ active international users with a passionate team is deeply satisfying. Management genuinely cares about engineer happiness.',
              },
            ].map((t, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-warm-cream-light)',
                  padding: '28px',
                  borderRadius: '16px',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <img
                    src={t.image}
                    alt={t.name}
                    style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-brand-yellow)' }}
                  />
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-deep-black)' }}>
                      {t.name}
                    </h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-brand-red)', fontWeight: 700 }}>{t.role}</span>
                  </div>
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text-muted)', lineHeight: 1.7, margin: 0, fontSize: '0.95rem' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers FAQ */}
      <section className="faq-section" style={{ padding: '80px 0', backgroundColor: 'var(--color-warm-cream)' }}>
        <div className="container">
          <FadeInSection style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 className="section-title">
              <HelpCircle size={26} strokeWidth={1.9} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
              <span>Careers FAQ</span>
            </h2>
            <p style={{ maxWidth: '750px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Common questions regarding our interview process, remote policies, and working arrangements.
            </p>
          </FadeInSection>

          <FAQAccordion items={careersFaq} />
        </div>
      </section>

      {/* CTA */}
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
            Didn&apos;t Find the Right Role?
          </h2>
          <p style={{ maxWidth: '650px', margin: '0 auto 30px', color: 'rgba(255, 240, 216, 0.88)', fontSize: '1.08rem', lineHeight: 1.7 }}>
            We are always interested in connecting with extraordinary talent. Send us your resume and tell us how you can contribute.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setSelectedJob('General Talent Application')}
            style={{ padding: '14px 28px' }}
          >
            <Mail size={18} strokeWidth={2} aria-hidden="true" />
            <span>Send General Application</span>
          </button>
        </div>
      </section>

      {selectedJob && (
        <JobApplicationForm positionTitle={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </>
  );
}
