import React from 'react';
import { useTranslation } from 'react-i18next';
import img from '../assets/1.png';
import img1 from '../assets/2.png';
import img2 from '../assets/3.png';
import img3 from '../assets/4.png';
import img4 from '../assets/5.png';
import img5 from '../assets/6.png';

const Card3 = () => {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <div className='w-[100%] h-[400px] bg-[#FEEFD0] mt-[70px]'>
        <br /><br /><br />
        <div className='w-[1000px] h-[250px] bg-white rounded-3xl ml-[260px] flex text-center'>
          <div className='flex border-r-2 border-l-black pr-[10px]'>
            <img src={img} alt="Discounts" className='w-[150px] h-[130px] mt-[60px] ml-[40px]' />
            <div>
              <h1 className='text-orange-500 text-2xl font-bold mt-[100px] ml-[10px]'>{t('feature.discounts')}</h1>
            </div>
          </div>
          <div className='flex border-r-2 border-l-black pr-[10px]'>
            <img src={img1} alt="Tracing" className='w-[150px] h-[130px] mt-[60px] ml-[70px]' />
            <div>
              <h1 className='text-orange-500 text-2xl font-bold mt-[100px] ml-[10px]'>{t('feature.tracing')}</h1>
            </div>
          </div>
          <div className='flex'>
            <img src={img2} alt="Delivery" className='w-[150px] h-[130px] mt-[60px] ml-[70px]' />
            <div>
              <h1 className='text-orange-500 text-2xl font-bold mt-[100px] ml-[10px]'>{t('feature.delivery')}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-[130px] ml-[50px] flex'>
        <div className='w-[400px] h-[515px] bg-white rounded-l-3xl flex border-2 border-black border-r-white'>
          <div>
            <h1 className='text-4xl font-bold pb-[20px] pt-[130px] pl-[10px]'>{t('deal.sandwiches.title')}</h1>
            <h3 className='text-gray-500 pb-[80px] pl-[10px]'>{t('deal.sandwiches.desc')}</h3>
            <button className='w-[200px] h-[50px] bg-orange-500 rounded-2xl text-white ml-[10px]'>{t('proceed.to.order.button')}</button>
          </div>
        </div>
        <div>
          <img src={img3} alt="Sandwiches" className='rounded-r-3xl border-2 border-black border-l-white' />
        </div>
      </div>

      <div className='mt-[130px] ml-[50px] flex'>
        <div>
          <img src={img4} alt="Fried Chicken" className='rounded-l-3xl border-2 border-black border-r-white' />
        </div>
        <div className='w-[400px] h-[515px] bg-white rounded-r-3xl border-2 border-black border-l-white flex'>
          <div>
            <h1 className='text-4xl font-bold pb-[20px] pt-[130px] pl-[10px]'>{t('deal.chicken.title')}</h1>
            <h3 className='text-gray-500 pb-[80px] pl-[10px]'>{t('deal.chicken.desc')}</h3>
            <button className='w-[200px] h-[50px] bg-orange-500 rounded-2xl text-white ml-[10px]'>{t('proceed.to.order.button')}</button>
          </div>
        </div>
      </div>
      <div className='bg-black w-[100%] h-[500px] flex mt-[100px] text-white gap-[250px] pl-[70px] pt-[50px] text-[20px] '>
        <div>
          <h1 className='pb-[20px]'>{t('footer.company')}</h1>
          <p>{t('footer.about')}</p>
          <p>{t('footer.team')}</p>
          <p>{t('footer.careers')}</p>
          <p>{t('footer.blog')}</p>
        </div>
        <div>
          <h1 className='pb-[20px]'>{t('footer.contact')}</h1>
          <p>{t('footer.help')}</p>
          <p>{t('footer.partner')}</p>
          <p>{t('footer.ride')}</p>
        </div>
        <div>
          <h1 className='pb-[20px]'>{t('footer.legal')}</h1>
          <p>{t('footer.terms')}</p>
          <p>{t('footer.refund')}</p>
          <p>{t('footer.privacy')}</p>
          <p>{t('footer.cookie')}</p>
        </div>
        <div>
          <h2 className='pb-[10px]'>{t('footer.follow')}</h2>
          <div>
            <img src={img5} alt="Social media icons" className='pb-[10px]' />
          </div>
          <h3 className='pb-[10px]'>{t('footer.subscribe.promo')}</h3>
          <div>
            <input type="text" placeholder={t('email_placeholder')} className='bg-white text-black placeholder:text-gray-500 rounded-[10px]' />
            <button className='w-[100px] h-[40px] bg-yellow-500 text-black rounded-[10px] mt-[20px]'>{t('subscribe.button')}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card3;