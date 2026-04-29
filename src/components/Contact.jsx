import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            alert("Xabaringiz yuborildi! Tez orada javob beramiz.");
            setFormData({ name: "", email: "", phone: "", message: "" });
            setIsSubmitting(false);
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-16 md:py-20 px-4 md:px-6 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-sky-600 mb-4">
                        Biz bilan bog'laning
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto px-4 md:px-0">
                        Savollaringiz bormi? Biz bilan bog'laning - sizga yordam berishdan
                        xursandmiz
                    </p>
                </div>

                <div className="grid gap-8 md:gap-12 lg:grid-cols-2">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-sky-700 mb-6">
                            Aloqa ma'lumotlari
                        </h3>

                        <div className="flex gap-4 items-start p-4 rounded-xl bg-sky-50 hover:bg-sky-100 hover:scale-105 hover:-rotate-1 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                                <MapPin className="text-white group-hover:scale-110 transition-transform duration-300" size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-sky-700 mb-1 group-hover:text-sky-800 transition-colors">Manzil</h4>
                                <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                                    Toshkent shahar, Chilonzor tumani, Bunyodkor ko'chasi 12-uy
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start p-4 rounded-xl bg-sky-50 hover:bg-sky-100 transition">
                            <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <Phone className="text-white" size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-sky-700 mb-1">Telefon</h4>
                                <p className="text-gray-600">+998 33 546 55 55</p>
                                <p className="text-gray-600">+998 78 113 63 43</p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start p-4 rounded-xl bg-sky-50 hover:bg-sky-100 transition">
                            <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-semibold text-sky-700 mb-1">Telegram</h4>
                                <a href="https://t.me/academy_arabic" target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:text-sky-700 transition">@academy_arabic</a>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start p-4 rounded-xl bg-sky-50 hover:bg-sky-100 transition">
                            <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <Mail className="text-white" size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-sky-700 mb-1">Email</h4>
                                <p className="text-gray-600">info@arabtili.uz</p>
                                <p className="text-gray-600">support@arabtili.uz</p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start p-4 rounded-xl bg-sky-50 hover:bg-sky-100 transition">
                            <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <Clock className="text-white" size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-sky-700 mb-1">Ish vaqti</h4>
                                <p className="text-gray-600">Dushanba - Shanba: 9:00 - 20:00</p>
                                <p className="text-gray-600">Yakshanba: Dam olish</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-sky-50 via-white to-sky-50 p-8 rounded-3xl shadow-xl border border-sky-100">
                        <h3 className="text-2xl font-bold text-sky-600 mb-6">
                            Xabar yuboring
                        </h3>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">
                                    Ismingiz *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Ismingizni kiriting"
                                    required
                                    className="w-full p-3 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">
                                    Telefon
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+998 90 123 45 67"
                                    className="w-full p-3 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">
                                    Xabar *
                                </label>
                                <textarea
                                    rows="4"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Xabaringizni yozing..."
                                    required
                                    className="w-full p-3 rounded-xl border border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 transition resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={20} />
                                {isSubmitting ? "Yuborilmoqda..." : "Xabar yuborish"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
