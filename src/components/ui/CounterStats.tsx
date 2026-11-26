'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Award, Globe, CheckCheck, Smile } from 'lucide-react';

interface StatProps {
  value: string;
  label: string;
  icon?: string;
}

const getStatIcon = (label: string, icon?: string) => {
  const key = `${label} ${icon || ''}`.toLowerCase();
  if (key.includes('experience') || key.includes('award')) return <Award size={30} strokeWidth={1.75} aria-hidden="true" />;
  if (key.includes('client') || key.includes('globe')) return <Globe size={30} strokeWidth={1.75} aria-hidden="true" />;
  if (key.includes('project') || key.includes('check')) return <CheckCheck size={30} strokeWidth={1.75} aria-hidden="true" />;
  return <Smile size={30} strokeWidth={1.75} aria-hidden="true" />;
};

function parseStatValue(raw: string): { target: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: raw };
  return { target: parseInt(match[1], 10), suffix: match[2] };
}

const AnimatedNumber: React.FC<{ value: string; active: boolean }> = ({ value, active }) => {
  const { target, suffix } = parseStatValue(value);
  const [display, setDisplay] = useState<number>(target);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!active || hasRunRef.current || target === 0) return;
    hasRunRef.current = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
};

export const CounterStats: React.FC<{ stats: StatProps[] }> = ({ stats }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="stats"
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '24px',
      }}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className="stat-card"
          style={{
            background: 'var(--color-surface)',
            padding: '32px 20px',
            borderRadius: 'var(--radius-card)',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--color-border)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              backgroundColor: 'rgba(227, 6, 19, 0.1)',
              color: 'var(--color-brand-red)',
              marginBottom: '14px',
            }}
          >
            {getStatIcon(stat.label, stat.icon)}
          </div>
          <div
            className="counter"
            style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: 'var(--color-deep-black)',
              lineHeight: 1.1,
              marginBottom: '8px',
            }}
          >
            <AnimatedNumber value={stat.value} active={inView} />
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', fontWeight: 700 }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CounterStats;
