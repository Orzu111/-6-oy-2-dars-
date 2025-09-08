const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6 px-8 shadow">
      <div className="flex items-center gap-2">
        <img src="/logo.svg" alt="logo" className="w-6" />
        <span className="text-xl font-bold text-blue-600">SMM<span className="text-black">FLOW</span></span>
      </div>

      <div className="hidden md:flex gap-8 text-sm text-gray-800">
        <a href="#">Услуги</a>
        <a href="#">Преимущества</a>
        <a href="#">Отзывы</a>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <a href="#" className="text-gray-700 hover:underline">Войти</a>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Быстрый заказ
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
