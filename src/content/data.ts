// ─── Proyectos ────────────────────────────────────────────────────────────────
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  repo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Acepto Mascotas',
    description:
      'Acepto Mascotas is a frontend-focused web application that provides a marketplace-style experience for discovering pet-friendly properties and services. The project includes dynamic components, reusable UI architecture, responsive layouts, and performance optimization.',
    tags: ['React', 'Typescript', 'Vite', 'Tailwind CSS', 'Supabase', 'React Router', 'API Integration', 'Git / Github', 'Vercel'],
    url: 'https://aceptomascotas.vercel.app/',
    repo: 'https://github.com/seilerdaniel/aceptomascotas',
    featured: true,
  },
  {
    id: 2,
    title: 'Simplemente Daniel',
    description:
      'Simplemente Daniel is my personal developer portfolio designed to showcase my frontend development skills, featured projects, technical stack, and professional experience. Built with modern web technologies, focusing on reusable components, responsive layouts, accessibility, and optimized performance.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Javascript', 'Responsive Design'],
    url: 'https://simplementedaniel.lovable.app/',
    repo: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Gi Reyes Imagen',
    description:
      'Gireyes Imagen is a modern website created for a professional image and photography brand, designed to showcase services, visual identity, and portfolio content through an elegant and responsive digital experience. The project focuses on creating a visually appealing interface, clear content structure, and an optimized user experience to help the brand establish its online presence.',
    tags: ['HTML', 'CSS', 'React', 'Vite', 'Tailwind CSS', 'Javascript', 'Responsive Design', 'Git / Github'],
    url: 'https://gireyesimagen.lovable.app/',
    repo: '#',
    featured: true,
  }
];

// ─── Stack ────────────────────────────────────────────────────────────────────
export interface StackItem {
  name: string;
  category: 'core' | 'framework' | 'tooling' | 'design' | 'backend' | 'ai';
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export const stack: StackItem[] = [
  // Core
  { name: 'HTML', category: 'core', level: 'intermediate' },
  { name: 'CSS', category: 'core', level: 'intermediate' },
  { name: 'JavaScript', category: 'core', level: 'intermediate' },
  { name: 'TypeScript', category: 'core', level: 'intermediate' },
  // Frameworks
  { name: 'Astro', category: 'framework', level: 'intermediate' },
  { name: 'React', category: 'framework', level: 'intermediate' },
  { name: 'Next.js', category: 'framework', level: 'intermediate' },
  { name: 'Tailwindcss', category: 'framework', level: 'intermediate' },
  { name: 'Bootstrap', category: 'framework', level: 'intermediate' },
  // Tooling & Workflow
  { name: 'Git', category: 'tooling', level: 'intermediate' },
  { name: 'Github', category: 'tooling', level: 'intermediate' },
  { name: 'Docker', category: 'tooling', level: 'intermediate' },
  { name: 'CI/CD', category: 'tooling', level: 'intermediate' },
  { name: 'Vercel', category: 'tooling', level: 'intermediate' },
  // Design
  { name: 'Figma', category: 'design', level: 'beginner' },
  // Backend & Data
  { name: 'Node.js', category: 'backend', level: 'intermediate' },
  { name: 'REST APIs', category: 'backend', level: 'intermediate' },
  { name: 'Supabase', category: 'backend', level: 'intermediate' },
  // AI & Productivity
  { name: 'OpenAPI', category: 'ai', level: 'beginner' },
  { name: 'AI-assisted development', category: 'ai', level: 'beginner' },
];

// ─── Info personal ────────────────────────────────────────────────────────────
export const personal = {
  name: 'Daniel Seiler',
  role: 'Frontend Developer',
  location: 'Buenos Aires, Argentina',
  available: true,
  bio: 'Construyo interfaces con Astro, React y TypeScript. Me enfoco en performance real, accesibilidad y código que no envejece mal.',
  github: 'https://github.com/danielseiler',
  linkedin: 'https://linkedin.com/in/seilerdaniel',
  email: 'dseiler.dev@gmail.com',
};
