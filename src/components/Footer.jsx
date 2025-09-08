const Footer = () => {
  return (
    <footer className="bg-gray-50 py-12 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-8">
        <div className="flex flex-col max-w-xs space-y-4">
          <h2 className="text-2xl font-bold text-blue-600">
            SMM<span className="text-black">FLOW</span>
          </h2>
          <p className="text-gray-700 text-sm">
            SMMFLOW - сервис, где вы сможете приобрести качественное продвижение
            в социальных сетях по выгодным ценам.
          </p>
          <div className="flex space-x-3 mt-2">
            {/* <img src="../assets/react.svg" alt="МИР" className="h-6" /> */}
            {/* <img src="../assets/card1.svg" alt="Visa" className="h-6" /> */}
            {/* <img src="../assets/card1.svg" alt="Mastercard" className="h-6" /> */}
            {/* <img src="../assets/card.svg" alt="Qiwi" className="h-6" /> */}
          </div>
        </div>

        <div className="flex flex-col space-y-2 text-gray-800 text-sm">
          <a href="#" className="hover:underline">
            Каталог услуг
          </a>
          <a href="#" className="hover:underline">
            Преимущества
          </a>
          <a href="#" className="hover:underline">
            Отзывы
          </a>
        </div>

        <div className="flex flex-col space-y-2 text-gray-800 text-sm">
          <a href="#" className="hover:underline">
            Политика конфиденциальности
          </a>
          <a href="#" className="hover:underline">
            Публичная оферта
          </a>
          <a href="#" className="hover:underline">
            Пользовательское соглашение
          </a>
          <a href="#" className="hover:underline">
            Правила сервиса
          </a>
          <a href="#" className="hover:underline">
            Контакты
          </a>
        </div>

        <div className="flex flex-col text-gray-900 text-sm max-w-xs">
          <h3 className="font-semibold mb-2">Нужна помощь?</h3>
          <button className="bg-gray-200 px-4 py-2 rounded mb-3 hover:bg-gray-300 transition">
            Онлайн-чат
          </button>
          <a
            href="mailto:support@smmflow.net"
            className="text-gray-700 hover:underline"
          >
            support@smmflow.net
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
