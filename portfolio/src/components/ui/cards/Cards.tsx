import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useMemo, useState } from 'react';

import ArrowIcon from '@/components/ui/ArrowIcon';
import GameCovers from '@/components/screens/project/GameCovers';

import { IProjectItem } from '@/shared/types/projects.interface';

import { projectsData } from '@/store/projects.data';

import { onlyText } from '@/utils/text/clearText';

import styles from './Cards.module.scss';
import { translateProject } from '@/content/projects/en/overview';

type FilterKey = 'all' | 'platforms' | 'bots' | 'earlier';
type CardTone = 'burgundy' | 'soft' | 'blush' | 'dark' | 'surface';

const BOT_SLUGS = new Set([
  'mhs-chat-summary-bot',
  'mhs-lead-bot',
  'telegram-school-bot',
]);
const EARLIER_SLUGS = new Set(['v-sporte', 'online-cinema', 'wedding']);

const BENTO_ORDER = [
  'recom',
  'mhs-one',
  'aipie',
  'aipie-beauty',
  'mhs-erp',
  'igaming',
  'parts',
  'the-mhs',
  'mhs-chat-summary-bot',
  'mhs-lead-bot',
  'telegram-school-bot',
  'v-sporte',
  'online-cinema',
  'wedding',
];

const WIDE_SLUGS = new Set([
  'aipie',
  'recom',
  'igaming',
  'parts',
  'mhs-chat-summary-bot',
  'v-sporte',
  'wedding',
]);

const CARD_TONE: Record<string, CardTone> = {
  aipie: 'dark',
  'aipie-beauty': 'blush',
  recom: 'burgundy',
  'mhs-one': 'soft',
  'mhs-erp': 'surface',
  igaming: 'dark',
  parts: 'blush',
  'the-mhs': 'surface',
  'mhs-chat-summary-bot': 'soft',
  'mhs-lead-bot': 'surface',
  'telegram-school-bot': 'blush',
  'v-sporte': 'surface',
  'online-cinema': 'soft',
  wedding: 'surface',
};

const HIGHLIGHTS: Record<string, { ru: string[]; en: string[] }> = {
  recom: {
    ru: ['Учёт объектов', 'Документооборот', 'Своя почта', 'DevOps'],
    en: ['Real estate', 'Documents', 'Own mail', 'DevOps'],
  },
  igaming: {
    ru: ['Go & gRPC', 'ClickHouse', 'NATS', 'RabbitMQ'],
    en: ['Go & gRPC', 'ClickHouse', 'NATS', 'RabbitMQ'],
  },
  'mhs-one': {
    ru: ['Модульное ядро', 'Транскрибация', 'AI-сводки'],
    en: ['Modular core', 'Transcription', 'AI summaries'],
  },
  parts: {
    ru: ['B2B-каталог', 'Заказы', 'VIN-боты'],
    en: ['B2B catalog', 'Orders', 'VIN bots'],
  },
  'mhs-chat-summary-bot': {
    ru: ['Telegram · Go', 'AI-сводки', 'Ссылки на сообщения'],
    en: ['Telegram · Go', 'AI summaries', 'Message links'],
  },
};

const artwork: Record<string, string> = {
  recom: '/images/projects/recom/recom-04.webp',
  'mhs-one': '/images/projects/mhs-one/mhs-one-02.webp',
  aipie: '/images/projects/aipie/home.webp',
  'mhs-erp': '/images/projects/mhs-tracker/mhs-erp-02.webp',
  parts: '/images/projects/mhs-parts/mhs-parts-01.webp',
  'the-mhs': '/images/projects/mhs-site/the-mhs-01.webp',
  'telegram-school-bot': '/images/projects/telegram-bot/schedule.webp',
  'v-sporte': '/images/projects/sport/home.webp',
  'online-cinema': '/images/projects/cinema/storefront.webp',
  wedding: '/images/projects/wedding/hero.webp',
};

