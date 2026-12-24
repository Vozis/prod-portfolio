import { FaArrowDown } from '@react-icons/all-files/fa/FaArrowDown';
import { FaArrowUp } from '@react-icons/all-files/fa/FaArrowUp';
import { useTranslations } from 'next-intl';
import React, { FC, useRef, useState } from 'react';
import 'swiper/css';
import { Virtual } from 'swiper/modules';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { useMediaQuery } from 'usehooks-ts';

import SliderItem from '@/ui/slider/SliderItem';

import { IProjectItem } from '@/shared/types/projects.interface';

import styles from './Slider.module.scss';

const Slider: FC<{ items: IProjectItem[] }> = ({ items }) => {
  const t = useTranslations('home');
  const isMobile = useMediaQuery('(max-width:900px)');
  const ref = useRef<SwiperRef>(null);
  const [active, setActive] = useState(0);
  return (
    <div className={styles.sliderShell}>
      <Swiper
        ref={ref}
        className={styles.slider}
        centeredSlides
        initialSlide={0}
        autoHeight={isMobile}
        spaceBetween={isMobile ? 20 : 50}
        slidesPerView={1}
        direction={isMobile ? 'horizontal' : 'vertical'}
        modules={[Virtual]}
        virtual
        onSlideChange={swiper => setActive(swiper.activeIndex)}
        style={{
          height: !isMobile
            ? 'min(620px, max(500px, calc(100dvh - 200px)))'
            : 'auto',
        }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={item.id} virtualIndex={index}>
            <SliderItem slide={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div
        className={`${styles.navigation} ${isMobile ? styles.mobileNavigation : items[active]?.slug === 'igaming' ? styles.onDark : ''}`}
      >
        <span className={styles.counter} aria-live="polite">
          {String(active + 1).padStart(2, '0')} <span>/</span>{' '}
          {String(items.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          aria-label={t('previous')}
          disabled={active === 0}
          onClick={() => ref.current?.swiper.slidePrev()}
        >
          <FaArrowUp />
        </button>
        <button
          type="button"
          aria-label={t('next')}
          disabled={active === items.length - 1}
          onClick={() => ref.current?.swiper.slideNext()}
        >
          <FaArrowDown />
        </button>
      </div>
    </div>
  );
};
export default Slider;
