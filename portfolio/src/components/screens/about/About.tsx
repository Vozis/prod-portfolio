import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC } from 'react';

import ArrowIcon from '@/components/ui/ArrowIcon';
import Meta from '@/utils/meta/Meta';

import styles from './About.module.scss';

const About: FC = () => {
  const en = useRouter().locale === 'en';

  const pillars = [
    {
      title: en ? 'Frontend & Interfaces' : 'Frontend и интерфейсы',
      description: en
        ? 'Product interfaces, dashboards, design systems and interactive flows with attention to speed and clarity.'
        : 'Продуктовые интерфейсы, админки, дизайн-системы и сложные пользовательские сценарии с фокусом на скорость и удобство.',
      stack: 'Next.js · React · TypeScript · Tailwind · SCSS',
    },
    {
      title: en ? 'Backend & Integrations' : 'Backend и интеграции',
      description: en
        ? 'API services, payment and provider integrations, document generation, microservices and gRPC communication.'
        : 'Серверная логика, платёжные и игровые интеграции, генерация документов, микросервисы и взаимодействие по gRPC.',
      stack: 'NestJS · Express · Go · Python · Prisma · gRPC',
    },
    {
      title: en ? 'Data & Messaging' : 'Данные и очереди',
      description: en
        ? 'Relational and analytical databases, event pipelines, batch inserts and reliable background processing.'
        : 'Реляционные и аналитические базы, потоковая обработка событий, пакетная запись и фоновые очереди задач.',
      stack: 'PostgreSQL · MySQL · ClickHouse · RabbitMQ · NATS',
    },
    {
      title: en ? 'DevOps & AI' : 'DevOps и AI',
      description: en
        ? 'Deployment, servers, backups, mail infrastructure, as well as AI agents, summaries and assistant workflows.'
        : 'Развёртывание, настройка серверов, резервное копирование, своя почта, а также AI-агенты, сводки и ассистенты.',
      stack: 'Docker · Nginx · Linux · AI Agents · LLM API',
    },
  ];

  const experience = [
    {
      period: en ? '2023 - present' : '2023 - н.в.',
      name: en ? 'Product & Full-stack Development' : 'Продуктовая full-stack разработка',
      role: en
        ? 'iGaming, Recom, MHS - platforms, microservices, integrations, DevOps'
        : 'iGaming, Recom, MHS - платформы, микросервисы, интеграции, DevOps',
    },
    {
      period: '2023',
      name: en ? 'V Sporte | Startup' : 'В спорте | Стартап',
      role: en ? 'Full-stack development' : 'Full-stack разработка',
    },
    {
      period: '2021 - 2022',
      name: 'GeekBrains',
      role: en ? 'Full-stack development' : 'Full-stack разработка',
    },
    {
      period: '2021 - 2022',
      name: en ? 'CYBERGEO' : 'КИБЕРГЕО',
      role: en ? 'Design | Frontend' : 'Дизайн | вёрстка',
    },
    {
      period: '2020 - 2022',
      name: en ? 'Freelance' : 'Фриланс',
      role: en ? 'Design' : 'Дизайн',
    },
  ];

  const education = [
    {
      period: '2021 - 2022',
      name: 'GeekBrains',
      role: en ? 'Full-stack JS development' : 'Full-Stack JS разработка',
    },
    {
      period: '2014 - 2019',
      name: en ? 'STU (SGUPS)' : 'СГУПС',
      role: en ? 'Bridge engineering' : 'Мостостроение',
    },
  ];

  return (
    <Meta
      title={en ? 'About' : 'Обо мне'}
      description={
        en
          ? 'Experience, skills and education of full-stack developer Ilya Sizov.'
          : 'Опыт, ключевые направления и образование Ильи Сизова, full-stack разработчика.'
      }
    >
      <div className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{en ? 'About' : 'Обо мне'}</p>
            <h1>
              {en ? 'More than' : 'Больше, чем'}
              <br />
              <span>{en ? 'just code.' : 'в двух словах.'}</span>
            </h1>
            <p className={styles.lead}>
              {en
                ? 'I build web applications, business platforms and bots, working across frontend, backend, integrations, infrastructure and AI tools. I enjoy complex tasks and products people rely on every day.'
                : 'Разрабатываю веб-приложения, бизнес-платформы и ботов. Работаю с клиентской и серверной частью, интеграциями, инфраструктурой и AI-инструментами. Интересны сложные задачи и продукты, которыми пользуются каждый день.'}
            </p>
            <div className={styles.actions}>
              <Link href="/projects" className={styles.primaryAction}>
                <span>{en ? 'Explore projects' : 'Смотреть проекты'}</span>
                <span className={styles.actionIcon} aria-hidden="true">
                  <ArrowIcon direction="right" />
                </span>
              </Link>
              <Link href="/contacts" className={styles.secondaryAction}>
                {en ? 'Get in touch' : 'Связаться'}
              </Link>
            </div>
          </div>

          <div className={styles.photoWrap}>
            <Image
              src="/images/me.webp"
              alt={en ? 'Ilya Sizov portrait' : 'Фотография Ильи Сизова'}
              width={480}
              height={600}
              priority
              sizes="(max-width: 820px) 100vw, 380px"
            />
          </div>
        </header>

        <section className={styles.pillarsSection} aria-labelledby="pillars-title">
          <div className={styles.sectionHeading}>
            <h2 id="pillars-title">{en ? 'What I work with' : 'Направления работы'}</h2>
            <p>
              {en
                ? 'Full product cycle from interface design and backend architecture to deployment and maintenance.'
                : 'Полный цикл разработки: от проектирования интерфейсов и серверной архитектуры до запуска и поддержки.'}
            </p>
          </div>
          <div className={styles.pillarsGrid}>
            {pillars.map(pillar => (
              <article key={pillar.title} className={styles.pillarCard}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <span className={styles.pillarStack}>{pillar.stack}</span>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.timelineSection} aria-label={en ? 'Experience and education' : 'Опыт и образование'}>
          <div className={styles.timelineColumn}>
            <h2>{en ? 'Work experience' : 'Опыт работы'}</h2>
            <ul className={styles.timelineList}>
              {experience.map(item => (
                <li key={`${item.period}-${item.name}`}>
                  <span className={styles.period}>{item.period}</span>
                  <div className={styles.entryBody}>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.timelineColumn}>
            <h2>{en ? 'Education' : 'Образование'}</h2>
            <ul className={styles.timelineList}>
              {education.map(item => (
                <li key={`${item.period}-${item.name}`}>
                  <span className={styles.period}>{item.period}</span>
                  <div className={styles.entryBody}>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.closing}>
          <div>
            <h2>{en ? 'Want to see it in action?' : 'Посмотрим проекты?'}</h2>
            <p>
              {en
                ? 'Explore detailed case studies or reach out directly to discuss your task.'
                : 'Изучите подробные кейсы с архитектурой или напишите, чтобы обсудить вашу задачу.'}
            </p>
          </div>
          <div className={styles.closingLinks}>
            <Link href="/projects">
              {en ? 'All projects' : 'Все проекты'} <span aria-hidden="true"><ArrowIcon direction="right" /></span>
            </Link>
            <Link href="/contacts">
              {en ? 'Contacts' : 'Контакты'} <span aria-hidden="true"><ArrowIcon direction="right" /></span>
            </Link>
          </div>
        </section>
      </div>
    </Meta>
  );
};

export default About;
