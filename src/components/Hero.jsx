 import Rasm from "../assets/logo.svg"
const Hero = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-8 py-16 bg-white">
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-bold text-black leading-tight">
          Продвижение во всех соцсетях за пару кликов
        </h1>
        <p className="text-gray-700 text-sm md:text-base">
          Получайте подписчиков, лайки, репосты, просмотры, прослушивания и любую другую активность на свои профили в социальных сетях по самым низким ценам на рынке и в самые быстрые сроки!
        </p>
        
      </div>

      <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
        <img src={Rasm} alt="Rocket illustration" className="w-80 h-auto" />
      </div>
    </section>
  );
};
<br />

export default Hero;
