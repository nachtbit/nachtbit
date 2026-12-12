// All site content lives here. Edit this file to change the Home and Stack pages.

export const SITE_URL = 'https://suleymanov.tech'

export const profile = {
  name: 'Elvin Suleymanov',
  handle: 'nachtbit',
  role: 'Software Engineer',
  location: 'Baku, Azerbaijan',
  email: 'elvin@suleymanov.tech',
  github: 'https://github.com/nachtbit',
  linkedin: 'https://linkedin.com/in/suleymanov-elvin',
  intro: [
    'I build backend systems, APIs, enterprise applications and AI-powered solutions with Python, JavaScript and C#. I turn business requirements into software that is maintainable and ready for production.',
  ],
  speaking:
    'Outside of work, I speak at developer events about software engineering and system design.',
}

export const work = [
  {
    role: 'Software Engineer',
    org: 'SINAM',
    period: 'Dec 2024 — Present',
    summary:
      'Enterprise backend services, REST APIs, integrations and AI-enabled features.',
  },
]

export const education = [
  {
    title: 'B.Sc. Computer Science, Baku State University',
    period: '2023 — 2027',
  },
  {
    title: 'Software Engineering, STEP IT Academy Azerbaijan',
    period: '2018 — 2024',
  },
]

export const languages = 'Azerbaijani (native) · Russian (native) · English (full professional)'

export const stack: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'C#', 'C / C++'] },
  { title: 'Frontend', items: ['React.js', 'Next.js'] },
  {
    title: 'Backend & data',
    items: ['FastAPI', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'MongoDB'],
  },
  { title: 'AI', items: ['RAG', 'LLMs', 'Vector databases'] },
  {
    title: 'Cloud & DevOps',
    items: ['Docker', 'Kubernetes', 'GitHub', 'RabbitMQ', 'Linux', 'Azure', 'AWS'],
  },
  {
    title: 'Engineering',
    items: [
      'Software architecture',
      'System design',
      'Database design',
      'RESTful services',
      'Data modeling',
      'Agile',
      'SOLID',
      'SDLC',
    ],
  },
]
