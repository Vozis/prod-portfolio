import { useLocale } from 'next-intl';
import Image from 'next/image';
import { FC } from 'react';

import LinkButton from '@/ui/button/LinkButton';

import { IDesignItem } from '@/shared/types/design-item.types';

import styles from './CollectionItem.module.scss';
import { designEnglish } from '@/content/design.en';

const CollectionItem: FC<{ item: IDesignItem }> = ({ item }) => {
  const copy = useLocale() === 'en' ? (designEnglish[item.id] ?? item) : item;
  return (
    <div className={styles.collectionItem}>
      <div className={styles.linkImage}>
        <Image
          className={styles.image}
          src={item.imageUrl}
          alt={copy.title}
          fill
          sizes={'(max-width: 700px) 100vw, 360px'}
        />
      </div>
      <div className={styles.linkContent}>
        <p className={styles.linkHead}>{copy.title}</p>
        <p className={styles.linkDescription}>{copy.description}</p>
      </div>
      <div className={styles.linkActions}>
        {item.links.map((item, index) => (
          <LinkButton
            key={index}
            link={item}
            className={'text-white hover:border-white'}
          />
        ))}
      </div>
    </div>
  );
};

export default CollectionItem;
