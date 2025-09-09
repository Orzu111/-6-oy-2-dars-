import { useState } from "react";
import { FaTelegramPlane, FaInstagram, FaFacebookF } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="shadow px-6 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="w-6" />
          <span className="text-xl font-bold text-blue-600">
            SMM<span className="text-black">FLOW</span>
          </span>
        </div>

        <div className="hidden md:flex gap-10 text-sm text-gray-800">
          <a href="#" className="hover:text-blue-600 transition">Услуги</a>
          <a href="#" className="hover:text-blue-600 transition">Преимущества</a>
          <a href="#" className="hover:text-blue-600 transition">Отзывы</a>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <a href="#" className="text-gray-700 hover:underline">Войти</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Быстрый заказ
          </button>

          <div className="flex gap-4 text-blue-600 text-lg">
            <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <FaTelegramPlane />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
          </div>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-sm text-gray-800 px-4">
          <a href="#" className="hover:text-blue-600 transition">Услуги</a>
          <a href="#" className="hover:text-blue-600 transition">Преимущества</a>
          <a href="#" className="hover:text-blue-600 transition">Отзывы</a>
          <a href="#" className="text-gray-700 hover:underline">Войти</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-fit">
            Быстрый заказ
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
