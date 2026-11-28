'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export type BrandSectionVariant = 'flowing-gold' | 'geometric-ribbons' | 'asymmetric-waves';

export interface BrandSectionCTA {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  icon?: React.ReactNode;
}

export interface BrandSectionProps {
  variant: BrandSectionVariant;
  id?: string;
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  heading: React.ReactNode;
  description: React.ReactNode;
  features?: { icon?: React.ReactNode; text: string }[];
  primaryCta?: BrandSectionCTA;
  secondaryCta?: BrandSectionCTA;
  mediaSlot?: React.ReactNode;
  className?: string;
}

const renderCtaButton = (cta: BrandSectionCTA, className: string, style?: React.CSSProperties) => {
  const content = (
    <>
      {cta.icon}
      <span>{cta.label}</span>
    </>
  );

  if (cta.onClick && !cta.href) {
    return (
      <button type="button" onClick={cta.onClick} className={className} style={style}>
        {content}
      </button>
    );
  }

  if (cta.external && cta.href) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {content}
      </a>
    );
  }

  return (
    <Link href={cta.href || '/contact'} className={className} style={style}>
      {content}
    </Link>
  );
};

export const BrandSection: React.FC<BrandSectionProps> = ({
  variant,
  id,
  eyebrow,
  eyebrowIcon,
  heading,
  description,
  features,
  primaryCta,
  secondaryCta,
  mediaSlot,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const isCrimsonBg = variant === 'geometric-ribbons';
  const isRightContent = variant === 'flowing-gold' || variant === 'asymmetric-waves';

  const contentBlock = (
    <motion.div
      className={`brand-section-content brand-content-${variant}`}
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {eyebrow && (
        <div className={`brand-section-eyebrow ${isCrimsonBg ? 'eyebrow-on-red' : 'eyebrow-on-gold'}`}>
          {eyebrowIcon}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className={`brand-section-heading ${isCrimsonBg ? 'heading-on-red' : 'heading-on-gold'}`}>
        {heading}
      </h2>

      <div className={`brand-section-desc ${isCrimsonBg ? 'desc-on-red' : 'desc-on-gold'}`}>
        {description}
      </div>

      {features && features.length > 0 && (
        <ul className="brand-section-features">
          {features.map((feat, idx) => (
            <li key={idx} className={isCrimsonBg ? 'feat-on-red' : 'feat-on-gold'}>
              <span className="brand-feat-icon" aria-hidden="true">
                {feat.icon || <CheckCircle2 size={17} strokeWidth={2.2} />}
              </span>
              <span>{feat.text}</span>
            </li>
          ))}
        </ul>
      )}

      {(primaryCta || secondaryCta) && (
        <div className="brand-section-actions">
          {primaryCta &&
            renderCtaButton(
              primaryCta,
              isCrimsonBg ? 'btn-secondary' : 'btn-primary'
            )}
          {secondaryCta &&
            renderCtaButton(
              secondaryCta,
              isCrimsonBg ? 'btn-outline-light' : 'btn-outline-dark'
            )}
        </div>
      )}
    </motion.div>
  );

  const mediaBlock = mediaSlot ? (
    <motion.div
      className="brand-section-media"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {mediaSlot}
    </motion.div>
  ) : (
    <div className="brand-section-spacer" aria-hidden="true" />
  );

  return (
    <section
      id={id}
      className={`brand-section brand-variant-${variant} ${className}`.trim()}
    >
      {/* Decorative Vector Composition Layer */}
      <div className="brand-section-art" aria-hidden="true">
        {variant === 'flowing-gold' && (
          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="none"
            className="brand-art-svg"
          >
            <defs>
              <linearGradient id="t1-crimson" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9E030C" />
                <stop offset="55%" stopColor="#E30613" />
                <stop offset="100%" stopColor="#C20510" />
              </linearGradient>
              <linearGradient id="t1-ribbon-orange" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#F4C20D" />
              </linearGradient>
            </defs>
            {/* Base Brand Yellow right surface */}
            <rect width="1440" height="540" fill="#F4C20D" />
            {/* Sweeping Crimson/Red base from left */}
            <path
              d="M0,0 L760,0 C640,145 580,220 695,360 C770,450 660,505 560,540 L0,540 Z"
              fill="url(#t1-crimson)"
            />
            {/* Layered Orange-Gold flowing ribbon */}
            <path
              d="M0,65 C210,15 390,140 535,235 C660,315 730,275 860,180 C750,320 620,415 415,360 C235,310 110,410 0,485 Z"
              fill="url(#t1-ribbon-orange)"
              opacity="0.92"
            />
            {/* Secondary Crimson sweeping ribbon */}
            <path
              d="M0,210 C180,155 340,260 510,335 C630,388 765,335 845,255 C760,395 620,480 435,445 C255,410 120,475 0,540 Z"
              fill="#B8040F"
              opacity="0.88"
            />
            {/* Bright Yellow highlight arc */}
            <path
              d="M110,540 C260,445 430,455 615,395 C725,360 805,280 875,205 C810,330 700,455 520,540 Z"
              fill="#F4C20D"
              opacity="0.72"
            />
          </svg>
        )}

        {variant === 'geometric-ribbons' && (
          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="none"
            className="brand-art-svg"
          >
            <defs>
              <linearGradient id="t2-crimson-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9E030C" />
                <stop offset="55%" stopColor="#E30613" />
                <stop offset="100%" stopColor="#B8040F" />
              </linearGradient>
              <linearGradient id="t2-gold-band" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F4C20D" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
            {/* Dominant Crimson/Red background */}
            <rect width="1440" height="540" fill="url(#t2-crimson-bg)" />
            {/* Restrained dark-red geometric facet */}
            <polygon points="860,0 1440,0 1440,540 660,540" fill="#8A030A" opacity="0.55" />
            {/* Primary diagonal golden-yellow ribbon */}
            <polygon points="990,0 1220,0 890,540 660,540" fill="url(#t2-gold-band)" />
            {/* Secondary sharp golden geometric band */}
            <polygon points="1265,0 1440,0 1440,220 1070,540 935,540" fill="#F4C20D" opacity="0.9" />
            {/* Angular crimson/black accent cut for depth */}
            <polygon points="1440,180 1440,540 1120,540" fill="#111111" opacity="0.22" />
            {/* Thin crisp Warm Cream geometric highlight line */}
            <polygon points="965,0 980,0 650,540 635,540" fill="#FFF0D8" opacity="0.35" />
          </svg>
        )}

        {variant === 'asymmetric-waves' && (
          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="none"
            className="brand-art-svg"
          >
            <defs>
              <linearGradient id="t3-red-wave" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8A030A" />
                <stop offset="50%" stopColor="#E30613" />
                <stop offset="100%" stopColor="#C20510" />
              </linearGradient>
            </defs>
            {/* Base Golden-Yellow right-side content surface */}
            <rect width="1440" height="540" fill="#F4C20D" />
            {/* Upper-left subtle warm gold depth */}
            <path
              d="M0,0 L560,0 C420,115 310,235 0,295 Z"
              fill="#D97706"
              opacity="0.32"
            />
            {/* Pronounced lower-left & left rising Crimson Wave 1 */}
            <path
              d="M0,120 C190,145 340,260 520,340 C705,422 895,405 1090,540 L0,540 Z"
              fill="url(#t3-red-wave)"
            />
            {/* Layered lower-left Deep Crimson Wave 2 */}
            <path
              d="M0,255 C165,245 320,350 495,420 C650,482 785,480 915,540 L0,540 Z"
              fill="#9E030C"
              opacity="0.92"
            />
            {/* Restrained Yellow accent wave curve */}
            <path
              d="M0,365 C180,355 345,455 560,515 C645,538 730,538 800,540 L635,540 C445,495 250,405 0,415 Z"
              fill="#F4C20D"
              opacity="0.85"
            />
            {/* Subtle Warm Cream contour stroke */}
            <path
              d="M0,145 C185,170 335,280 510,358 C655,422 805,425 975,540"
              fill="none"
              stroke="#FFF0D8"
              strokeWidth="4"
              opacity="0.45"
            />
          </svg>
        )}
      </div>

      {/* Content Container */}
      <div className="container brand-section-container">
        <div
          className={`brand-section-grid ${
            isRightContent ? 'layout-content-right' : 'layout-content-left'
          }`}
        >
          {isRightContent ? (
            <>
              {mediaBlock}
              {contentBlock}
            </>
          ) : (
            <>
              {contentBlock}
              {mediaBlock}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
