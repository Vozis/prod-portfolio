import { IProjectItem } from '@/shared/types/projects.interface';
const summaries: Record<string, [string, string, string?]> = {
  aipie: ['AI platform · Go · NestJS · React', 'An AI assistant platform for customer communication and workflow automation.'],
  'aipie-beauty': ['Beauty · AI · React · TypeScript', 'An AI assistant for customer communication and booking in the beauty industry.'],
  recompro: ['Business platform · React · TypeScript · Express · MySQL', 'A platform for companies, documents, tasks and real estate.'],
  igaming: ['iGaming · Next.js · React · NestJS · TypeScript', 'A gaming platform with an admin panel, payment integrations and original games.'],
  'mhs-one': ['Modular platform · Go · React · TypeScript', 'A workspace for business workflows and team collaboration.'],
  'the-mhs': ['Corporate website', 'The website of THE MHS and its products.'],
  'mhs-erp': ['Project management · Construction', 'A management system for construction projects and workflows.'],
  parts: ['B2B · Marketplace · Go · React', 'A B2B platform for auto-parts buyers and suppliers.'],
  'mhs-chat-summary-bot': ['Telegram · Go · AI', 'A bot that summarizes discussions in corporate chats.'],
  'mhs-lead-bot': ['Telegram · Python · Automation', 'A bot for capturing and qualifying leads.'],
  'telegram-school-bot': ['Telegram · Automation · Google Sheets', 'Schedules, reminders and assignments for students and teachers.', 'Telegram bot for study groups'],
  'v-sporte': ['Full-stack · React · NestJS · PostgreSQL', 'A service for finding sports partners and events.', 'V Sporte'],
  'online-cinema': ['Full-stack · NestJS · PostgreSQL', 'An educational online cinema project.'],
  wedding: ['Full-stack · Next.js · PostgreSQL', 'An invitation website with a guest response form.'],
};
export function translateProject(project: IProjectItem): IProjectItem {
  const [category, summary, title] = summaries[project.slug];
  return {...project, title: title || project.title, category, shortDescription: `<p>${summary}</p>`, description: `<p>${summary}</p>`, links: project.links.map(link => ({...link, name: link.name === 'Открыть сайт' ? 'Visit website' : link.name}))};
}
