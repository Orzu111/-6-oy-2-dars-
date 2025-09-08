import React from 'react';
import BannerImage from '../../src/assets/Saly-1.png'; // Surat joylashuvi

const PromoBanner = () => {
  return (
    <section className="bg-blue-600 rounded-lg p-10 flex items-center justify-between ">
      <div className="text-white max-w-lg">
        <h2 className="text-3xl font-bold mb-4">
          Скидки до 50% в нашем телеграм-канале
        </h2>
        <p className="text-sm mb-6">
          Раздаем промокоды в Telegram каждую неделю
        </p>
        <button className="bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded text-white font-semibold">
          Получить промокод
        </button>
      </div>
      <img src={BannerImage} alt="Promo illustration" className="w-48" />
    </section>
  );
};

export default PromoBanner;
