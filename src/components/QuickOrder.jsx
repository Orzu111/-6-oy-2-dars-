import React from "react";

const QuickOrder = () => {
  const services = [
    { emoji: "👤", title: "Подписчики" },
    { emoji: "❤️", title: "Лайки" },
    { emoji: "👀", title: "Просмотры" },
    { emoji: "💬", title: "Комментарии" },
    { emoji: "📷", title: "Истории" },
    { emoji: "🙋‍♀️", title: "Зрители в прямой эфир" },
    { emoji: "📈", title: "Статистика" },
    { emoji: "🎬", title: "IGTV" },
    { emoji: "💥", title: "Reels" },
  ];

  return (
    <section className="bg-blue-600 py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
          Быстрый заказ
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-4 sm:p-5 flex flex-col items-center justify-center 
                transition-all duration-300 ease-in-out 
                hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <span className="text-3xl sm:text-4xl mb-2 transform transition duration-300 hover:scale-110">
                {service.emoji}
              </span>
              <p className="text-gray-800 text-sm sm:text-base font-medium text-center">
                {service.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickOrder;