const Cards: FC = () => {
  const { locale } = useRouter();
  const en = locale === 'en';
  const t = useTranslations('projects');
  const [filter, setFilter] = useState<FilterKey>('all');

  const orderedProjects = useMemo(() => {
    const localized = projectsData.map(original =>
      en ? translateProject(original) : original,
    );
    const orderIndex = new Map(BENTO_ORDER.map((slug, idx) => [slug, idx]));
    return [...localized].sort(
      (a, b) =>
        (orderIndex.get(a.slug) ?? 999) - (orderIndex.get(b.slug) ?? 999),
    );
  }, [en]);

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: en ? 'All' : 'Все', count: orderedProjects.length },
    {
      key: 'platforms',
      label: en ? 'Platforms & Web' : 'Платформы и веб',
      count: orderedProjects.filter(
        p => !BOT_SLUGS.has(p.slug) && !EARLIER_SLUGS.has(p.slug),
      ).length,
    },
    {
      key: 'bots',
      label: en ? 'Bots & AI' : 'Боты и AI',
      count: orderedProjects.filter(p => BOT_SLUGS.has(p.slug)).length,
    },
    {
      key: 'earlier',
      label: en ? 'Earlier work' : 'Ранние',
      count: orderedProjects.filter(p => EARLIER_SLUGS.has(p.slug)).length,
    },
  ];

  const visibleProjects = useMemo(() => {
    if (filter === 'platforms') {
      return orderedProjects.filter(
        p => !BOT_SLUGS.has(p.slug) && !EARLIER_SLUGS.has(p.slug),
      );
    }
    if (filter === 'bots') {
      return orderedProjects.filter(p => BOT_SLUGS.has(p.slug));
    }
    if (filter === 'earlier') {
      return orderedProjects.filter(p => EARLIER_SLUGS.has(p.slug));
    }
    return orderedProjects;
  }, [filter, orderedProjects]);

  const useBentoSpans = filter === 'all' || filter === 'platforms';

  const renderCard = (item: IProjectItem) => {
    const isWide = useBentoSpans && WIDE_SLUGS.has(item.slug);
    const tone = CARD_TONE[item.slug] ?? 'surface';
    const image = artwork[item.slug];
    const isIgaming = item.slug === 'igaming';
    const highlights = HIGHLIGHTS[item.slug]
      ? en
        ? HIGHLIGHTS[item.slug].en
        : HIGHLIGHTS[item.slug].ru
      : [];

    return (
      <article
        key={item.id}
        className={`${styles.card} ${styles[`tone_${tone}`]} ${isWide ? styles.wide : ''} ${isIgaming ? styles.igaming : ''} ${image || isIgaming ? styles.hasImage : ''}`}
      >
        <Link href={`/projects/${item.slug}`} className={styles.cardLink}>
          <div className={styles.content}>
            <p className={styles.category}>{item.category}</p>
            <h2 className={styles.header}>{item.title}</h2>
            <p className={styles.description}>
              {onlyText(item.shortDescription)}
            </p>

            {highlights.length > 0 && (
              <ul
                className={styles.highlights}
                aria-label={en ? 'Key areas' : 'Ключевые направления'}
              >
                {highlights.map(chip => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            )}

            <span className={styles.more}>
              <span>{t('more')}</span>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowIcon direction="right" />
              </span>
            </span>
          </div>
          {isIgaming && (
            <div className={styles.covers}>
              <GameCovers />
            </div>
          )}
          {image && (
            <div className={styles.preview}>
              <Image
                src={image}
                alt=""
                fill
                sizes={
                  isWide
                    ? '(max-width: 960px) 100vw, 560px'
                    : '(max-width: 640px) 100vw, 400px'
                }
              />
            </div>
          )}
        </Link>
      </article>
    );
  };

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.filters}
        role="group"
        aria-label={en ? 'Filter projects' : 'Фильтр проектов'}
      >
        {filters.map(item => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={`${styles.filterTab} ${filter === item.key ? styles.activeTab : ''}`}
          >
            <span>{item.label}</span>
            <span className={styles.filterCount}>{item.count}</span>
          </button>
        ))}
      </div>

      <div className={styles.bentoGrid}>{visibleProjects.map(renderCard)}</div>
    </div>
  );
};

export default Cards;
