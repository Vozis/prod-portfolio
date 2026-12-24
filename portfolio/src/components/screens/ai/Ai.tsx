import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC } from 'react';

import ArrowIcon from '@/components/ui/ArrowIcon';
import Meta from '@/utils/meta/Meta';

import styles from './Ai.module.scss';

const tools = [
  { name: 'Codex', company: 'OpenAI', image: '/images/ai/codex.svg', href: 'https://openai.com/codex/', lightPlate: false },
  { name: 'Claude', company: 'Anthropic', image: '/images/ai/claude.svg', href: 'https://claude.com/', lightPlate: false },
  { name: 'Antigravity', company: 'Google', image: '/images/ai/antigravity.svg', href: 'https://antigravity.google/', lightPlate: false },
  { name: 'OpenCode', company: 'OpenCode', image: '/images/ai/opencode.svg', href: 'https://opencode.ai/', lightPlate: true },
];

const Ai: FC = () => {
  const { locale } = useRouter();
  const en = locale === 'en';

  const capabilities = [
    {
      index: '01',
      title: en ? 'Agents & automation' : 'Агенты и автоматизация',
      description: en
        ? 'I configure AI agents and their working context for code analysis, development, review and task automation, connecting tools and designing reliable workflows.'
        : 'Настраиваю AI-агентов и их рабочий контекст для анализа кода, разработки, ревью и автоматизации задач. Подключаю инструменты и выстраиваю сценарии работы.',
      tag: en ? 'Workflows & MCP' : 'Пайплайны и контекст',
    },
    {
      index: '02',
      title: en ? 'AI in products' : 'AI в приложениях',
      description: en
        ? 'I integrate AI models into production backends: queues, prompts, structured outputs and interfaces where users work directly with the results.'
        : 'Интегрирую модели в продакшн-бэкенд: очереди, промпты, структурированные ответы и интерфейсы, через которые пользователи работают с результатом.',
      tag: en ? 'Backend & API' : 'Интеграции и очереди',
    },
    {
      index: '03',
      title: en ? 'Chats & assistants' : 'Чаты и ассистенты',
      description: en
        ? 'I build chat interfaces, Telegram bots and internal assistants that process messages, audio and work discussions into actionable summaries.'
        : 'Создаю чаты, Telegram-ботов и внутренних ассистентов, которые обрабатывают переписку, аудио и рабочие обсуждения в понятные сводки.',
      tag: en ? 'Bots & Assistants' : 'Боты и ассистенты',
    },
  ];

  const cases = [
    {
      slug: 'mhs-chat-summary-bot',
      title: 'MHS Chat Summary Bot',
      kind: en ? 'Telegram · Go · AI' : 'Telegram · Go · AI',
      summary: en
        ? 'Automated summaries of active work chats with structured highlights and direct links to source messages.'
        : 'Автоматические сводки рабочих чатов со структурированием ключевых тем и прямыми ссылками на сообщения.',
    },
    {
      slug: 'mhs-one',
      title: 'MHS One',
      kind: en ? 'Platform · Transcription · AI' : 'Платформа · Транскрибация · AI',
      summary: en
        ? 'Audio transcription pipeline inside the workspace: recording, speech recognition, text and AI summary.'
        : 'Пайплайн транскрибации внутри платформы: запись, распознавание речи, текст и итоговая AI-сводка.',
    },
    {
      slug: 'igaming',
      title: 'iGaming',
      kind: en ? 'RabbitMQ · Recommendations' : 'RabbitMQ · Рекомендации',
      summary: en
        ? 'Asynchronous AI recommendation tasks routed through RabbitMQ without blocking core platform requests.'
        : 'Асинхронные задачи AI-рекомендаций через RabbitMQ без блокировки основных запросов платформы.',
    },
  ];

  return (
    <Meta
      title={en ? 'AI and agents' : 'AI и агенты'}
      description={
        en
          ? 'Experience configuring AI agents, integrating models and building AI chats and applications.'
          : 'Опыт Ильи Сизова в настройке AI-агентов, интеграции моделей и разработке AI-чатов и приложений.'
      }
    >
      <div className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{en ? 'AI & Agents' : 'AI и агенты'}</p>
          <h1>
            {en ? 'AI in development' : 'AI в разработке'}
            <br />
            <span>{en ? 'and in products.' : 'и в продукте.'}</span>
          </h1>
          <p className={styles.lead}>
            {en
              ? 'I configure AI agents, integrate models into applications and build chats and assistants that solve real workflow tasks.'
              : 'Настраиваю AI-агентов, интегрирую модели в приложения и создаю чаты и ассистентов для реальных рабочих задач.'}
          </p>
        </header>

        <section className={styles.section} aria-labelledby="work-title">
          <div className={styles.sectionHeader}>
            <h2 id="work-title">{en ? 'What I do' : 'Что я делаю'}</h2>
            <p>
              {en
                ? 'From configuring tools for a team to embedding AI features inside a live product.'
                : 'От настройки инструментов для разработки до AI-функций внутри готового продукта.'}
            </p>
          </div>
          <div className={styles.capabilitiesGrid}>
            {capabilities.map(item => (
              <article key={item.index} className={styles.capabilityCard}>
                <div className={styles.cardTop}>
                  <span className={styles.cardIndex}>{item.index}</span>
                  <span className={styles.cardTag}>{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="cases-title">
          <div className={styles.sectionHeader}>
            <h2 id="cases-title">{en ? 'Where it works' : 'Где это работает'}</h2>
            <p>
              {en
                ? 'Examples from portfolio projects where AI is part of the product architecture.'
                : 'Примеры из проектов портфолио, где AI встроен в архитектуру продукта.'}
            </p>
          </div>
          <div className={styles.casesGrid}>
            {cases.map(item => (
              <Link key={item.slug} href={`/projects/${item.slug}`} className={styles.caseCard}>
                <div className={styles.caseTop}>
                  <span className={styles.caseKind}>{item.kind}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="platforms-title">
          <div className={styles.sectionHeader}>
            <h2 id="platforms-title">{en ? 'Platforms & tools' : 'Платформы и инструменты'}</h2>
            <p>
              {en
                ? 'I work with modern AI platforms and pick the right tool for each task.'
                : 'Работаю с актуальными AI-платформами и подбираю инструмент под задачу и проект.'}
            </p>
          </div>
          <ul className={styles.toolsGrid}>
            {tools.map(tool => (
              <li key={tool.name}>
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.toolCard}
                  aria-label={`${tool.name} - ${en ? 'official website (opens in a new tab)' : 'официальный сайт (откроется в новой вкладке)'}`}
                >
                  <span className={`${styles.toolIcon} ${tool.lightPlate ? styles.lightPlate : ''}`}>
                    <Image src={tool.image} alt="" width={28} height={28} />
                  </span>
                  <span className={styles.toolMeta}>
                    <strong>{tool.name}</strong>
                    <span>{tool.company}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.closing}>
          <div className={styles.closingCopy}>
            <h2>{en ? 'Have an AI task?' : 'Есть задача для AI?'}</h2>
            <p>
              {en
                ? 'Let’s discuss how to integrate it into your product or team workflow.'
                : 'Обсудим, как встроить её в продукт или рабочий процесс команды.'}
            </p>
          </div>
          <Link href="/contacts" className={styles.closingAction}>
            <span>{en ? 'Get in touch' : 'Связаться'}</span>
            <span className={styles.actionIcon} aria-hidden="true">
              <ArrowIcon direction="right" />
            </span>
          </Link>
        </section>
      </div>
    </Meta>
  );
};

export default Ai;
