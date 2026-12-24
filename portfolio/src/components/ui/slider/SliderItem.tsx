import parse from 'html-react-parser';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { FC } from 'react';

import ArrowIcon from '@/components/ui/ArrowIcon';
import { IProjectItem } from '@/shared/types/projects.interface';

import styles from './Slider.module.scss';

const SliderItem: FC<{ slide: IProjectItem }> = ({ slide }) => {
  const t = useTranslations('home');
  return (
    <Link
      href={`/projects/${slide.slug}`}
      className={`${styles.slideContent} ${slide.slug === 'igaming' ? styles.igaming : ''}`}
    >
      <div className={styles.slideTop}>
        <span>{t('featured')}</span>
        <span aria-hidden="true"><ArrowIcon /></span>
      </div>
      <div className={styles.typeArt} aria-hidden="true">
        {slide.title}
      </div>
      <div className={styles.slideText}>
        <p>{slide.category}</p>
        <h2>{slide.title}</h2>
        <div>{parse(slide.shortDescription)}</div>
        <span className={styles.more}>{t('details')} <ArrowIcon /></span>
      </div>
    </Link>
  );
};
export default SliderItem;
