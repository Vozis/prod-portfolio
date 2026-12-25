import { useTranslations } from 'next-intl';
import Link from 'next/link';

import ArrowIcon from '@/components/ui/ArrowIcon';
import styles from '@/components/screens/home/Home.module.scss';

const Cover = () => {
  const t = useTranslations('home');
  return (
    <div className={styles.cover}>
      <p className={styles.eyebrow}>{t('name')} / Full-stack developer</p>
      <h1>
        {t('title')} <span>{t('accent')}</span>
      </h1>
      <p className={styles.lead}>{t('lead')}</p>
      <div className={styles.actions}>
        <Link href="/projects" className={styles.primaryAction}>
          <span>{t('projects')}</span>
          <span className={styles.actionIcon} aria-hidden="true">
            <ArrowIcon direction="right" />
          </span>
        </Link>
        <Link href="/ai" className={styles.secondaryAction}>
          <span>{t('ai')}</span>
          <ArrowIcon direction="right" />
        </Link>
      </div>
      <div className={styles.disciplines}>
        <span>Frontend</span>
        <span>Backend</span>
        <span>DevOps</span>
        <span>AI</span>
      </div>
    </div>
  );
};
export default Cover;
