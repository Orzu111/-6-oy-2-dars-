import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Александр",
      text: "SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков и лайки, все прошло быстро и качественно, всем рекомендую!",
    },
    {
      name: "Анна",
      text: "Я не ожидала, что продвижение в Instagram может быть таким простым. Заказала подписчиков через SMMFLOW и очень довольна результатом.",
    },
    {
      name: "Дмитрий",
      text: "Приобрел подписчиков и лайки на TikTok, результат превзошел все ожидания. Быстро, качественно, оправдало свои деньги. Рекомендую!",
    },
    {
      name: "Ксения",
      text: "Воспользовалась услугами SMMFLOW для продвижения своего TikTok и рада результату. Увеличилось множество новых подписчиков!",
    },
  ];

  return (
    <section className="bg-white pt-12 pb-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10">
          Отзывы клиентов
        </h2>

        <div className="flex space-x-4 overflow-x-auto scrollbar-hide px-1">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="min-w-[260px] sm:min-w-[300px] bg-gray-100 rounded-xl shadow-md p-5 transition-transform transform hover:-translate-y-2 hover:shadow-xl duration-300 ease-in-out flex-shrink-0"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={`https://i.pravatar.cc/40?img=${idx + 1}`}
                  alt={review.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <div className="text-yellow-400 text-sm">{"★".repeat(5)}</div>
                </div>
              </div>
              <p className="text-sm text-gray-700">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
