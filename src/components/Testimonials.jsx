import React from "react";

const testimonials = [
  {
    name: "Александр",
    stars: 5,
    image: "https://i.pravatar.cc/100?img=1",
    text: "SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков и лайки, все прошло быстро и качественно, всем рекомендую!",
  },
  {
    name: "Анна",
    stars: 5,
    image: "https://i.pravatar.cc/100?img=2",
    text: "Я не ожидала, что продвижение в Instagram может быть таким простым. Заказала подписчиков через SMMFLOW и очень довольна результатом.",
  },
  {
    name: "Дмитрий",
    stars: 5,
    image: "https://i.pravatar.cc/100?img=3",
    text: "Приобрел подписчиков и лайки на TikTok, результат превзошел все ожидания. Быстро, качественно, оправдало свои деньги. Рекомендую!",
  },
  {
    name: "Ксения",
    stars: 5,
    image: "https://i.pravatar.cc/100?img=4",
    text: "Воспользовалась SMMFLOW для продвижения своего TikTok аккаунта — рада результату, множество новых подписчиков и просмотров.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-8 lg:px-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Отзывы клиентов</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-gray-50 p-5 rounded-lg shadow-sm hover:shadow transition">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <div className="text-yellow-400 text-sm">
                  {"★".repeat(testimonial.stars)}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-700">{testimonial.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
