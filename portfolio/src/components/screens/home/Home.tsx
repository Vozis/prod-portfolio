import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { FC, memo } from 'react';

import LazyComponent from '@/ui/LazyComponent';
import Cover from '@/ui/cover/Cover';

import { projectsData } from '@/store/projects.data';

import Meta from '@/utils/meta/Meta';

import styles from './Home.module.scss';
import { translateProject } from '@/content/projects/en/overview';

const DynamicSlider = dynamic(() => import('@/ui/slider/Slider'), {
  ssr: false,
});

const featuredSlugs = new Set([
  'recompro',
  'igaming',
  'mhs-one',
  'the-mhs',
  'mhs-erp',
  'parts',
  'mhs-chat-summary-bot',
  'mhs-lead-bot',
]);

const Home: FC = memo(() => {
  const { locale } = useRouter();
  return (
    <Meta
      title={
        locale === 'en'
          ? 'Ilya Sizov - Full-stack developer'
          : 'Илья Сизов - Full-stack разработчик'
      }
      description={
        locale === 'en'
          ? 'Full-stack developer portfolio: web applications, business platforms and Telegram bots.'
          : 'Портфолио full-stack разработчика: веб-приложения, бизнес-платформы и Telegram-боты.'
      }
    >
      <div className={styles.home}>
        <Cover />
        <LazyComponent rootMargin="50px">
          <DynamicSlider
            items={projectsData
              .filter(project => featuredSlugs.has(project.slug))
              .map(project =>
                locale === 'en' ? translateProject(project) : project,
              )}
          />
        </LazyComponent>
      </div>
    </Meta>
  );
});
Home.displayName = 'Home';
export default Home;
