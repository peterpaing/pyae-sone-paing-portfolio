import stackWingImage from '../assets/projects/stackwing.webp'
import beikthanoImage from '../assets/projects/beikthano.webp'
import audiophileImage from '../assets/projects/audiophile.webp'
import currencyExchangeImage from '../assets/projects/money-exchange.webp'
import kanbanImage from '../assets/projects/KanbanTaskManagement.webp'
import archStudioImage from '../assets/projects/archStudio.webp'

type Project = {
  slug: string
  image: string
  title: string
  description: string
  completed: string
  role: string
  technologies: string[]
  link?: {
    demo?: string
    github?: string
  }
}

export const projects: Project[] = [
  {
    slug: 'stackwing',
    image: stackWingImage,
    title: 'StackWing',
    description:
      'A full-stack developer job-search app I built to simplify my own job search. It brings listings from multiple job boards into one place, with search filters, saved jobs, application tracking, and profile-based matching. Includes AI-assisted resume-to-profile extraction, job-specific AI chat, authentication, and subscription billing.',
    completed: '2026',
    role: 'Full-stack Developer',
    technologies: [
      'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js',
      'Express', 'PostgreSQL', 'Drizzle ORM', 'Zod', 'Clerk', 'Stripe',
      'OpenAI API', 'Docker', 'GitHub Actions', 'Render',
    ],
    link: {
      demo: 'https://stackwingjobs.com',
      github: 'https://github.com/peterpaing/job-search-app',
    },
  },
  {
    slug: 'beikthano',
    image: beikthanoImage,
    title: 'Beikthano',
    description:
      'A website for an architecture and interiors studio. Visitors can browse completed work, open individual projects to explore their image galleries, discover the studio’s furniture work, and send an enquiry.',
    completed: 'November 2026',
    role: 'Front-end Developer',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Playwright'],
  },
  {
    slug: 'audiophile-store',
    image: audiophileImage,
    title: 'Audiophile Store',
    description:
      'A responsive audio e-commerce frontend implemented from a Frontend Mentor design. Includes product pages, a shopping cart persisted in Local Storage, and a checkout interface with form validation. I focused on reusable components, cart state management, and adapting the supplied layouts across screen sizes.',
    completed: '2026',
    role: 'Front-end Developer',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Local Storage'],
    link: {
      demo: 'https://audiophile-store-eight.vercel.app',
      github: 'https://github.com/peterpaing/audiophile-store',
    },
  },
  {
    slug: 'currency-exchange',
    image: currencyExchangeImage,
    title: 'Currency Exchange App',
    description:
      'A currency conversion dashboard using exchange-rate data from the Frankfurter API. Users can search currencies, convert amounts, save currency pairs, and revisit conversion history stored in Local Storage. I focused on API integration, interactive UI state, and a responsive dashboard layout.',
    completed: '2026',
    role: 'Front-end Developer',
    technologies: [
      'JavaScript', 'React', 'TypeScript', 'Next.js', 'Tailwind CSS',
      'Frankfurter API', 'Local Storage',
    ],
    link: {
      demo: 'https://currency-exchange-dashboard-puce.vercel.app/',
      github: 'https://github.com/peterpaing/currency-exchange-dashboard',
    },
  },
  {
    slug: 'kanban-task-management',
    image: kanbanImage,
    title: 'Kanban Task Management App',
    description:
      'A responsive task-management frontend implemented from a Frontend Mentor design. Users can manage boards, tasks, and subtasks, switch themes, and retain their workspace through Local Storage. I focused on state management, reusable components, and keeping related task data consistent as users make changes.',
    completed: '2026',
    role: 'Front-end Developer',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Local Storage'],
    link: {
      demo: 'https://kanban-task-management-nine-rho.vercel.app/',
      github: 'https://github.com/peterpaing/kanban-task-management',
    },
  },
  {
    slug: 'arch-studio',
    image: archStudioImage,
    title: 'Arch Studio',
    description:
      'A multi-page architecture portfolio implemented from a Frontend Mentor design. Includes project galleries, page navigation, a validated contact form, and an interactive location map. I focused on translating the supplied designs into responsive layouts and reusable UI components.',
    completed: '2026',
    role: 'Front-end Developer',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    link: {
      demo: 'https://arch-studio-beta-lovat.vercel.app/',
      github: 'https://github.com/peterpaing/arch-studio',
    },
  },
]