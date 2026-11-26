'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Home,
  Info,
  Settings,
  Briefcase,
  BookOpen,
  Image as ImageIcon,
  UserCheck,
  Mail,
  Phone,
  Menu,
  X,
} from 'lucide-react';
import { companyInfo, navLinks } from '@/data/siteData';
import CompanyLogo from '@/components/ui/CompanyLogo';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

const getNavIcon = (href: string) => {
  switch (href) {
    case '/':
      return <Home size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/about':
      return <Info size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/services':
      return <Settings size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/portfolio':
      return <Briefcase size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/blog':
      return <BookOpen size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/gallery':
      return <ImageIcon size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/careers':
      return <UserCheck size={16} strokeWidth={1.9} aria-hidden="true" />;
    case '/contact':
      return <Mail size={16} strokeWidth={1.9} aria-hidden="true" />;
    default:
      return null;
  }
};

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar" aria-label="Main Navigation">
      <div className="container">
        <div className="navbar-content">
          {/* Official Company Logo */}
          <Link
            href="/"
            className="logo-container"
            onClick={closeMobileMenu}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', flexShrink: 0 }}
            aria-label="ZYPHORA SATTAR Tech Solutions - Home"
          >
            <CompanyLogo
              variant="light"
              width={190}
              height={50}
              priority
              alt="ZYPHORA SATTAR Tech Solutions - Official Logo"
            />
          </Link>

          {/* Desktop Navigation Menu */}
          <ul className="nav-menu" id="navMenu">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={isActive ? 'active' : ''}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {getNavIcon(link.href)}
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Action CTAs */}
          <div className="nav-buttons">
            <a
              href={`tel:${companyInfo.phone}`}
              className="btn-call"
              aria-label={`Call us at ${companyInfo.phoneDisplay}`}
            >
              <Phone size={16} strokeWidth={2} aria-hidden="true" />
              <span>Call Us</span>
            </a>
            <a
              href={companyInfo.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ padding: '10px 18px', minHeight: '40px', fontSize: '0.88rem' }}
              aria-label="Chat with us on WhatsApp"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="mobile-menu-btn"
            id="mobileMenuBtn"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileMenuContainer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>

          {/* Responsive Mobile Menu Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="mobile-menu-container active"
                id="mobileMenuContainer"
                initial={prefersReduced ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.2, ease: 'easeOut' }}
              >
                <div
                  style={{
                    marginBottom: '16px',
                    paddingBottom: '12px',
                    borderBottom: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <CompanyLogo variant="light" width={170} height={44} />
                  <button
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close menu"
                    style={{
                      background: 'var(--color-soft-beige)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px',
                      width: '36px',
                      height: '36px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: 'var(--color-deep-black)',
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                <ul className="nav-menu">
                  {navLinks.map((link) => {
                    const isActive =
                      link.href === '/'
                        ? pathname === '/'
                        : pathname === link.href || pathname.startsWith(`${link.href}/`);
                    return (
                      <li key={`mobile-${link.href}`}>
                        <Link
                          href={link.href}
                          className={isActive ? 'active' : ''}
                          onClick={closeMobileMenu}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          {getNavIcon(link.href)}
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div
                  className="nav-buttons"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    marginTop: '18px',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--color-border)',
                  }}
                >
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="btn-call"
                    onClick={closeMobileMenu}
                    style={{ width: '100%', justifyContent: 'center', minHeight: '44px' }}
                  >
                    <Phone size={16} strokeWidth={2} aria-hidden="true" />
                    <span>Call Us ({companyInfo.phoneDisplay})</span>
                  </a>
                  <a
                    href={companyInfo.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                    onClick={closeMobileMenu}
                    style={{ width: '100%', justifyContent: 'center', minHeight: '44px' }}
                  >
                    <WhatsAppIcon size={16} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
