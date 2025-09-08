import React from 'react';
import RocketImage from '../assets/Saly-1.png';

export default function Hero() {
  return (
    <section className="flex flex-col-reverse md:flex-row justify-between items-center px-8 py-20 bg-white font-bold">
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl mb-6 leading-tight font-bold">
          Продвижение во всех соцсетях за пару кликов
        </h1>
        <p className="text-gray-700 mb-6 text-lg font-bold">
          Получайте подписчиков, лайки, репосты, просмотры, прослушивания и любую другую активность на свои профили в социальных сетях по самым низким ценам на рынке и в самые быстрые сроки!
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 text-lg font-bold transition">
          Начать продвижение
        </button>
      </div>

      <div className="mb-8 md:mb-0">
        <img src={RocketImage} alt="Rocket" className="w-[350px] md:w-[400px]" />
      </div>
    </section>
  );
}
