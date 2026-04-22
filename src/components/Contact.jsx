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
                                <p className="text-gray-600">+998 90 123 45 67</p>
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
