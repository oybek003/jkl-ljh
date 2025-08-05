import React from 'react'
import { useTranslation } from 'react-i18next'
import logooo from '../assets/logooo.png'
import food from '../assets/food.png'


const Header = () => {
  const {t, i18n} = useTranslation();
  return (
    <div>
        <div className="flex justify-between items-center p-5 sticky top-0 bg-white z-10">
        <img src={logooo} alt="" />

        <div className="flex items-center gap-9 p-9">
       <select onChange={(e) => i18n.changeLanguage(e.target.value)}>
        <option value="en">{t('dropdown.en')}</option>
        <option value="ru">{t('dropdown.ru')}</option>
        <option value="uz">{t('dropdown.uz')}</option>
      </select>

      <p>{t('search')}</p>
      <button className='bg-blue-500 text-white px-4 py-2 rounded'>{t('button')}</button>
        </div>
        </div>

        <div className="main bg-yellow-400 flex items-center justify-around h-screen">
          <div className="text">
            <h1 className='text-white text-[48px] mb-[32px]'>{t('h1')}</h1>
            <p className='text-white mb-[32px]'>{t('p')}</p>

            <div className='w-[400px] h-[140px] border-2 border-white pt-[20px] rounded-2xl bg-white'>
              <button className='w-[100px] h-[30px] text-black hover:bg-red-200 rounded-[9px] hover:text-red-400 mb-[10px]'>🏍 {t('inputt')}</button>
                <button className='w-[100px] h-[30px] text-black hover:bg-red-200 rounded-[9px] hover:text-red-400 mb-[10px]'>👜 {t('pickupt')}</button>
            <hr />
            <div className='pt-[20px] pl-[5px]'>
                <input type="text" placeholder='📍 Enter Your Address' className='bg-gray-200 rounded-[5px] mr-[5px]'/>
                <button className='w-[120px] h-[30px] bg-orange-500 rounded-[5px] text-white'>🔍 {t('btn3')}</button>
            </div>                 
        </div>
          </div>
            


          <div className="img">
              <img className='w-[850px] h-[650px]' src={food} alt="" />
          </div>
                          </div>
    </div>
  )
}

export default Header
