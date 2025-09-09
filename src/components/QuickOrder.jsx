
const socialPlatforms = [
  { name: "Instagram", icon: "" },
  { name: "VK", icon: "/icons/vk.png" },
  { name: "TikTok", icon: "/icons/tiktok.png" },
  { name: "Telegram", icon: "/icons/telegram.png" },
  { name: "YouTube", icon: "/icons/youtube.png" },
  { name: "Facebook", icon: "/icons/facebook.png" },
  { name: "Twitter", icon: "/icons/twitter.png" },
  { name: "Twitch", icon: "/icons/twitch.png" },
  { name: "Ru", icon: "/icons/ru.png" },
  { name: "More", icon: "/icons/arrow.png" },
];

const services = [
  { emoji: "🧑", label: "Подписчики" },
  { emoji: "❤️", label: "Лайки" },
  { emoji: "👀", label: "Просмотры" },
  { emoji: "💬", label: "Комментарии" },
  { emoji: "📸", label: "Просмотры" },
  { emoji: "💁‍♀️", label: "Зрители в прямой эфир" },
  { emoji: "📈", label: "Статистика" },
  { emoji: "🎬", label: "IGTV" },
  { emoji: "💥", label: "Reels" },
];
 <br /> 
 
const QuickOrder = () => {
  return (
    <section className="bg-blue-600 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-wrap justify-center gap-4 bg-white p-3 rounded-xl mb-8">
          {socialPlatforms.map((platform) => (
            <div
              key={platform.name}
              className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-black"
            >
              <img src={platform.icon} alt={platform.name} className="w-5 h-5" />
              <span>{platform.name}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-center">
          {services.map((service) => (
            <div
              key={service.label}
              className="bg-white text-black rounded-xl py-6 shadow hover:scale-105 transition-transform"
            >
              <div className="text-2xl mb-2">{service.emoji}</div>
              <p className="text-sm font-medium">{service.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

<br />


export default QuickOrder;
