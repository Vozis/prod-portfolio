import { useTranslations } from 'next-intl';
import Link from 'next/link';

import Meta from '@/utils/meta/Meta';

import styles from './Error.module.scss';

export default function ErrorPage() {
  const t = useTranslations('notFound');
  return (
    <Meta title={t('title')}>
      <div className={styles.error}>
        <p>404</p>
        <h1>
          {t('title')}
          <span>.</span>
        </h1>
        <Link href="/">← {t('home')}</Link>
      </div>
    </Meta>
  );
}
