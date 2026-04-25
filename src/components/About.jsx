import { BookOpen, Users, Clock, Award, CheckCircle } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-16 md:py-20 px-4 md:px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                        Nima uchun biz?
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4 md:px-0">
                        Biz ta'lim berishda zamonaviy texnologiyalar va klassik uslublarni uyg'unlashtiramiz.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
                    <div className="text-left p-6 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 group">
                        <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                            <BookOpen className="text-white" size={24} />
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-blue-500 transition-colors">
                            Interaktiv darslar
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Darslarimizda faqat nazariya emas, balki jonli muloqot va amaliy mashqlarga e'tibor qaratamiz.
                        </p>
                    </div>

                    <div className="text-left p-6 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 group">
                        <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                            <Users className="text-white" size={24} />
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                            Tajribali ustozlar
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Barcha ustozlarimiz kamida 5 yillik tajribaga ega.
                        </p>
                    </div>

                    <div className="text-left p-6 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 group">
                        <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                            <Clock className="text-white" size={24} />
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-green-500 transition-colors">
                            Moslashuvhan jadval
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Ertalabki, kunduzgi va kechki guruhlarimiz bor. O'zingizga qulay vaqtni tanlang.
                        </p>
                    </div>

                    <div className="text-left p-6 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 group">
                        <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                            <Award className="text-white" size={24} />
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-purple-500 transition-colors">
                            Sertifikat
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Kursni muvaffaqiyatli yakunlagan talabalarga sertifikat topshiriladi.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 rounded-3xl text-white relative overflow-hidden hover:scale-105 hover:-rotate-1 transition-all duration-300 hover:shadow-2xl group">
                        <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-125 transition-transform">
                            <div className="w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 mt-8">Bizning Maqsadimiz</h3>
                        <p className="leading-relaxed text-blue-50 mb-6">
                            Har bir inson uchun arab tilini o'rganishni sodda va tushunarli qilish orqali boy madaniy va ma'naviy meros eshiklarini ochish.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-blue-100 group-hover:translate-x-2 transition-transform">
                                <CheckCircle size={16} className="flex-shrink-0" />
                                <span className="text-sm">Sifatli va hamyonbop ta'lim</span>
                            </div>
                            <div className="flex items-center gap-2 text-blue-100 group-hover:translate-x-2 transition-transform">
                                <CheckCircle size={16} className="flex-shrink-0" />
                                <span className="text-sm">Professional ustozlar jamiyati</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-400 to-blue-500 p-8 rounded-3xl text-white relative overflow-hidden hover:scale-105 hover:rotate-1 transition-all duration-300 hover:shadow-2xl group">
                        <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-125 transition-transform">
                            <div className="w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 mt-8">Qadriyatlarimiz</h3>
                        <p className="leading-relaxed text-blue-50 mb-6">
                            Bizning harakatlarimiz ortida turgan asosiy tamoyillar.
                        </p>
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="bg-white/10 rounded-xl p-3 hover:bg-white/20 hover:scale-110 transition-all">
                                <div className="text-lg font-bold">Sifat</div>
                            </div>
                            <div className="bg-white/10 rounded-xl p-3 hover:bg-white/20 hover:scale-110 transition-all">
                                <div className="text-lg font-bold">Ishonch</div>
                            </div>
                            <div className="bg-white/10 rounded-xl p-3 hover:bg-white/20 hover:scale-110 transition-all">
                                <div className="text-lg font-bold">Natija</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}