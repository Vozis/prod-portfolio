import Image from 'next/image';

import styles from '@/pages/projects/project.module.scss';

const visuals = {
  'recom-documents': {
    src: '/images/projects/recom/recom-06.webp',
    ru: 'Документооборот Recom',
    en: 'Recom document workflow',
  },
  'igaming-module': {
    src: '/images/projects/igaming/igaming-02.webp',
    ru: 'Модуль платформы',
    en: 'Platform module',
  },
};

export const PROJECT_GALLERIES: Partial<
  Record<string, { src: string; ru: string; en: string; tall?: boolean }[]>
> = {
  aipie: [
    {
      src: '/images/projects/aipie/home.webp',
      ru: 'Главная страница AIpie',
      en: 'AIpie homepage',
    },
    {
      src: '/images/projects/aipie/integrations.webp',
      ru: 'Интеграции с мессенджерами',
      en: 'Messaging integrations',
    },
    {
      src: '/images/projects/aipie/assistant.webp',
      ru: 'Возможности AI-ассистента',
      en: 'AI assistant features',
    },
  ],
  recom: [
    {
      src: '/images/projects/recom/recom-01.webp',
      ru: 'Интерфейс Recom - экран 1',
      en: 'Recom interface - screen 1',
    },
    {
      src: '/images/projects/recom/recom-02.webp',
      ru: 'Интерфейс Recom - экран 2',
      en: 'Recom interface - screen 2',
    },
    {
      src: '/images/projects/recom/recom-03.webp',
      ru: 'Интерфейс Recom - экран 3',
      en: 'Recom interface - screen 3',
    },
    {
      src: '/images/projects/recom/recom-04.webp',
      ru: 'Интерфейс Recom - экран 4',
      en: 'Recom interface - screen 4',
    },
    {
      src: '/images/projects/recom/recom-05.webp',
      ru: 'Интерфейс Recom - экран 5',
      en: 'Recom interface - screen 5',
    },
  ],
  'mhs-one': [
    {
      src: '/images/projects/mhs-one/mhs-one-01.webp',
      ru: 'Интерфейс MHS One - экран 1',
      en: 'MHS One interface - screen 1',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-02.webp',
      ru: 'Интерфейс MHS One - экран 2',
      en: 'MHS One interface - screen 2',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-03.webp',
      ru: 'Интерфейс MHS One - экран 3',
      en: 'MHS One interface - screen 3',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-04.webp',
      ru: 'Интерфейс MHS One - экран 4',
      en: 'MHS One interface - screen 4',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-05.webp',
      ru: 'Интерфейс MHS One - экран 5',
      en: 'MHS One interface - screen 5',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-06.webp',
      ru: 'Интерфейс MHS One - экран 6',
      en: 'MHS One interface - screen 6',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-07.webp',
      ru: 'Интерфейс MHS One - экран 7',
      en: 'MHS One interface - screen 7',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-08.webp',
      ru: 'Интерфейс MHS One - экран 8',
      en: 'MHS One interface - screen 8',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-09.webp',
      ru: 'Интерфейс MHS One - экран 9',
      en: 'MHS One interface - screen 9',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-10.webp',
      ru: 'Интерфейс MHS One - экран 10',
      en: 'MHS One interface - screen 10',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-11.webp',
      ru: 'Интерфейс MHS One - экран 11',
      en: 'MHS One interface - screen 11',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-12.webp',
      ru: 'Интерфейс MHS One - экран 12',
      en: 'MHS One interface - screen 12',
    },
  ],
  'mhs-erp': [
    {
      src: '/images/projects/mhs-tracker/mhs-erp-01.webp',
      tall: true,
      ru: 'Интерфейс MHS ERP - экран 1',
      en: 'MHS ERP interface - screen 1',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-02.webp',
      tall: true,
      ru: 'Интерфейс MHS ERP - экран 2',
      en: 'MHS ERP interface - screen 2',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-03.webp',
      tall: true,
      ru: 'Интерфейс MHS ERP - экран 3',
      en: 'MHS ERP interface - screen 3',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-04.webp',
      tall: true,
      ru: 'Интерфейс MHS ERP - экран 4',
      en: 'MHS ERP interface - screen 4',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-05.webp',
      tall: true,
      ru: 'Интерфейс MHS ERP - экран 5',
      en: 'MHS ERP interface - screen 5',
    },
  ],
  parts: [
    {
      src: '/images/projects/mhs-parts/mhs-parts-01.webp',
      ru: 'Интерфейс Parts - экран 1',
      en: 'Parts interface - screen 1',
    },
    {
      src: '/images/projects/mhs-parts/mhs-parts-02.webp',
      ru: 'Интерфейс Parts - экран 2',
      en: 'Parts interface - screen 2',
    },
  ],
  'the-mhs': [
    {
      src: '/images/projects/mhs-site/the-mhs-01.webp',
      ru: 'Интерфейс THE MHS - экран 1',
      en: 'THE MHS interface - screen 1',
    },
    {
      src: '/images/projects/mhs-site/the-mhs-02.webp',
      ru: 'Интерфейс THE MHS - экран 2',
      en: 'THE MHS interface - screen 2',
    },
    {
      src: '/images/projects/mhs-site/the-mhs-03.webp',
      ru: 'Интерфейс THE MHS - экран 3',
      en: 'THE MHS interface - screen 3',
    },
    {
      src: '/images/projects/mhs-site/the-mhs-04.webp',
      tall: true,
      ru: 'Интерфейс THE MHS - экран 4',
      en: 'THE MHS interface - screen 4',
    },
  ],
  igaming: [
    {
      src: '/images/projects/igaming/igaming-01.webp',
      ru: 'Интерфейс iGaming-платформы - экран 1',
      en: 'iGaming platform interface - screen 1',
    },
    {
      src: '/images/projects/igaming/igaming-03.webp',
      ru: 'Интерфейс iGaming-платформы - экран 3',
      en: 'iGaming platform interface - screen 3',
    },
    {
      src: '/images/projects/igaming/igaming-04.webp',
      ru: 'Интерфейс iGaming-платформы - экран 4',
      en: 'iGaming platform interface - screen 4',
    },
    {
      src: '/images/projects/igaming/igaming-05.webp',
      ru: 'Интерфейс iGaming-платформы - экран 5',
      en: 'iGaming platform interface - screen 5',
    },
    {
      src: '/images/projects/igaming/igaming-06.webp',
      ru: 'Интерфейс iGaming-платформы - экран 6',
      en: 'iGaming platform interface - screen 6',
    },
  ],
  'v-sporte': [
    {
      src: '/images/projects/sport/home.webp',
      ru: 'Главная страница платформы',
      en: 'Platform main screen',
    },
    {
      src: '/images/projects/sport/event.webp',
      ru: 'Карточка спортивного события',
      en: 'Sports event view',
    },
    {
      src: '/images/projects/sport/schema.webp',
      ru: 'Турнирные таблицы и данные',
      en: 'Tables and standings',
    },
  ],
  'online-cinema': [
    {
      src: '/images/projects/cinema/storefront.webp',
      ru: 'Витрина онлайн-кинотеатра',
      en: 'Cinema storefront',
    },
    {
      src: '/images/projects/cinema/admin.webp',
      ru: 'Панель администратора',
      en: 'Admin panel',
    },
    {
      src: '/images/projects/cinema/editor.webp',
      ru: 'Редактирование карточек фильмов',
      en: 'Movie editor',
    },
  ],
  wedding: [
    {
      src: '/images/projects/wedding/hero.webp',
      ru: 'Первый экран приглашения',
      en: 'Wedding invitation hero',
    },
    {
      src: '/images/projects/wedding/schedule.webp',
      ru: 'Программа и детали дня',
      en: 'Schedule and details',
    },
    {
      src: '/images/projects/wedding/rsvp.webp',
      ru: 'Форма подтверждения участия',
      en: 'RSVP form',
    },
  ],
  'telegram-school-bot': [
    {
      src: '/images/projects/telegram-bot/start.webp',
      ru: 'Стартовый экран бота',
      en: 'Bot start screen',
    },
    {
      src: '/images/projects/telegram-bot/schedule.webp',
      ru: 'Просмотр расписания',
      en: 'Schedule view',
    },
    {
      src: '/images/projects/telegram-bot/admin.webp',
      ru: 'Администрирование и рассылки',
      en: 'Admin and broadcasts',
    },
  ],
};

