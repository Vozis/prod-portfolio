import { ProjectDetails } from '@/store/project-details.data';

export const englishDetails: Record<string, Pick<ProjectDetails, 'role' | 'sections'>> = {
  aipie: { role: 'Full-stack development, AI and integrations', sections: [
    { title: 'My contribution', paragraphs: ['I worked on the platform, its frontend and backend components, AI features and integrations.'] },
    { title: 'AI assistants and communication', paragraphs: ['The platform brings AI agents and customer communication together, with Telegram, WhatsApp, MAX and Avito integrations and OpenAI and DeepSeek support in the codebase.'] },
    { title: 'Automation and workflows', paragraphs: ['Separate services handle events, conditions, language models, cascade delivery and smart mailings.'] },
    { title: 'Customer systems and analytics', paragraphs: ['Backend modules include CRM, YCLIENTS integration, analytics, notifications and messaging. The frontend uses React and TypeScript.'] },
    { title: 'Architecture', paragraphs: ['The project uses Go services and libraries, NestJS backend applications, React interfaces, RabbitMQ queues and containerization.'] },
  ] },
  'aipie-beauty': { role: 'AI product and interface development', sections: [
    { title: 'My contribution', paragraphs: ['I worked on AIpie Beauty and related AIpie components for customer communication automation.'] },
    { title: 'AI assistant for beauty businesses', paragraphs: ['AIpie Beauty supports salon customer communication, helping answer questions, select services and arrange appointments.'] },
    { title: 'Customer workflows', paragraphs: ['The project describes appointment reminders, additional service suggestions and customer re-engagement. The AIpie ecosystem includes YCLIENTS integration.'] },
    { title: 'Website and interface', paragraphs: ['A React, TypeScript and Vite website presents the product, its benefits and a contact form.'] },
  ] },

  recompro: { role: 'Full-stack development and DevOps', sections: [
    {title:'My contribution', paragraphs:['I made a substantial contribution to the platform’s core: frontend and backend development, business logic, data and integrations. I am fully responsible for DevOps, deployment and infrastructure operations.']},
    {title:'Properties and premises', paragraphs:['The platform brings together property and premises data, contents, users and related documents, with tools for managing spaces, tenants and property files.']},
    {title:'Utility meters', paragraphs:['A dedicated module manages meters, their connection to premises, readings and seals. This information supports business workflows and document preparation.']},
    {title:'Companies and financial operations', paragraphs:['The platform manages companies, employees, powers of attorney and financial transactions, with operation templates and data for reconciliations and documents.']},
    {title:'Tasks and collaboration', paragraphs:['Tasks, subtasks, templates, messages and participant roles help organize workflows. Socket.IO connects the client and server and communicates changes.']},
    {title:'Document workflows', paragraphs:['I developed template-based document generation using linked company, property, premises and meter data. The system supports DOCX templates, files and PDF generation.']},
    {title:'Integrated email', paragraphs:['A custom mail server and Python / Flask API were built from scratch. The platform supports mailboxes, messages, attachments, drafts, contacts, signatures and message operations, using Postfix and Dovecot for delivery and storage.']},
    {title:'DevOps and operations', paragraphs:['I manage deployment, servers and related services using Docker and PM2. The mail server supports backup of messages, database and configuration and recovery on another machine.']},
  ]},
  igaming: {role:'Full-stack development, integrations and architecture',sections:[
    {title:'My contribution',paragraphs:['I contributed extensively to the platform’s core, including game provider integrations, original games, payments, analytics infrastructure, Fast Track CRM and Telegram bots. I also worked on architecture, messaging and technical debt.']},
    {title:'Go games and gRPC',paragraphs:['I worked with separate Go game services and their integration with the platform through gRPC. The platform backend implements gRPC clients and integration logic.','The integration connects game operations with users, balances and game history while letting game services evolve independently.']},
    {title:'ClickHouse and analytics',paragraphs:['I worked with ClickHouse as the analytics store for gaming and financial operations, history and analytical queries. Operational data is separated into PostgreSQL and analytics workloads into ClickHouse.']},
    {title:'ClickHouse insert service',paragraphs:['I worked on a separate NestJS service for asynchronous ClickHouse writes. It consumes NATS JetStream messages, batches and groups records by table, and inserts them.','Failed writes are passed back to the redelivery mechanism. This separates analytics ingestion into its own service and lets other parts of the platform publish events.']},
    {title:'PostgreSQL and Prisma',paragraphs:['I worked on the main backend’s PostgreSQL and Prisma data layer, including schema, migrations, queries and transactions, as well as Prisma upgrades and compatibility with existing logic.']},
    {title:'RabbitMQ and messaging',paragraphs:['I configured RabbitMQ and queue-based service communication: connection and recovery, task publishing and response handling. One use case is asynchronous communication with an AI recommendation service, including requests, results and error handling.','NATS JetStream is also used for selected event streams and analytics data.']},
    {title:'The move to microservices',paragraphs:['Extracting one domain into a separate service marked the start of the platform’s microservice evolution. The NestJS service integrates an external provider and communicates with the main application through NATS.','It handles the operation lifecycle, including execution, settlement, refunds and rollback. PostgreSQL and TypeORM provide storage, Redis provides caching, and events and analytics data are passed to other services.']},
    {title:'Game provider integrations',paragraphs:['I worked on integrations with external providers and aggregators, handling game events and transactions, game history and player balances.']},
    {title:'Payments and transactions',paragraphs:['I integrated payment systems and worked on deposits and withdrawals: external APIs, responses and notifications, transaction status checks and retries after temporary errors.']},
    {title:'CRM and Telegram',paragraphs:['I worked with Fast Track CRM on data and event exchange, background jobs and delivery handling. Telegram services support bots, customer support and operational notifications.']},
    {title:'Technical development',paragraphs:['I developed backend services, queues, event exchange and analytics, reduced technical debt, updated dependencies and maintained existing functionality.']},
  ]},
  'mhs-one': {role:'Full-stack development',sections:[
    {title:'My contribution',paragraphs:['I worked on the platform’s frontend and backend, modules, integrations and workflows, developing its shared workspace and interaction between components.']},
    {title:'The platform',paragraphs:['MHS One brings team collaboration and business processes into one workspace, with separate frontend and backend, a shared core and modules for different areas of work.']},
    {title:'Modular architecture',paragraphs:['The architecture is built around a core, contracts and events. Modules use shared platform capabilities and exchange events, allowing each area to evolve independently.']},
    {title:'Users and workflows',paragraphs:['Core capabilities include authentication, users, roles, files, audit logs and notifications. Modules cover approvals, tasks, documents, calendars and other workflows.']},
    {title:'Transcription and AI',paragraphs:['The Notate module combines transcription and summaries. Whisper handles speech recognition, while language models generate summaries and process text, with support for multiple model providers.']},
    {title:'Technology',paragraphs:['The backend uses Go, PostgreSQL and Redis with S3-compatible file storage. The frontend uses React and TypeScript; Docker and Compose support local development and deployment.']},
  ]},
  'the-mhs': {role:'Website development',sections:[
    {title:'My contribution',paragraphs:['I worked on the company website, its sections, interfaces, responsive behavior and client-side logic.']},
    {title:'The project',paragraphs:['The corporate website introduces THE MHS, its services, focus areas, products and projects, and gives potential clients a way to get in touch.']},
    {title:'Sections and content',paragraphs:['The site includes company, services and solutions pages, construction and AI content, articles, projects and a contact form. Navigation uses TanStack Router.']},
    {title:'Implementation',paragraphs:['The frontend uses React and TypeScript with TanStack Start and Vite, with responsive components, forms, content handling and automated checks for selected functionality.']},
  ]},
  'mhs-erp': {role:'Full-stack development',sections:[
    {title:'My contribution',paragraphs:['I worked on frontend and backend, interfaces and workflow logic for construction teams.']},
    {title:'The system',paragraphs:['MHS ERP helps construction teams organize work and bring project, employee and operational information into one workspace.']},
    {title:'Projects and tasks',paragraphs:['The backend covers projects, tasks, task templates and planning. The interface provides workspaces for different team members.']},
    {title:'People and operations',paragraphs:['The system covers employees, crews, schedules and shifts, work reports, equipment and tools. The codebase also includes notifications, files and chat.']},
    {title:'Frontend and backend',paragraphs:['The frontend uses React and TypeScript; the backend uses Go with roles, access restrictions and data storage and processing modules.']},
  ]},
  parts:{role:'Full-stack development',sections:[
    {title:'My contribution',paragraphs:['I worked on the frontend and backend of the B2B platform, marketplace business logic and integrations with related services.']},
    {title:'The platform',paragraphs:['Parts is a B2B auto-parts platform connecting buyers and suppliers, with a client application, backend and separate request-handling services.']},
    {title:'Catalog, search and orders',paragraphs:['The codebase includes a catalog, categories, search, product pages, cart and checkout, as well as supplier offers, orders and seller accounts.']},
    {title:'Companies and access',paragraphs:['The platform manages companies, profiles, teams, authentication, roles and participant verification, along with notifications, files, support and messaging.']},
    {title:'Financial workflows',paragraphs:['Backend modules cover finance, payouts, commissions and a protected settlement flow for marketplace orders.']},
    {title:'VIN bots and integrations',paragraphs:['Separate services handle VIN requests through Telegram and MAX. The backend uses Go, the frontend React and TypeScript, with PostgreSQL, Redis and S3-compatible storage.']},
  ]},
  'mhs-chat-summary-bot':{role:'Telegram bot development',sections:[
    {title:'My contribution',paragraphs:['I worked on bot logic, message storage and language-model integration for summaries.']},
    {title:'The problem',paragraphs:['The bot helps teams keep track of important corporate chat discussions by storing messages from connected groups and summarizing a selected period.']},
    {title:'AI summaries',paragraphs:['A language model groups discussions by topic and links to source messages. Summaries can be requested on demand or scheduled, for periods from one hour to one month.']},
    {title:'Connections and storage',paragraphs:['Groups are connected and disconnected through the bot, and each chat is processed separately. SQLite and PostgreSQL are supported with configurable message retention.']},
  ]},
  'mhs-lead-bot':{role:'Telegram bot development',sections:[
    {title:'My contribution',paragraphs:['I worked on the bot flow, response processing, lead delivery and administrator tools.']},
    {title:'Lead funnel',paragraphs:['The bot guides users through a configurable flow: checking subscriptions, offering materials, asking questions, choosing a call time and collecting contact details.']},
    {title:'Questionnaire and qualification',paragraphs:['Questions support branching and free text. Answers help qualify leads and create a request card for the administrator.']},
    {title:'Management and reminders',paragraphs:['The team can view funnel statistics and requests, export CSV and preview broadcasts. Configurable reminders help users resume an unfinished flow.']},
  ]},
  'telegram-school-bot':{role:'Full-stack bot development',sections:[
    {title:'Schedules and notifications',paragraphs:['The bot helps teachers, administrators and students manage group schedules, create and update lessons, and receive automatic reminders.']},
    {title:'Assignments and results',paragraphs:['Students receive assignments and surveys; results are saved to Google Sheets for teachers. Schedule access depends on the participant’s role.']},
  ]},
  'v-sporte':{role:'Full-stack development',sections:[
    {title:'Events and participants',paragraphs:['The service helps people find others to play sports with. Users create events, choose interests and join events hosted by others.']},
    {title:'Real-time communication',paragraphs:['Participants can communicate and receive notifications in real time. The interface adapts to different screen sizes.']},
  ]},
  'online-cinema':{role:'Full-stack development',sections:[
    {title:'Catalog and viewing',paragraphs:['A learning project for finding and watching films and series, with a catalog and content pages.']},
    {title:'Administration',paragraphs:['The admin area includes statistics, content creation and editing, and a visual editor. The interface adapts to different devices.']},
  ]},
  wedding:{role:'Full-stack development',sections:[
    {title:'Invitation website',paragraphs:['A responsive celebration website with guest information, a schedule and section navigation, complemented by animation and a music player.']},
    {title:'Guest responses',paragraphs:['A form lets guests confirm attendance and share preferences. Responses are saved on the server.']},
  ]},
};
