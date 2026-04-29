export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Hair' | 'Nails' | 'Skin' | 'Mens' | 'Kids';
  duration: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  category: string;
  alt: string;
}
