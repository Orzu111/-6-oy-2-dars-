import React, { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center p-4 px-6 sm:px-8 shadow-md bg-white relative">
      <div className="text-2xl font-bold text-blue-600">
        SMM<span className="text-black">FLOW</span>
      </div>

      <ul className="hidden md:flex gap-6 text-sm text-gray-800 font-medium">
        <li>
          <a href="#" className="hover:text-blue-600 transition duration-200">
            Услуги
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-blue-600 transition duration-200">
            Преимущества
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-blue-600 transition duration-200">
            Отзывы
          </a>
        </li>
      </ul>

      <div className="hidden md:flex gap-3">
        <button className="text-sm text-gray-700 hover:text-blue-600 transition">
          Войти
        </button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-bold transition">
          Быстрый заказ
        </button>
      </div>

      <div className="md:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-gray-700 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md px-6 py-4 flex flex-col gap-4 z-50 md:hidden">
          <a href="#" className="text-gray-800 hover:text-blue-600 transition">
            Услуги
          </a>
          <a href="#" className="text-gray-800 hover:text-blue-600 transition">
            Преимущества
          </a>
          <a href="#" className="text-gray-800 hover:text-blue-600 transition">
            Отзывы
          </a>
          <hr />
          <button className="text-sm text-gray-700 hover:text-blue-600 transition text-left">
            Войти
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-bold transition text-left">
            Быстрый заказ
          </button>
        </div>
      )}
    </nav>
  );
}
