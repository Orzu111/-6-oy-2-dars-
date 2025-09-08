import React, { useState } from "react";

const faqs = [
  {
    question: "Почему цены на ваши услуги ниже, чем у конкурентов?",
    answer:
      "Мы оптимизируем процессы и работаем напрямую с поставщиками, что позволяет нам снижать цены без потери качества.",
  },
  {
    question: "Как вы гарантируете качество услуг?",
    answer:
      "Наши специалисты следят за каждым заказом и используют проверенные методы продвижения.",
  },
  {
    question: "Как я могу узнать о статусе моего заказа?",
    answer:
      "Вы можете отслеживать статус заказа в личном кабинете или связаться с нашей поддержкой.",
  },
  {
    question: "Как быстро выполняется заказ?",
    answer:
      "Среднее время выполнения заказа — от нескольких минут до нескольких часов, в зависимости от объема.",
  },
  {
    question: "Какие способы оплаты вы принимаете?",
    answer:
      "Мы принимаем оплату через банковские карты, электронные кошельки и другие популярные методы.",
  },
  {
    question: "Меня не заблокируют?",
    answer:
      "Мы используем безопасные методы продвижения, чтобы избежать блокировок и санкций.",
  },
  {
    question: "Как я могу связаться с вами?",
    answer:
      "Вы можете связаться с нами через форму обратной связи, телефон или чат на сайте.",
  },
  {
    question: "Что произойдет, если мои подписчики или лайки уйдут?",
    answer:
      "Мы предоставляем гарантию возврата или повторного выполнения заказа в таких случаях.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12 px-6 max-w-7xl mx-auto">
      <h2 className="text-center text-3xl font-bold mb-10">Частые вопросы</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-gray-100 rounded-lg p-5 cursor-pointer"
            onClick={() => toggleFAQ(idx)}
          >
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">{faq.question}</p>
              <svg
                className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 ${
                  openIndex === idx ? "rotate-180" : "rotate-0"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {openIndex === idx && (
              <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};




export default FAQ;
