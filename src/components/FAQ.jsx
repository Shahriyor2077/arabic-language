import { useState } from "react";
import { ChevronDown, ChevronUp, Phone } from "lucide-react";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "Arab tilini o'rganish qancha vaqt oladi?",
            answer: "Bu sizning boshlang'ich darajangiz va o'rganishga ajratgan vaqtingizga bog'liq. Boshlang'ich daraja uchun 3-6 oy, o'rta daraja uchun 6-12 oy kerak bo'ladi."
        },
        {
            question: "Darslar qanday formatda o'tkaziladi?",
            answer: "Bizda offline va online darslar mavjud. Guruh darslari 8-12 kishi, individual darslar ham bor. Har bir dars 90 daqiqa davom etadi."
        },
        {
            question: "Sertifikat beriladi mi?",
            answer: "Ha, kursni muvaffaqiyatli yakunlagan barcha o'quvchilarga xalqaro standartlarga mos sertifikat beriladi."
        },
        {
            question: "Narxlarga nima kiradi?",
            answer: "Narxga barcha darslik va materiallar, sertifikat, qo'shimcha mashg'ulotlar va online platformaga kirish huquqi kiradi."
        },
        {
            question: "Guruhlar nechtadan iborat?",
            answer: "Guruhlar 8-12 kishidan iborat. Bu har bir o'quvchiga individual e'tibor berish imkonini yaratadi."
        },
        {
            question: "Online darslar mavjudmi?",
            answer: "Ha, bizda to'liq online kurslar ham mavjud. Zoom platformasi orqali jonli darslar o'tkaziladi."
        },
        {
            question: "To'lov qanday amalga oshiriladi?",
            answer: "To'lovni naqd, plastik karta yoki bank o'tkazmasi orqali amalga oshirishingiz mumkin. Bo'lib to'lash imkoniyati ham bor."
        },
        {
            question: "Sinov darsi bormi?",
            answer: "Ha, barcha yangi o'quvchilar uchun bepul sinov darsi mavjud. Bu sizga o'qitish uslubimiz bilan tanishish imkonini beradi."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-16 md:py-20 px-4 md:px-6 bg-white">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                        Tez-tez beriladigan savollar
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4 md:px-0">
                        Eng ko'p so'raladigan savollarga javoblar
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden">
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-medium text-gray-900 pr-4">
                                    {faq.question}
                                </span>
                                <div className="flex-shrink-0">
                                    {openIndex === index ? (
                                        <ChevronUp className="text-gray-500" size={20} />
                                    ) : (
                                        <ChevronDown className="text-gray-500" size={20} />
                                    )}
                                </div>
                            </button>

                            {openIndex === index && (
                                <div className="px-6 pb-5 border-t border-gray-100">
                                    <p className="text-gray-600 leading-relaxed pt-4">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-4">
                        Boshqa savollaringiz bormi?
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