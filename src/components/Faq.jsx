import React, { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="bg-gray-100 rounded-lg p-4 mb-4 cursor-pointer transition-all duration-300 ease-in-out hover:bg-blue-50"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-900">{question}</h3>
        <div
          className={`transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </div>
      </div>
      {isOpen && (
        <p className="mt-3 text-gray-700 transition-opacity duration-500">
          {answer}
        </p>
      )}
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "Почему цены на ваши услуги ниже, чем у конкурентов?",
      answer:
        "Наши цены ниже благодаря оптимизации процессов и масштабированию.",
    },
    {
      question: "Как вы гарантируете качество услуг?",
      answer:
        "Мы используем проверенные методики и постоянно контролируем качество.",
    },
    {
      question: "Как я могу узнать о статусе моего заказа?",
      answer:
        "Вы можете отслеживать статус в личном кабинете или через поддержку.",
    },
    {
      question: "Как быстро выполняется заказ?",
      answer:
        "Среднее время выполнения заказа составляет от 1 до 3 рабочих дней.",
    },
    {
      question: "Какие способы оплаты вы принимаете?",
      answer: "Мы принимаем карты, PayPal и другие популярные платежные системы.",
    },
    {
      question: "Меня не заблокируют?",
      answer:
        "Мы используем безопасные методы, чтобы избежать блокировок и проблем.",
    },
    {
      question: "Как я могу связаться с вами?",
      answer:
        "Связаться можно через форму обратной связи или по телефону поддержки.",
    },
    {
      question: "Что произойдет, если мои подписчики или лайки уйдут?",
      answer:
        "Мы предлагаем поддержку и компенсацию в случае потери подписчиков или лайков.",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-8 text-center">Частые вопросы</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((faq, idx) => (
          <FAQItem key={idx} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
