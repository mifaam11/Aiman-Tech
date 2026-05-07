
import React from 'react';
import { Service, DigitalProduct, JobAlert, BlogPost, PortfolioItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'pan-apply',
    title: 'PAN Card Apply',
    description: 'Apply for a new Permanent Account Number or correction in existing data with fast processing.',
    icon: 'credit-card',
    category: 'government'
  },
  {
    id: 'passport-apply',
    title: 'Passport Apply',
    description: 'Fresh passport applications, renewals, and Tatkaal services handled with expert guidance.',
    icon: 'file-text',
    category: 'government'
  },
  {
    id: 'aadhar-print',
    title: 'Aadhar Card Print',
    description: 'High-quality PVC Aadhar card printing and e-Aadhar downloads from official portals.',
    icon: 'printer',
    category: 'government'
  },
  {
    id: 'photo-print',
    title: 'Passport Photo Print',
    description: 'Instant passport size photograph printing with professional lighting and editing.',
    icon: 'camera',
    category: 'general'
  },
  {
    id: 'photocopy',
    title: 'Photocopy & Scanning',
    description: 'Black & white and color photocopying, along with high-resolution document scanning.',
    icon: 'copy',
    category: 'general'
  },
  {
    id: 'lamination',
    title: 'Lamination Services',
    description: 'Preserve your important documents with high-quality heat-sealed lamination.',
    icon: 'shield',
    category: 'general'
  },
  {
    id: 'govt-job-form',
    title: 'Govt Job Form Apply',
    description: 'Hassle-free application for all Central and State government job vacancies.',
    icon: 'briefcase',
    category: 'government'
  },
  {
    id: 'govt-scheme-form',
    title: 'Govt Schemes Apply',
    description: 'Assistance in applying for various welfare schemes, scholarships, and grants.',
    icon: 'users',
    category: 'government'
  }
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: 'habit-tracker',
    title: 'Minimalist Habit Tracker',
    price: 499,
    description: 'Track your daily routines and achieve your goals with our aesthetic PDF tracker.',
    image: 'https://picsum.photos/seed/habit/400/300'
  },
  {
    id: 'resume-template',
    title: 'Pro Resume Template',
    price: 999,
    description: 'ATS-friendly modern resume template designed for top-tier tech roles.',
    image: 'https://picsum.photos/seed/resume/400/300'
  },
  {
    id: 'expense-sheet',
    title: 'Budget & Expense Tracker',
    price: 749,
    description: 'Simple Excel/Sheets template to manage your monthly finances like a pro.',
    image: 'https://picsum.photos/seed/budget/400/300'
  }
];

export const JOB_ALERTS: JobAlert[] = [
  {
    id: 'alert-1',
    title: 'SSC CGL 2024 Notification',
    date: 'Oct 24, 2023',
    type: 'job',
    description: 'Staff Selection Commission announces 17,000+ vacancies for Combined Graduate Level.',
    link: '#'
  },
  {
    id: 'alert-2',
    title: 'PM Kisan 18th Installment',
    date: 'Oct 20, 2023',
    type: 'scheme',
    description: 'Check your eligibility and status for the upcoming installment of PM Kisan Samman Nidhi.',
    link: '#'
  },
  {
    id: 'alert-3',
    title: 'Railway RPF Recruitment',
    date: 'Oct 15, 2023',
    type: 'job',
    description: 'Massive openings for Constable and SI in Railway Protection Force.',
    link: '#'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Top 5 Digital Tools for Small Business',
    excerpt: 'Learn how to streamline your workflow using modern software tools...',
    date: 'Oct 12, 2023',
    author: 'Amina Tech Team',
    image: 'https://picsum.photos/seed/blog1/600/400'
  },
  {
    id: 'blog-2',
    title: 'Guide to Applying for PM-Awas Yojana',
    excerpt: 'Step by step instructions on how to secure your dream home under the scheme...',
    date: 'Oct 05, 2023',
    author: 'Scheme Expert',
    image: 'https://picsum.photos/seed/blog2/600/400'
  },
  {
    id: 'blog-3',
    title: 'Modernizing Your Freelance Business',
    excerpt: 'Effective strategies to scale your services and build a global client base...',
    date: 'Sep 28, 2023',
    author: 'Amina Tech Team',
    image: 'https://picsum.photos/seed/blog3/600/400'
  }
];

export const FIVERR_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Corporate Portfolio Site',
    category: 'Web Development',
    description: 'A React-based portfolio for a leading architectural firm.',
    image: 'https://picsum.photos/seed/web1/400/300'
  },
  {
    id: 'port-2',
    title: 'Hindi-English Data Entry',
    category: 'Typing Services',
    description: 'High-accuracy digitization of bilingual manuscripts.',
    image: 'https://picsum.photos/seed/typing1/400/300'
  },
  {
    id: 'port-3',
    title: 'E-commerce UI Design',
    category: 'Web Development',
    description: 'Clean and modern landing page for a fashion boutique.',
    image: 'https://picsum.photos/seed/web2/400/300'
  }
];

export const Icons = {
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  ShoppingCart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  )
};
