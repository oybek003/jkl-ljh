import React from 'react'
import { useTranslation } from 'react-i18next'
import pizza from '../assets/Image (2).png'

const Search = () => {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <h1 className='text-[32px] text-center mt-[80px] mb-[32px]'>{t('search2')}</h1>

      <div className="img flex justify-center items-center flex-wrap gap-[32px]">
        <div className="box text-center">
            <img className='rounded-[100px] w-[218px] h-[218px]' src={pizza} alt="" />
            <h1>{t('pizza')}</h1>
        </div>
        <div className="box text-center">
            <img className='rounded-[100px] w-[218px] h-[218px]' src={pizza} alt="" />
            <h1>{t('pizza')}</h1>
        </div>
        <div className="box text-center">
            <img className='rounded-[100px] w-[218px] h-[218px]' src={pizza} alt="" />
            <h1>{t('pizza')}</h1>
        </div>
        <div className="box text-center">
            <img className='rounded-[100px] w-[218px] h-[218px]' src={pizza} alt="" />
            <h1>{t('pizza')}</h1>
        </div>
        <div className="box text-center">
            <img className='rounded-[100px] w-[218px] h-[218px]' src={pizza} alt="" />
            <h1>{t('pizza')}</h1>
        </div>
      </div>
    </div>
  )
}

export default Search
