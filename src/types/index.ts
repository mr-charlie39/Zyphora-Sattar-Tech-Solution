export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  address: string;
  city: string;
  country: string;
  hours: string;
  socials: {
    instagram: string;
    facebook: string;
    whatsapp: string;
    linkedin: string;
    tiktok: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  badge?: string;
  image?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  education?: string;
  email?: string;
  phone?: string;
  skills?: string[];
  projects?: string[];
  social?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'web' | 'mobile' | 'seo' | 'uiux' | 'ecommerce';
  categoryLabel: string;
  image: string;
  description: string;
  tags: string[];
  client?: string;
  duration?: string;
  liveUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'office' | 'team' | 'events' | 'workspaces';
  image: string;
  description: string;
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: 'Full-time' | 'Part-time' | 'Remote' | 'Hybrid';
  location: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  image?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  price: string;
  period: string;
  description: string;
  features: { text: string; included: boolean }[];
  ctaText: string;
}

export interface HashnodePost {
  title: string;
  subtitle?: string;
  url: string;
  publishedAt: string;
  coverImage?: {
    url: string;
  };
  readTimeInMinutes?: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: 'web' | 'mobile' | 'seo' | 'uiux' | 'ai' | 'cloud';
  categoryLabel: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTimeInMinutes: number;
  coverImage: {
    url: string;
    alt?: string;
  };
  tags: string[];
  excerpt: string;
  url?: string;
  content: {
    introduction: string;
    sections: {
      heading: string;
      paragraphs: string[];
      codeSnippet?: {
        language: string;
        code: string;
      };
      keyTakeaway?: string;
    }[];
    conclusion: string;
  };
}
