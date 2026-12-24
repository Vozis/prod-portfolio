import { FC } from 'react';
import { useRouter } from 'next/router';

import Collection from '@/ui/collection/Collection';

import Meta from '@/utils/meta/Meta';

import styles from './Design.module.scss';
import pageStyles from '@/screens/projects/Projects.module.scss';

const Design: FC = () => {
  const en = useRouter().locale === 'en';
  return (
    <Meta title={en ? 'Design' : 'Дизайн'} description={en ? 'Interface design projects by Ilya Sizov.' : 'Дизайн интерфейсов Ильи Сизова.'}>
      <div className={styles.wrapper}>
        <header className={pageStyles.hero}>
          <p className={pageStyles.eyebrow}>{en ? 'Portfolio' : 'Портфолио'}</p>
          <h1>{en ? 'Design' : 'Дизайн'}<span>.</span></h1>
          <p className={pageStyles.lead}>{en ? 'Interfaces, visual concepts and experiments in Figma. A look at how ideas take shape before they become working products.' : 'Интерфейсы, визуальные решения и эксперименты в Figma. Здесь идеи приобретают форму, прежде чем стать работающими продуктами.'}</p>
        </header>
        <Collection />
      </div>
    </Meta>
  );
};

export default Design;
