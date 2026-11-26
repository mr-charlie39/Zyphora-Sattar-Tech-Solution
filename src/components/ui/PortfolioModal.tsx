'use client';

import React, { useEffect } from 'react';
import { X, Rocket } from 'lucide-react';
import { PortfolioProject } from '@/types';

interface PortfolioModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal active"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.88)',
        backdropFilter: 'blur(6px)',
        zIndex: 100000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: '800px',
          width: '100%',
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(17, 17, 17, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            color: '#fff',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <X size={18} />
        </button>

        <div style={{ position: 'relative', height: '320px', width: '100%', backgroundColor: 'var(--color-soft-beige)' }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              left: '20px',
              backgroundColor: 'var(--color-brand-red)',
              color: '#fff',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            {project.categoryLabel}
          </div>
        </div>

        <div style={{ padding: '28px', overflowY: 'auto' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-deep-black)', marginBottom: '12px' }}>
            {project.title}
          </h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, fontSize: '1rem', marginBottom: '20px' }}>
            {project.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            {project.client && (
              <div style={{ padding: '12px 16px', background: 'var(--color-warm-cream-light)', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Client</span>
                <strong style={{ color: 'var(--color-deep-black)' }}>{project.client}</strong>
              </div>
            )}
            {project.duration && (
              <div style={{ padding: '12px 16px', background: 'var(--color-warm-cream-light)', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Timeline</span>
                <strong style={{ color: 'var(--color-deep-black)' }}>{project.duration}</strong>
              </div>
            )}
          </div>

          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-deep-black)', marginBottom: '10px' }}>
            Technologies Used
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  backgroundColor: 'rgba(227, 6, 19, 0.1)',
                  color: 'var(--color-brand-red)',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-outline"
              style={{ padding: '10px 20px' }}
            >
              Close
            </button>
            <a
              href="tel:+923359476448"
              className="btn-primary"
              style={{ padding: '10px 22px' }}
            >
              <Rocket size={17} strokeWidth={2} aria-hidden="true" />
              <span>Request Similar Solution</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioModal;
