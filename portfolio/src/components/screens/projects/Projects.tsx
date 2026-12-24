import { useRouter } from 'next/router';
import { FC } from 'react';
import { useTranslations } from 'next-intl';

import Cards from '@/ui/cards/Cards';
import MarqueeEl from '@/ui/marquee/MarqueeEl';
import { marqueeData } from '@/ui/marquee/marquee.data';

import Meta from '@/utils/meta/Meta';

import styles from './Projects.module.scss';

const Projects: FC = () => {
  const t = useTranslations('projects');
  const en = useRouter().locale === 'en';

  return (
    <Meta title={t('title')} description={t('intro')}>
      <div className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{en ? 'Selected & full archive' : 'Портфолио'}</p>
          <h1>{t('title')}<span>.</span></h1>
          <p className={styles.lead}>{t('intro')}</p>
        </header>

        <div className={styles.marqueeWrap}>
          <MarqueeEl items={marqueeData} />
        </div>

        <Cards />
      </div>
    </Meta>
  );
};

export default Projects;
