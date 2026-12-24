import { FC } from 'react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { Swiper, SwiperSlide } from 'swiper/react';

import GalleryItem from '@/ui/gallery/gallery-list/gallery-item/GalleryItem';

import { useMediaQuery } from '@/hooks/useMediaQueries';
import {EffectFade, Keyboard} from 'swiper/modules';

const GalleryList: FC = () => {
  const isMobile = useMediaQuery('(max-width:425px)');


  return (
    <>
      <Swiper
        direction={'vertical'}
        height={200}
        spaceBetween={30}
        slidesPerView={1}
        effect={'cards'}
        modules={[EffectFade, Keyboard]}
      >
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
        <SwiperSlide>
          <GalleryItem />
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default GalleryList;
