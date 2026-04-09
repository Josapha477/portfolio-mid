// src/data/index.js
// Central data file — update this to personalize the portfolio

export const profile = {
  name: 'Midley Joseph',
  title: 'Software Developer',
  tagline: 'I spent weeks fighting compilers and interpreters.\nNow I build solutions for others — in exchange for 💰',
  bio: "Self-taught developer from Haiti 🇭🇹, building since 2023. I specialize in full-stack web development with Django on the backend and React on the frontend. I went from struggling with syntax errors in the dark to shipping real products. I'm done working in the shadows — I'm here to solve your problems.",
  available: true,
  location: 'Haiti 🇭🇹',
  email: 'midleyjoseph45@gmail.com',       // TODO: replace
  github: 'https://github.com/Josapha477/',     // TODO: replace
  linkedin: 'https://www.linkedin.com/in/midley-joseph-7964393b9/', // TODO: replace
}

export const skills = [
  { name: 'Django',      category: 'Backend',  level: 90 },
  { name: 'DRF',         category: 'Backend',  level: 88 },
  { name: 'PostgreSQL',  category: 'Database', level: 80 },
  { name: 'React',       category: 'Frontend', level: 82 },
  { name: 'TypeScript',  category: 'Frontend', level: 75 },
  { name: 'Git',         category: 'Tools',    level: 85 },
]

export const projects = [
  {
    id: 'planner',
    title: 'Planner',
    description: 'A local-first project planning app. Organize your work into steps and tasks — no backend, no login, everything lives in your browser.',
    tags: ['React', 'Vite', 'Dexie.js', 'TailwindCSS'],
    demo: 'https://planner-tasks.vercel.app/',
    github: 'https://github.com/Josapha477/project-planner.git', // TODO: add GitHub link
    featured: true,
  },
  {
    id: 'freelance-platform',
    title: 'Freelance Platform',
    description: 'A full-stack freelance marketplace targeting the Haitian market. Creole-language interface, local payment integration (Moncash), Django REST API backend.',
    tags: ['Django', 'DRF', 'React', 'TypeScript', 'PostgreSQL'],
    demo: null,   // TODO: add when deployed
    github: null, // TODO: add GitHub link
    featured: true,
  },
]

export const blogPosts = [
  {
    id: 'local-first-apps',
    title: 'Why I built a local-first app with IndexedDB and Dexie.js',
    excerpt: 'No backend, no auth, no cloud bills — just data that lives in the browser. Here is why local-first made sense for my Planner project.',
    date: '2024-04-08',
    readTime: '5 min read',
    tags: ['React', 'Dexie.js', 'Architecture'],
    published: false, // draft — shows as "Coming soon"
  },
  {
    id: 'django-drf-tips',
    title: 'Django REST Framework patterns I use on every project',
    excerpt: 'After two years of building APIs with DRF, these are the patterns and tricks that save me hours on every new project.',
    date: '2024-04-15',
    readTime: '7 min read',
    tags: ['Django', 'DRF', 'Python'],
    published: false,
  },
  {
    id: 'self-taught-journey',
    title: 'From fighting compilers to shipping products — my self-taught journey',
    excerpt: 'I started with zero resources, zero network, and zero idea what I was doing. Here is what two years of learning in isolation taught me.',
    date: '2024-04-20',
    readTime: '6 min read',
    tags: ['Career', 'Self-taught', 'Journey'],
    published: false,
  },
]
