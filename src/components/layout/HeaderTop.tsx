import React from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { companyInfo } from '@/data/siteData';
import {
  InstagramIcon,
  FacebookIcon,
  WhatsAppIcon,
  LinkedInIcon,
  TikTokIcon,
} from '@/components/ui/BrandIcons';

export const HeaderTop: React.FC = () => {
  return (
    <div className="header-top">
      <div className="container">
        <div className="contact-info">
          <span>
            <Phone size={14} strokeWidth={2} style={{ color: 'var(--color-brand-yellow)' }} aria-hidden="true" />
            <a href={`tel:${companyInfo.phone}`}>{companyInfo.phoneDisplay}</a>
          </span>
          <span>
            <Mail size={14} strokeWidth={2} style={{ color: 'var(--color-brand-yellow)' }} aria-hidden="true" />
            <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
          </span>
          <span>
            <Clock size={14} strokeWidth={2} style={{ color: 'var(--color-brand-yellow)' }} aria-hidden="true" />
            <span>{companyInfo.hours}</span>
          </span>
          <span>
            <MapPin size={14} strokeWidth={2} style={{ color: 'var(--color-brand-red)' }} aria-hidden="true" />
            <span>
              {companyInfo.city}, {companyInfo.country}
            </span>
          </span>
        </div>
        <div className="social-header">
          <a
            href={companyInfo.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            aria-label="Instagram"
          >
            <InstagramIcon size={14} />
          </a>
          <a
            href={companyInfo.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
            aria-label="Facebook"
          >
            <FacebookIcon size={14} />
          </a>
          <a
            href={companyInfo.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon size={14} />
          </a>
          <a
            href={companyInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={14} />
          </a>
          <a
            href={companyInfo.socials.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            title="TikTok"
            aria-label="TikTok"
          >
            <TikTokIcon size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
