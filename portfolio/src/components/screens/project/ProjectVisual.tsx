import Image from 'next/image';

import styles from '@/pages/projects/project.module.scss';

const visuals = {
  'recompro-documents': {
    src: '/images/projects/recom/recompro-screen-06.webp',
    ru: 'Документооборот Recompro',
    en: 'Recompro document workflow',
  },
  'igaming-module': {
    src: '/images/projects/igaming/igaming-screen-02.webp',
    ru: 'Модуль платформы',
    en: 'Platform module',
  },
};

export const PROJECT_GALLERIES: Partial<
  Record<string, { src: string; ru: string; en: string }[]>
> = {
  aipie: [
    {
      src: '/images/projects/aipie-app/1-desktop.webp',
      ru: 'Главная страница AIpie',
      en: 'AIpie homepage',
    },
    {
      src: '/images/projects/aipie-app/3-desktop.webp',
      ru: 'Интеграции с мессенджерами',
      en: 'Messaging integrations',
    },
    {
      src: '/images/projects/aipie-app/5-desktop.webp',
      ru: 'Возможности AI-ассистента',
      en: 'AI assistant features',
    },
  ],
  recompro: [
    {
      src: '/images/projects/recom/recompro-screen-01.webp',
      ru: 'Интерфейс Recompro - экран 1',
      en: 'Recompro interface - screen 1',
    },
    {
      src: '/images/projects/recom/recompro-screen-02.webp',
      ru: 'Интерфейс Recompro - экран 2',
      en: 'Recompro interface - screen 2',
    },
    {
      src: '/images/projects/recom/recompro-screen-03.webp',
      ru: 'Интерфейс Recompro - экран 3',
      en: 'Recompro interface - screen 3',
    },
    {
      src: '/images/projects/recom/recompro-screen-04.webp',
      ru: 'Интерфейс Recompro - экран 4',
      en: 'Recompro interface - screen 4',
    },
    {
      src: '/images/projects/recom/recompro-screen-05.webp',
      ru: 'Интерфейс Recompro - экран 5',
      en: 'Recompro interface - screen 5',
    },
  ],
  'mhs-one': [
    {
      src: '/images/projects/mhs-one/mhs-one-screen-01.webp',
      ru: 'Интерфейс MHS One - экран 1',
      en: 'MHS One interface - screen 1',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-02.webp',
      ru: 'Интерфейс MHS One - экран 2',
      en: 'MHS One interface - screen 2',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-03.webp',
      ru: 'Интерфейс MHS One - экран 3',
      en: 'MHS One interface - screen 3',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-04.webp',
      ru: 'Интерфейс MHS One - экран 4',
      en: 'MHS One interface - screen 4',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-05.webp',
      ru: 'Интерфейс MHS One - экран 5',
      en: 'MHS One interface - screen 5',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-06.webp',
      ru: 'Интерфейс MHS One - экран 6',
      en: 'MHS One interface - screen 6',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-07.webp',
      ru: 'Интерфейс MHS One - экран 7',
      en: 'MHS One interface - screen 7',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-08.webp',
      ru: 'Интерфейс MHS One - экран 8',
      en: 'MHS One interface - screen 8',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-09.webp',
      ru: 'Интерфейс MHS One - экран 9',
      en: 'MHS One interface - screen 9',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-10.webp',
      ru: 'Интерфейс MHS One - экран 10',
      en: 'MHS One interface - screen 10',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-11.webp',
      ru: 'Интерфейс MHS One - экран 11',
      en: 'MHS One interface - screen 11',
    },
    {
      src: '/images/projects/mhs-one/mhs-one-screen-12.webp',
      ru: 'Интерфейс MHS One - экран 12',
      en: 'MHS One interface - screen 12',
    },
  ],
  'mhs-erp': [
    {
      src: '/images/projects/mhs-tracker/mhs-erp-screen-01.webp',
      ru: 'Интерфейс MHS ERP - экран 1',
      en: 'MHS ERP interface - screen 1',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-screen-02.webp',
      ru: 'Интерфейс MHS ERP - экран 2',
      en: 'MHS ERP interface - screen 2',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-screen-03.webp',
      ru: 'Интерфейс MHS ERP - экран 3',
      en: 'MHS ERP interface - screen 3',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-screen-04.webp',
      ru: 'Интерфейс MHS ERP - экран 4',
      en: 'MHS ERP interface - screen 4',
    },
    {
      src: '/images/projects/mhs-tracker/mhs-erp-screen-05.webp',
      ru: 'Интерфейс MHS ERP - экран 5',
      en: 'MHS ERP interface - screen 5',
    },
  ],
  parts: [
    {
      src: '/images/projects/mhs-parts/mhs-parts-screen-01.webp',
      ru: 'Интерфейс Parts - экран 1',
      en: 'Parts interface - screen 1',
    },
    {
      src: '/images/projects/mhs-parts/mhs-parts-screen-02.webp',
      ru: 'Интерфейс Parts - экран 2',
      en: 'Parts interface - screen 2',
    },
  ],
  'the-mhs': [
    {
      src: '/images/projects/mhs-site/the-mhs-screen-01.webp',
      ru: 'Интерфейс THE MHS - экран 1',
      en: 'THE MHS interface - screen 1',
    },
    {
      src: '/images/projects/mhs-site/the-mhs-screen-02.webp',
      ru: 'Интерфейс THE MHS - экран 2',
      en: 'THE MHS interface - screen 2',
    },
    {
      src: '/images/projects/mhs-site/the-mhs-screen-03.webp',
      ru: 'Интерфейс THE MHS - экран 3',
      en: 'THE MHS interface - screen 3',
    },
    {
      src: '/images/projects/mhs-site/the-mhs-screen-04.webp',
      ru: 'Интерфейс THE MHS - экран 4',
      en: 'THE MHS interface - screen 4',
    },
  ],
  igaming: [
    {
      src: '/images/projects/igaming/igaming-screen-01.webp',
      ru: 'Интерфейс iGaming-платформы - экран 1',
      en: 'iGaming platform interface - screen 1',
    },
    {
      src: '/images/projects/igaming/igaming-screen-03.webp',
      ru: 'Интерфейс iGaming-платформы - экран 3',
      en: 'iGaming platform interface - screen 3',
    },
    {
      src: '/images/projects/igaming/igaming-screen-04.webp',
      ru: 'Интерфейс iGaming-платформы - экран 4',
      en: 'iGaming platform interface - screen 4',
    },
    {
      src: '/images/projects/igaming/igaming-screen-05.webp',
      ru: 'Интерфейс iGaming-платформы - экран 5',
      en: 'iGaming platform interface - screen 5',
    },
    {
      src: '/images/projects/igaming/igaming-screen-06.webp',
      ru: 'Интерфейс iGaming-платформы - экран 6',
      en: 'iGaming platform interface - screen 6',
    },
  ],
  'v-sporte': [
    {
      src: '/images/projects/sport/sport-main.webp',
      ru: 'Главная страница платформы',
      en: 'Platform main screen',
    },
    {
      src: '/images/projects/sport/sport-event.webp',
      ru: 'Карточка спортивного события',
      en: 'Sports event view',
    },
    {
      src: '/images/projects/sport/sport-table.webp',
      ru: 'Турнирные таблицы и данные',
      en: 'Tables and standings',
    },
  ],
  'online-cinema': [
    {
      src: '/images/projects/cinema/cinema.webp',
      ru: 'Витрина онлайн-кинотеатра',
      en: 'Cinema storefront',
    },
    {
      src: '/images/projects/cinema/cinema-admin.webp',
      ru: 'Панель администратора',
      en: 'Admin panel',
    },
    {
      src: '/images/projects/cinema/cinema-wysiwyg.webp',
      ru: 'Редактирование карточек фильмов',
      en: 'Movie editor',
    },
  ],
  wedding: [
    {
      src: '/images/projects/wedding/wedding-main.webp',
      ru: 'Первый экран приглашения',
      en: 'Wedding invitation hero',
    },
    {
      src: '/images/projects/wedding/wedding-invite.webp',
      ru: 'Программа и детали дня',
      en: 'Schedule and details',
    },
    {
      src: '/images/projects/wedding/wedding-form.webp',
      ru: 'Форма подтверждения участия',
      en: 'RSVP form',
    },
  ],
  'telegram-school-bot': [
    {
      src: '/images/projects/telegram-bot/bot-start-page.webp',
      ru: 'Стартовый экран бота',
      en: 'Bot start screen',
    },
    {
      src: '/images/projects/telegram-bot/bot-show-schedule.webp',
      ru: 'Просмотр расписания',
      en: 'Schedule view',
    },
    {
      src: '/images/projects/telegram-bot/bot-admin.webp',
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

  return (
    <div className={styles.gallery}>
      {items.map((item, idx) => (
        <figure
          key={item.src}
          className={`${styles.galleryItem} ${idx === 0 ? styles.galleryLead : ''}`}
        >
          <Image
            src={item.src}
            alt={en ? item.en : item.ru}
            width={1400}
            height={850}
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
