import img17 from "../assets/17.png";
import img18 from "../assets/18.png";
import { UserPlus } from "lucide-react";

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            className="py-16 md:py-20 px-4 md:px-6 bg-gradient-to-br from-sky-50 via-white to-sky-50"
        >
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                        O'quvchilarimiz fikri
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4 md:px-0">
                        Bizning o'quvchilarimiz biz haqimizda nima deyishadi
                    </p>
                </div>

                <div className="grid gap-6 md:gap-8 md:grid-cols-2 mb-8 md:mb-12 max-w-3xl mx-auto">
                    <img
                        src={img17}
                        alt="O'quvchi sharhi"
                        className="w-full h-auto rounded-3xl shadow-2xl hover:shadow-[0_20px_60px_rgba(14,165,233,0.4)] transition-all duration-500 hover:-translate-y-4 hover:scale-105 hover:rotate-2 border-4 border-white"
                    />
                    <img
                        src={img18}
                        alt="O'quvchi sharhi"
                        className="w-full h-auto rounded-3xl shadow-2xl hover:shadow-[0_20px_60px_rgba(14,165,233,0.4)] transition-all duration-500 hover:-translate-y-4 hover:scale-105 hover:-rotate-2 border-4 border-white"
                    />
                </div>


                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:rotate-1 hover:scale-105 group">
                        <div className="text-3xl font-bold text-sky-500 mb-2 group-hover:scale-125 group-hover:text-sky-600 transition-all duration-300">98%</div>
                        <p className="text-gray-600 text-sm">Qoniqish darajasi</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:-rotate-1 hover:scale-105 group">
                        <div className="text-3xl font-bold text-sky-500 mb-2 group-hover:scale-125 group-hover:text-sky-600 transition-all duration-300">500+</div>
                        <p className="text-gray-600 text-sm">Mamnun o'quvchilar</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:rotate-1 hover:scale-105 group">
                        <div className="text-3xl font-bold text-sky-500 mb-2 group-hover:scale-125 group-hover:text-sky-600 transition-all duration-300">4.9/5</div>
                        <p className="text-gray-600 text-sm">O'rtacha reyting</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:-rotate-1 hover:scale-105 group">
                        <div className="text-3xl font-bold text-sky-500 mb-2 group-hover:scale-125 group-hover:text-sky-600 transition-all duration-300">95%</div>
                        <p className="text-gray-600 text-sm">Kursni tugatish</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
