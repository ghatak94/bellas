import { Service, TeamMember, BlogPost, Testimonial, GalleryImage } from './types';

export const SERVICES: Service[] = [
  {
    id: 'h1',
    name: 'Balayage & Highlights',
    description: 'Custom hand-painted color for a natural, sun-kissed look.',
    price: 'From ₹3500',
    category: 'Hair',
    duration: '180 min'
  },
  {
    id: 'h2',
    name: 'Precision Haircut',
    description: 'Professional cut tailored to your face shape and hair type.',
    price: '₹800',
    category: 'Hair',
    duration: '45 min'
  },
  {
    id: 'h3',
    name: 'Global Hair Color',
    description: 'Full head uniform color using premium ammonia-free products.',
    price: 'From ₹2500',
    category: 'Hair',
    duration: '120 min'
  },
  {
    id: 'h4',
    name: 'Keratin Smoothing',
    description: 'Eliminate frizz and add shine with our signature keratin treatment.',
    price: '₹4500',
    category: 'Hair',
    duration: '180 min'
  },
  {
    id: 'n1',
    name: 'Gel Extensions',
    description: 'Durable and beautiful extensions with premium gel polish.',
    price: '₹1800',
    category: 'Nails',
    duration: '120 min'
  },
  {
    id: 'n2',
    name: 'Signature Manicure',
    description: 'Trimming, shaping, cuticle care, and massage with polish.',
    price: '₹600',
    category: 'Nails',
    duration: '45 min'
  },
  {
    id: 'n3',
    name: 'Nail Art (Per Nail)',
    description: 'Intricate hand-painted designs or 3D nail accessories.',
    price: 'From ₹100',
    category: 'Nails',
    duration: '15 min'
  },
  {
    id: 's1',
    name: 'Hydra-Facial',
    description: 'Advanced skin resurfacing for glowing, hydrated skin.',
    price: '₹2500',
    category: 'Skin',
    duration: '60 min'
  },
  {
    id: 's2',
    name: 'Deep Cleansing Clean-up',
    description: 'Quick refresh for your skin. Includes exfoliation and masking.',
    price: '₹1200',
    category: 'Skin',
    duration: '45 min'
  },
  {
    id: 'm1',
    name: 'Master Grooming Package',
    description: 'Haircut, beard trim, and relaxing scalp massage.',
    price: '₹1200',
    category: 'Mens',
    duration: '60 min'
  },
  {
    id: 'm2',
    name: 'Beard Sculpting',
    description: 'Sharp lines and conditioning for a perfectly groomed beard.',
    price: '₹400',
    category: 'Mens',
    duration: '20 min'
  },
  {
    id: 'k1',
    name: 'Kids Haircut (Under 12)',
    description: 'Gentle and fun haircutting experience for our little ones.',
    price: '₹350',
    category: 'Kids',
    duration: '30 min'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Bella Sharma',
    role: 'Founder & Lead Stylist',
    bio: 'With over 15 years in the beauty industry, Bella brings passion and precision to every client.',
    image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 't2',
    name: 'Arjun Verma',
    role: 'Master Nail Artist',
    bio: 'Specializing in intricate nail art and architectural gel extensions.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: '5 Tips for Maintaining Your Hair Color',
    excerpt: 'Learn how to keep your balayage looking fresh for weeks with these simple steps.',
    content: 'Long form content here...',
    date: 'Oct 24, 2023',
    author: 'Bella Sharma',
    category: 'Hair Care',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b2',
    title: 'The Secret to Stronger Nails',
    excerpt: 'Bittle nails? Here is why cuticle oil and hydration are your best friends.',
    content: 'Long form content here...',
    date: 'Nov 12, 2023',
    author: 'Arjun Verma',
    category: 'Nail Care',
    image: 'https://images.unsplash.com/photo-1632345031435-07ca6834d58d?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'res1',
    name: 'Priya Singh',
    text: "The best salon experience in Kalyan! Bella really knows how to work with thick hair.",
    rating: 5,
    date: '1 week ago'
  },
  {
    id: 'res2',
    name: 'Rahul Mehta',
    text: "Professional service and very clean environment. Highly recommend their mens grooming.",
    rating: 5,
    date: '3 days ago'
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600', category: 'Nails', alt: 'Red Gel Nails' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600', category: 'Hair', alt: 'Blonde Balayage' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1519014816548-bf5fe459e98b?auto=format&fit=crop&q=80&w=600', category: 'Nails', alt: 'Artistic Nail Design' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600', category: 'Skin', alt: 'Facial Treatment' }
];

export const CONTACT_INFO = {
  address: "Shop no 1 Sarvoday classic opp to radha nagar khadkpada kalyan west",
  phone: "+91 98765 43210",
  email: "hello@bellassalon.com",
  hours: {
    Mon: "10:00 AM - 9:00 PM",
    Tue: "10:00 AM - 9:00 PM",
    Wed: "10:00 AM - 9:00 PM",
    Thu: "10:00 AM - 9:00 PM",
    Fri: "10:00 AM - 9:00 PM",
    Sat: "10:00 AM - 9:30 PM",
    Sun: "10:00 AM - 9:30 PM"
  },
  social: {
    instagram: "https://instagram.com/bellas_salon_kalyan",
    facebook: "https://facebook.com/bellassalonkalyan"
  }
};
