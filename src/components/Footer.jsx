import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-sky-500 to-sky-600 text-white">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Arab tili markazi</h3>
                        <p className="text-sky-100 text-sm leading-relaxed">
                            Biz 2018-yildan beri faoliyat yuritamiz va 6300+ o'quvchiga
                            sifatli arab tili ta'limini taqdim etamiz.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4">Tezkor havolalar</h3>
                        <ul className="space-y-2 text-sky-100 text-sm">
                            <li>
                                <a href="#home" className="hover:text-white transition">
                                    Bosh sahifa
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="hover:text-white transition">
                                    Biz haqimizda
                                </a>
                            </li>
                            <li>
                                <a href="#courses" className="hover:text-white transition">
                                    Kurslar
                                </a>
                            </li>
                            <li>
                                <a href="#teachers" className="hover:text-white transition">
                                    Ustozlar
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="hover:text-white transition">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="#testimonials" className="hover:text-white transition">
                                    Sharhlar
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="hover:text-white transition">
                                    Bog'lanish
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4">Aloqa</h3>
                        <ul className="space-y-3 text-sky-100 text-sm">
                            <li className="flex items-start gap-2">
                                <Phone size={16} className="mt-1 flex-shrink-0" />
                                <div>
                                    <p>+998 33 546 55 55</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail size={16} className="mt-1 flex-shrink-0" />
                                <p>info@arabtili.uz</p>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin size={16} className="mt-1 flex-shrink-0" />
                                <p>Toshkent sh., Chilonzor t., Bunyodkor k. 12-uy</p>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4">Ijtimoiy tarmoqlar</h3>
                        <p className="text-sky-100 text-sm mb-4">
                            Bizni kuzatib boring va yangiliklar bilan tanishing
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://www.instagram.com/academy_arabic?igsh=MTQxazF4eXZmbHd5ZA=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 bg-sky-700 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                                aria-label="Instagram"
                            >
                                <svg
                                    className="w-5 h-5 fill-white"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                href="https://t.me/academy_of_arabic"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 bg-sky-700 hover:bg-sky-500 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                                aria-label="Telegram"
                            >
                                <svg
                                    className="w-5 h-5 fill-white"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                </svg>
                            </a>
                            <a
                                href="https://youtube.com/@academyofarabic?si=iRy8zW89EyqhxB0N"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 bg-sky-700 hover:bg-red-600 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                                aria-label="YouTube"
                            >
                                <svg
                                    className="w-6 h-6 fill-white"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
                <hr />
            </div>
        </footer>
    );
}
