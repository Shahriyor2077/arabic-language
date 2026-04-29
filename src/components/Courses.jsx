import { BookOpen, Users, MessageCircle, Clock, Mail, UserPlus, Phone } from "lucide-react";

export default function Courses() {
    const courses = [
        {
            id: 1,
            title: "Arab tili fonetikasi",
            duration: "2 oy",
            price: "500,000 so'm",
            description: "Arab tilining to'g'ri talaffuzi, harflar va tovushlarni mukammal o'rganish uchun mo'ljallangan kurs.",
            icon: <BookOpen className="text-blue-500" size={32} />,
            level: "A1",
            color: "bg-blue-100"
        },
        {
            id: 2,
            title: "Arab tili grammatikasi",
            duration: "4 oy",
            price: "700,000 so'm",
            description: "Arab tili grammatikasini chuqur o'rganish: ot, fe'l, gap tuzilishi va boshqa qoidalar.",
            icon: <Users className="text-blue-500" size={32} />,
            level: "A2-B2",
            color: "bg-blue-100"
        },
        {
            id: 3,
            title: "Online arab tili fonetikasi",
            duration: "2 oy",
            price: "400,000 so'm",
            description: "Fonetika kursining onlayn versiyasi — uydan turib qulay va samarali o'rganish imkoniyati.",
            icon: <MessageCircle className="text-blue-500" size={32} />,
            level: "A1",
            color: "bg-blue-100"
        },
        {
            id: 4,
            title: "Online arab tili grammatikasi",
            duration: "4 oy",
            price: "600,000 so'm",
            description: "Grammatika kursining onlayn versiyasi — zoom orqali jonli darslar va individual yondashuv.",
            icon: <Clock className="text-blue-500" size={32} />,
            level: "A2-B2",
            color: "bg-blue-100"
        },
        {
            id: 5,
            title: "Individual arab tili",
            duration: "Moslashuvchan",
            price: "Kelishiladi",
            description: "Faqat siz uchun tuzilgan shaxsiy dastur. Ustoz bilan to'liq individual darslar.",
            icon: <UserPlus className="text-blue-500" size={32} />,
            level: "Barcha",
            color: "bg-blue-100"
        }
    ];

    return (
        <section id="courses" className="py-16 md:py-20 px-4 md:px-6 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                        Kurslarimiz
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4 md:px-0">
                        Har qanday darajadagi o'quvchilar uchun moslashtirilgan darslar.
                    </p>
                </div>

                <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {courses.map((course, index) => (
                        <div
                            key={course.id}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 group hover:-translate-y-2 hover:scale-105"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`${course.color} p-6 relative group-hover:scale-105 transition-transform duration-300`}>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-sm font-medium text-blue-600 bg-white/80 px-3 py-1 rounded-full group-hover:scale-110 transition-all duration-300">
                                        {course.level}
                                    </span>
                                    <div className="bg-white/20 p-2 rounded-xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                                        {course.icon}
                                    </div>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                    {course.title}
                                </h3>

                                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-1 group-hover:scale-110 transition-transform">
                                        <Clock size={16} />
                                        <span>{course.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="font-semibold text-green-600 group-hover:scale-110 transition-transform">{course.price}</span>
                                    </div>
                                </div>

                                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                    {course.description}
                                </p>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                                        className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-xl font-medium hover:bg-gray-200 hover:scale-105 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Mail size={16} />
                                        Xabar yuborish
                                    </button>
                                    <button
                                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                                        className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-xl font-medium hover:bg-blue-600 hover:scale-105 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                                    >
                                        <UserPlus size={16} />
                                        Ro'yxatdan o'tish
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-4">
                        Qo'shimcha savollaringiz bormi?
                    </p>
                    <button
                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
                    >
                        <Phone size={18} />
                        Biz bilan bog'laning
                    </button>
                </div>
            </div>
        </section>
    );
}