import React from "react";
import Rasm  from "../assets/inson.svg"
const PromoBanner = () => {
  return (
    <section className="bg-blue-600 rounded-3xl px-6 py-10 sm:px-12 lg:px-16 text-white mt-12">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-8">
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Скидки до 50% <br /> в нашем телеграм-канале
          </h2>
          <p className="text-sm sm:text-base">
            Раздаем промокоды в Telegram каждую неделю
          </p>
          <button className="bg-white text-blue-600 px-5 py-2 rounded hover:bg-gray-100 transition font-semibold text-sm">
            Получить промокод
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <img
            src={Rasm}
            alt="Promo illustration"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
