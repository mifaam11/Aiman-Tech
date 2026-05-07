
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'government' | 'general' | 'technical';
}

export interface DigitalProduct {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string;
}

export interface JobAlert {
  id: string;
  title: string;
  date: string;
  type: 'job' | 'scheme';
  description: string;
  link: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}
