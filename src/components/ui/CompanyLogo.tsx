'use client';

import React from 'react';
import Image from 'next/image';

export interface CompanyLogoProps {
  /**
   * 'light': Designed for white, warm cream, soft beige, and light surfaces.
   * 'dark': Designed for deep black, dark footer, dark hero, and dark surfaces.
   */
  variant?: 'light' | 'dark';
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  alt?: string;
}

/**
 * Official Centralized Company Logo Component for ZYPHORA SATTAR Tech Solutions
 * Integrates the official Light & Dark approved brand logo assets.
 */
export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  variant = 'light',
  width = 180,
  height = 55,
  className = '',
  style = {},
  priority = false,
  alt = 'ZYPHORA SATTAR Tech Solutions',
}) => {
  const logoSrc = variant === 'dark' ? '/logos/logo-dark.png' : '/logos/logo-light.png';

  return (
    <div
      className={`company-logo-wrapper logo-variant-${variant} ${className}`.trim()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        ...style,
      }}
    >
      <Image
        src={logoSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        style={{
          width: 'auto',
          height: height ? `${height}px` : 'auto',
          maxWidth: width ? `${width}px` : '100%',
          maxHeight: '100%',
          objectFit: 'contain',
          borderRadius: variant === 'dark' ? '8px' : '6px',
        }}
      />
    </div>
  );
};

export default CompanyLogo;
