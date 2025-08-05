import React from 'react'
import { useTranslation } from 'react-i18next'
import food1 from '../assets/Food Photo.png'
import food2 from '../assets/Image.png'
import food3 from '../assets/Food Photo (1).png'
import food4 from '../assets/Image (1).png'

const Section1 = () => {
  const { t, i18n } = useTranslation();
  return (
    <div>
        <div className="main mt-[80px] flex items-center justify-around h-screen">
            <div className="box w-[360px] h-[420px] ">
                <img className='w-[360px] h-[301px] rounded-[16px]' src={food1} alt="" />
                <h1 className='mt-[32px] mb-[32px] text-[22px]'>{t('food1')}</h1>
                <p className='w-[204px] h-[42px] bg-[#F1722833] text-orange-600 text-center items-center pt-[10px] rounded-[10px]'>{t('time')}</p>
            </div>

            <div className="box w-[360px] h-[420px] ">
                <img className='w-[360px] h-[301px] rounded-[16px]' src={food2} alt="" />
                <h1 className='mt-[32px] mb-[32px] text-[22px]'>{t('food1')}</h1>
                <p className='w-[204px] h-[42px] bg-[#F1722833] text-orange-600 text-center items-center pt-[10px] rounded-[10px]'>{t('time')}</p>
            </div>

            <div className="box w-[360px] h-[420px] ">
                <img className='w-[360px] h-[301px] rounded-[16px]' src={food3} alt="" />
                <h1 className='mt-[32px] mb-[32px] text-[22px]'>{t('food1')}</h1>
                <p className='w-[204px] h-[42px] bg-[#F1722833] text-orange-600 text-center items-center pt-[10px] rounded-[10px]'>{t('time')}</p>
            </div>

            <div className="box w-[360px] h-[420px] ">
                <img className='w-[360px] h-[301px] rounded-[16px]' src={food4} alt="" />
                <h1 className='mt-[32px] mb-[32px] text-[22px]'>{t('food1')}</h1>
                <p className='w-[204px] h-[42px] bg-[#F1722833] text-orange-600 text-center items-center pt-[10px] rounded-[10px]'>{t('time')}</p>
            </div>
        </div>
    </div>
  )
}

export default Section1