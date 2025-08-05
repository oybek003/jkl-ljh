import React from 'react'
import { useTranslation } from 'react-i18next'
import { MdLocationPin } from "react-icons/md";
import { MdOutlineMenuBook } from "react-icons/md";
import { RiBillFill } from "react-icons/ri";
import { GiHotMeal } from "react-icons/gi";


const Section2 = () => {
  const { t, i18n } = useTranslation();
  return (
    <div>
      <div className="main bg-[#FFCE67] h-[500px]">
        <h1 className='text-center text-[43px] text-orange-600 pt-[80px]'>{t('h1')}</h1>
        
        <div className="img flex justify-center items-center text-[150px] mt-[71px] gap-[80px] text-yellow-600">
            <div className="box flex flex-col-reverse justify-center items-center">
                            <p className='text-[18px] text-center'>{t('p2')}</p>

                <h1 className='text-[22px]'>{t('loc')}</h1>
                <MdLocationPin />
            </div>
            <div className="box flex flex-col-reverse justify-center items-center">
                            <p className='text-[18px] text-center'>{t('p2')}</p>

                <h1 className='text-[22px]'>{t('menu')}</h1>
                <MdOutlineMenuBook />
            </div>
            <div className="box flex flex-col-reverse justify-center items-center">
                                        <p className='text-[18px] text-center'>{t('p2')}</p>

                    <h1 className='text-[22px]'>{t('order')}</h1>
            <div className="">
            <RiBillFill />
            </div>
            </div>

            <div className="box flex flex-col-reverse justify-center items-center">
                                <p className='text-[18px] text-center'>{t('p2')}</p>
                <h1 className='text-[22px]'>{t('pay')}</h1>
                <div className="">
                    <GiHotMeal />
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Section2
