export interface Chapter {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  id: number;
  emoji: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  stars: number;
  text: string;
  author: string;
  role: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
  tag: string;
}
