import React from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import burger from '../assets/burger (2).png';

const SwiperSection = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full px-4 relative">
      <h1 className='text-[32px] text-center mt-[32px] mb-[32px]'>{t('swiper')}</h1>

      <Swiper
        modules={[Navigation]}
        spaceBetween={30}
        slidesPerView={3}
        loop={true}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        className="w-full"
      >
        <SwiperSlide className="flex flex-col items-center">
          <img className='w-[285px] h-[285px] rounded-[12px] ml-[90px]' src={burger} alt="" />
          <h1 className='text-center mt-2'>{t('burger1')}</h1>
          <p className='text-center'>{t('pp')}</p>
        </SwiperSlide>

        <SwiperSlide className="flex flex-col items-center">
          <img className='w-[285px] h-[285px] rounded-[12px] ml-[90px]' src={burger} alt="" />
          <h1 className='text-center mt-2'>{t('burger1')}</h1>
          <p className='text-center'>{t('pp')}</p>
        </SwiperSlide>

        <SwiperSlide className="flex flex-col items-center">
          <img className='w-[285px] h-[285px] rounded-[12px] ml-[90px]' src={burger} alt="" />
          <h1 className='text-center mt-2'>{t('burger1')}</h1>
          <p className='text-center'>{t('pp')}</p>
        </SwiperSlide>

        <SwiperSlide className="flex flex-col items-center">
          <img className='w-[285px] h-[285px] rounded-[12px] ml-[90px]' src={burger} alt="" />
          <h1 className='text-center mt-2'>{t('burger1')}</h1>
          <p className='text-center'>{t('pp')}</p>
        </SwiperSlide>

        <SwiperSlide className="flex flex-col items-center">
          <img className='w-[285px] h-[285px] rounded-[12px] ml-[90px]' src={burger} alt="" />
          <h1 className='text-center mt-2'>{t('burger1')}</h1>
          <p className='text-center'>{t('pp')}</p>
        </SwiperSlide>
      </Swiper>

      {/* Кнопки навигации */}
      <div className="swiper-button-prev absolute top-1/2 left-2 transform -translate-y-1/2 z-10 cursor-pointer" />
      <div className="swiper-button-next absolute top-1/2 right-2 transform -translate-y-1/2 z-10 cursor-pointer" />
    </div>
  );
};

export default SwiperSection;
