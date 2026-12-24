import { IProjectItem } from '@/shared/types/projects.interface';

export const projectsData: IProjectItem[] = [
  { id: 113, slug: 'aipie', title: 'AIpie', category: 'AI-платформа · Go · NestJS · React', imageUrl: '', shortDescription: '<p>Платформа AI-ассистентов для общения с клиентами и автоматизации процессов.</p>', description: '<p>AIpie объединяет AI-ассистентов, коммуникации и автоматизацию бизнес-процессов.</p>', links: [] },
  { id: 114, slug: 'aipie-beauty', title: 'AIpie Beauty', category: 'Beauty · AI · React · TypeScript', imageUrl: '', shortDescription: '<p>AI-ассистент для коммуникации с клиентами и записи в сфере красоты.</p>', description: '<p>AIpie Beauty помогает автоматизировать общение с клиентами и процессы записи.</p>', links: [] },

  {
    id: 101, slug: 'recompro', title: 'Recompro', category: 'Бизнес-платформа · React · TypeScript · Express · MySQL', imageUrl: '',
    shortDescription: '<p>Платформа для работы компаний, документов, задач и объектов недвижимости.</p>',
    description: '<p>Recompro - многомодульная платформа для работы компаний с недвижимостью, документами, задачами и финансовыми операциями.</p><p>Я внёс значительный вклад в разработку основных частей системы и полностью отвечаю за DevOps и сопровождение инфраструктуры проекта.</p><p>Платформа объединяет управление объектами и помещениями, арендаторами, приборами учёта и показаниями; работу с компаниями, сотрудниками, доверенностями и финансовыми операциями; задачи, подзадачи и сообщения. Для документооборота используются шаблоны, автоматическое заполнение данными и генерация документов.</p><p>В системе также реализована работа с почтовыми ящиками, письмами, вложениями и контактами. Для проекта с нуля создан собственный почтовый сервер с API, Postfix и Dovecot, резервным копированием и восстановлением.</p>',
    links: [{ url: 'https://recompro.online/', name: 'Открыть сайт', icon: 'FaSafari' }],
  },
  {
    id: 102, slug: 'igaming', title: 'iGaming', category: 'iGaming · Next.js · React · NestJS · TypeScript', imageUrl: '',
    shortDescription: '<p>Игровая платформа с административной панелью, платёжными интеграциями и собственными играми.</p>',
    description: '<p>iGaming-платформа с клиентским приложением, административной панелью и набором серверных сервисов.</p><p>Я внёс большой вклад в основные части платформы: интеграции внешних провайдеров, подключение платёжных систем, работу с CRM Fast Track и Telegram-ботами, развитие серверных сервисов и устранение технического долга.</p><p>В проекте реализованы обработка игровых и платёжных транзакций, обмен событиями, фоновые задачи и аналитика. Отдельные сервисы поддерживают собственные игры. В инфраструктуре используются очереди, NATS и ClickHouse.</p><p>Сайт проекта: vega.bet</p>',
    links: [],
  },
  {
    id: 103, slug: 'mhs-one', title: 'MHS One', category: 'Модульная платформа · Go · React · TypeScript', imageUrl: '',
    shortDescription: '<p>Рабочее пространство для бизнес-процессов и совместной работы команды.</p>',
    description: '<p>Модульная платформа с единым ядром и интерфейсом рабочего пространства. В кодовой базе представлены модули согласований, задач, документов, календаря, уведомлений и других направлений. Архитектура строится вокруг контрактов и событий.</p>',
    links: [{ url: 'https://one.themhs.ru/login', name: 'Открыть сайт', icon: 'FaSafari' }],
  },
  {
    id: 104, slug: 'the-mhs', title: 'THE MHS', category: 'Корпоративный сайт', imageUrl: '',
    shortDescription: '<p>Сайт компании THE MHS и её продуктов.</p>',
    description: '<p>Корпоративный сайт THE MHS: представление компании, направлений работы и проектов.</p>',
    links: [{ url: 'https://themhs.ru/', name: 'Открыть сайт', icon: 'FaSafari' }],
  },
  {
    id: 105, slug: 'mhs-erp', title: 'MHS ERP', category: 'Управление проектами · Строительство', imageUrl: '',
    shortDescription: '<p>Интерфейс системы управления строительными проектами и процессами.</p>',
    description: '<p>Система для работы со строительными проектами и управления процессами компании.</p>',
    links: [{ url: 'https://tracker.themhs.ru/', name: 'Открыть сайт', icon: 'FaSafari' }],
  },
  {
    id: 106, slug: 'parts', title: 'Parts', category: 'B2B · Маркетплейс · Go · React', imageUrl: '',
    shortDescription: '<p>B2B-платформа для работы покупателей и поставщиков автозапчастей.</p>',
    description: '<p>Маркетплейс автозапчастей с отдельными клиентской и серверной частями. В проекте также находятся Telegram-боты для работы с VIN-запросами.</p>',
    links: [{ url: 'https://parts.themhs.ru/splash', name: 'Открыть сайт', icon: 'FaSafari' }],
  },
  {
    id: 107, slug: 'mhs-chat-summary-bot', title: 'MHS Chat Summary Bot', category: 'Telegram · Go · AI', imageUrl: '',
    shortDescription: '<p>Бот для сводок по обсуждениям в корпоративных чатах.</p>',
    description: '<p>Telegram-бот сохраняет сообщения подключённых чатов и формирует тематические сводки с помощью языковой модели - по команде или расписанию, со ссылками на исходные сообщения.</p>', links: [],
  },
  {
    id: 108, slug: 'mhs-lead-bot', title: 'MHS Lead Bot', category: 'Telegram · Python · Автоматизация', imageUrl: '',
    shortDescription: '<p>Бот для обработки заявок и квалификации обращений.</p>',
    description: '<p>Telegram-бот проводит пользователя через опрос, собирает контакт и удобное время для связи, передаёт данные администратору и помогает отслеживать этапы воронки.</p>', links: [],
  },
  {
    id: 109, slug: 'telegram-school-bot', title: 'Telegram-бот для учебных групп', category: 'Telegram · Автоматизация · Google Sheets', imageUrl: '',
    shortDescription: '<p>Расписание занятий, уведомления и задания для учеников и преподавателей.</p>',
    description: '<p>Бот помогает управлять расписанием групп, отправляет напоминания о занятиях и поддерживает задания и опросы с сохранением результатов в Google Sheets.</p>',
    links: [{ url: 'https://github.com/Vozis/telegram-bot', name: 'GitHub', icon: 'FaGithubAlt' }],
  },
  {
    id: 110, slug: 'v-sporte', title: 'В спорте', category: 'Full-stack · React · NestJS · PostgreSQL', imageUrl: '',
    shortDescription: '<p>Сервис для поиска единомышленников и спортивных событий.</p>',
    description: '<p>Пользователи могут создавать спортивные события, присоединяться к другим участникам, общаться и получать уведомления в реальном времени.</p>',
    links: [{ url: 'https://github.com/Vozis/gb-final-project', name: 'GitHub', icon: 'FaGithubAlt' }],
  },
  {
    id: 111, slug: 'online-cinema', title: 'Online-cinema', category: 'Full-stack · NestJS · PostgreSQL', imageUrl: '',
    shortDescription: '<p>Учебный проект онлайн-кинотеатра.</p>',
    description: '<p>Каталог фильмов и сериалов с административной частью для работы с контентом и статистикой.</p>',
    links: [{ url: 'https://github.com/Vozis/portfolio-cinema', name: 'GitHub', icon: 'FaGithubAlt' }],
  },
  {
    id: 112, slug: 'wedding', title: 'Wedding', category: 'Full-stack · Next.js · PostgreSQL', imageUrl: '',
    shortDescription: '<p>Сайт-приглашение с формой для гостей.</p>',
    description: '<p>Адаптивный сайт торжества с расписанием, формой подтверждения участия и музыкальным плеером.</p>',
    links: [{ url: 'https://github.com/Vozis/project-wedding', name: 'GitHub', icon: 'FaGithubAlt' }],
  },
];
