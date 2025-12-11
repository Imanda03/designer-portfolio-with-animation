
// Constants acting as the Static Database

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

export interface Skill {
  _id?: string;
  name: string;
}

export interface Project {
  _id?: string;
  title: string;
  description: string;
  image: string;
  results: string[];
  demoUrl: string;
  codeUrl: string;
}

export interface Experience {
  _id?: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  heroImage: string;
  aboutBio: string;
  aboutImage: string;
  email: string;
  linkedin: string;
  cvLink: string;
  behance?: string;
  dribbble?: string;
  instagram?: string;
}

export interface BlogPost {
  _id: string;
  slug?: string;
  title: string;
  date: string;
  image: string;
  content: string;
}

// --- STATIC DATA ---

export const INITIAL_PROFILE: Profile = {
    name: "Kabita Amgain",
    title: "UI/UX Designer",
    tagline: "Crafting intuitive, impactful, and visually engaging digital experiences through user-centered design.",
    heroImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000", 
    aboutBio: "I am a highly motivated UI/UX Designer with a Bachelor’s degree in Computer Applications from Birendra Multiple Campus. I specialize in creating intuitive, impactful, and visually engaging digital experiences by combining technology, creativity, and user-centered design principles. I aim to contribute to forward-thinking teams and help build products that empower users and support organizational growth.",
    aboutImage: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&q=80&w=1000",
    email: "itsmekabu@gmail.com",
    linkedin: "https://linkedin.com",
    behance: "https://behance.net",
    dribbble: "https://dribbble.com",
    instagram: "https://instagram.com",
    cvLink: "#"
};

export const SKILLS: Skill[] = [
  { name: 'UI/UX Design' },
  { name: 'Figma' },
  { name: 'Wireframing' },
  { name: 'Prototyping' },
  { name: 'User Research' },
  { name: 'Interaction Design' },
  { name: 'Visual Design' },
  { name: 'HTML & CSS' },
  { name: 'Responsive Design' },
  { name: 'Communication' },
];

export const CAMPAIGNS: Project[] = [
  {
    _id: "1",
    title: 'FJPay Mobile App',
    description: 'Designed a clean and intuitive fintech app with smooth user flow, secure login, wallet management, and transaction experience.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000',
    results: ['Secure Login', 'Wallet Mgmt', 'Smooth Transaction'],
    demoUrl: 'https://www.figma.com/design/cSuV0zF63MWL3ZxCqpJnXn/my-portfolio?node-id=435-774&t=9WchNj8B7ILtc5is-1',
    codeUrl: '#',
  },
  {
    _id: "2",
    title: 'Lab Booking App',
    description: 'Created a user-friendly multi-step booking flow, dashboard, profile setup, and payment integration for both clinic and home collection.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
    results: ['Booking Flow', 'Payment Integration', 'Profile Setup'],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    _id: "3",
    title: 'Ecommerce Shopping App',
    description: 'Designed modern mobile UI with product listing, product detail pages, cart, checkout, and order tracking.',
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=1000',
    results: ['Modern UI', 'Cart & Checkout', 'Order Tracking'],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
     _id: "4",
     title: 'Company Website Designs',
     description: 'Designed responsive and visually appealing corporate websites with reusable UI components and improved user experience.',
     image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=1000',
     results: ['Responsive', 'Reusable Components', 'Visual Appeal'],
     demoUrl: '#',
     codeUrl: '#',
  }
];

export const EXPERIENCES: Experience[] = [
  {
    _id: "1",
    role: 'Jr. UI/UX Designer',
    company: 'Wolfmatrix Software Pvt. Ltd.',
    period: 'Sep 2024 - Present',
    description: 'Working on designing intuitive interfaces and user flows for various software products.',
  },
  {
    _id: "2",
    role: 'UI/UX Designer',
    company: 'Freelance',
    period: 'May 2024 - Present',
    description: 'Delivering end-to-end design solutions for clients, including research, wireframing, and high-fidelity prototyping.',
  },
  {
     _id: "3",
     role: 'Bachelor in Computer Application',
     company: 'Birendra Multiple Campus',
     period: '2019 - 2024',
     description: 'Graduated with a strong foundation in computer applications and technology.'
  },
  {
    _id: "4",
    role: '+2 Science',
    company: 'Prerana English School',
    period: '2017 - 2019',
    description: 'Completed higher secondary education in Science.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    _id: "1",
    slug: "mastering-digital-outreach",
    title: "Mastering UI/UX in 2024",
    date: "October 1, 2024",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=1000",
    content: `
      <p>In the ever-evolving landscape of digital product design, mastering UI/UX is crucial. This post delves into the core strategies that are proving effective in 2024.</p>
      <h2>The Power of Empathy</h2>
      <p>Gone are the days of assumption-based design. Today's users expect experiences tailored to their specific needs. We'll explore how to use user research to create compelling designs.</p>
      <h2>AI in Design</h2>
      <p>Artificial Intelligence is no longer a buzzword; it's a tool. Learn how to implement AI-driven solutions for layout generation and asset creation.</p>
    `
  },
  {
    _id: "2",
    slug: "color-theory-trends",
    title: "Color Theory Trends",
    date: "September 15, 2024",
    image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000",
    content: `
      <p>Color is a universal language. To maintain modern aesthetics, you must adapt to the latest palette trends.</p>
      <h2>1. Neons are Back</h2>
      <p>With cyberpunk aesthetics rising, neon accents on dark backgrounds are huge.</p>
      <h2>2. Pastels for Calm</h2>
      <p>For health and wellness apps, soft pastels continue to dominate.</p>
    `
  },
  {
    _id: "3",
    slug: "typography-matters",
    title: "Why Typography Matters",
    date: "August 28, 2024",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1000",
    content: `
      <p>Despite the rise of new technologies, one design fundamental remains unchanged: typography.</p>
      <h2>Readability First</h2>
      <p>Consistent, readable type establishes your brand as professional. It builds trust with your audience.</p>
    `
  }
];
