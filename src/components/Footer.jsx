import React from "react";
import Rasm from "../assets/logo.svg";
const Footer = () => {
  return (
    <footer className="bg-gray-50 py-8 px-6 text-sm text-gray-800">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between">
        <div className="flex flex-col space-y-3 max-w-xs">
          <div className="flex items-center space-x-2">
            <img
              src={Rasm}
              alt="SMMFLOW"
              className="h-8 w-auto"
            />
            <span className="font-bold text-blue-600">SMMFLOW</span>
          </div>
          <p className="text-gray-600">
            SMMFLOW - сервис, где вы сможете приобрести качественное
            продвижение в социальных сетях по выгодным ценам.
          </p>
          <div className="flex space-x-3 mt-2">
            <img
              src={Rasm}
              alt="Мир"
              className="h-6"
            />
            <img
              src={Rasm}
              alt="Visa"
              className="h-6"
            />
            <img
              src={Rasm}
              alt="MasterCard"
              className="h-6"
            />
            <img
              src={Rasm}
              alt="Qiwi"
              className="h-6"
            />
          </div>
        </div>

        <div className="flex space-x-12 mt-6 md:mt-0">
          <ul className="space-y-2">
            <li>Каталог услуг</li>
            <li>Преимущества</li>
            <li>Отзывы</li>
          </ul>

          <ul className="space-y-2">
            <li>Политика конфиденциальности</li>
            <li>Публичная оферта</li>
            <li>Пользовательское соглашение</li>
            <li>Правила сервиса</li>
            <li>Контакты</li>
          </ul>
        </div>

        <div className="mt-6 md:mt-0 text-right max-w-xs">
          <p className="font-semibold mb-2">Нужна помощь?</p>
          <button className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 transition">
            Онлайн-чат
          </button>
          <p className="mt-4">support@smmflow.net</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