export default function ProjectVisual({
  name,
  en,
}: {
  name: keyof typeof visuals;
  en: boolean;
}) {
  const visual = visuals[name];
  return (
    <figure className={styles.projectImage}>
      <Image
        src={visual.src}
        alt={en ? visual.en : visual.ru}
        width={1400}
        height={800}
        sizes="(max-width: 700px) 100vw, 1100px"
      />
    </figure>
  );
}

export function ProjectGallery({ slug, en }: { slug: string; en: boolean }) {
  const items = PROJECT_GALLERIES[slug];
  if (!items || items.length === 0) return null;
  const allTall = items.every(item => item.tall);

  return (
    <div
      className={`${styles.gallery} ${allTall ? styles.galleryTall : ''}`}
    >
      {items.map((item, idx) => (
        <figure
          key={item.src}
          className={`${styles.galleryItem} ${item.tall ? styles.tall : idx === 0 ? styles.galleryLead : ''}`}
        >
          <Image
            src={item.src}
            alt={en ? item.en : item.ru}
            width={1400}
            height={item.tall ? 2200 : 850}
            loading={idx === 0 ? 'eager' : 'lazy'}
            sizes={
              idx === 0
                ? '(max-width: 768px) 100vw, 1100px'
                : '(max-width: 768px) 100vw, 540px'
            }
          />
          <figcaption>{en ? item.en : item.ru}</figcaption>
        </figure>
      ))}
    </div>
  );
}
