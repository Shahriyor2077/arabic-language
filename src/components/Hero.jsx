import { BookOpen, Users, GraduationCap, Phone, Info } from "lucide-react";
import bg from "../assets/arab-center.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-white overflow-hidden pt-20"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 blur-xs animate-[zoom_20s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: `url(${bg})` }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-sky-900/40" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="text-sky-300 flex items-center justify-center gap-2 mb-4">
          <BookOpen size={18} />
          Arab tili markazi
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Arab tilini o'rganing <br />
          <span className="text-sky-400">oson va samarali usulda</span>
        </h1>

        <p className="mt-6 text-gray-200 text-sm md:text-lg">
          Bizning markazda siz arab tilini boshlang'ichdan professional
          darajagacha o'rganishingiz mumkin. Tajribali ustozlar va zamonaviy
          metodlar bilan.
        </p>

        <div className="flex flex-col md:flex-row gap-5 justify-center mt-10 animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-gradient-to-r from-sky-500 via-sky-400 to-blue-500 px-10 py-4 rounded-full hover:shadow-[0_8px_40px_rgba(14,165,233,0.6)] transition-all font-bold shadow-[0_4px_24px_rgba(14,165,233,0.4)] hover:scale-105 hover:-translate-y-1 text-lg flex items-center justify-center gap-2"
          >
            <Phone size={20} />
            Bog'lanish
          </button>
          <button
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-white/95 backdrop-blur-md px-10 py-4 rounded-full hover:bg-white transition-all font-bold border-2 border-white/70 text-gray-800 hover:scale-105 hover:-translate-y-1 shadow-lg text-lg flex items-center justify-center gap-2"
          >
            <Info size={20} />
            Batafsil ma'lumot
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-10 justify-center mt-12 md:mt-16 text-sm max-w-md md:max-w-none mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-white/10 rounded-full mb-2 md:mb-3">
              <GraduationCap size={20} className="md:w-6 md:h-6" />
            </div>
            <div className="text-xl md:text-2xl font-bold">500+</div>
            <p className="text-gray-300 text-xs md:text-sm">O'quvchilar</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-white/10 rounded-full mb-2 md:mb-3">
              <Users size={20} className="md:w-6 md:h-6" />
            </div>
            <div className="text-xl md:text-2xl font-bold">15+</div>
            <p className="text-gray-300 text-xs md:text-sm">Ustozlar</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-white/10 rounded-full mb-2 md:mb-3">
              <BookOpen size={20} className="md:w-6 md:h-6" />
            </div>
            <div className="text-xl md:text-2xl font-bold">4</div>
            <p className="text-gray-300 text-xs md:text-sm">Kurslar</p>
          </div>
        </div>
      </div>
    </section>
  );
}