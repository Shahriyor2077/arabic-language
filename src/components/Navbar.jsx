import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo1 from "../assets/logo1.svg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-sky-100/60 px-4 md:px-8 py-3.5 shadow-[0_8px_40px_rgba(14,165,233,0.12)] transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img
          src={logo1}
          alt="Arab tili markazi"
          className="h-11 md:h-12 w-auto drop-shadow-md hover:scale-110 hover:rotate-3 transition-all duration-500"
        />

        <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
          <li>
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              Bosh sahifa
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              Biz haqimizda
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("courses")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              Kurslar
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("teachers")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              Ustozlar
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("faq")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              FAQ
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              Sharhlar
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:text-sky-500 transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              Bog'lanish
            </button>
          </li>
        </ul>

        <button
          onClick={() => scrollToSection("contact")}
          className="hidden md:block bg-gradient-to-r from-sky-500 via-sky-400 to-blue-500 text-white px-8 py-3 rounded-full shadow-[0_4px_24px_rgba(14,165,233,0.35)] hover:shadow-[0_8px_40px_rgba(14,165,233,0.5)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 font-semibold"
        >
          Bog'lanish
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-sky-500 hover:text-sky-600 transition-colors p-2"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white backdrop-blur-xl border-b border-sky-100/50 shadow-[0_8px_32px_rgba(14,165,233,0.12)] animate-in slide-in-from-top duration-300">
          <ul className="flex flex-col p-5 space-y-1 text-gray-600 font-medium">
            <li>
              <button
                onClick={() => scrollToSection("home")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                Bosh sahifa
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("about")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                Biz haqimizda
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("courses")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                Kurslar
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("teachers")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                Ustozlar
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("faq")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                FAQ
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                Sharhlar
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full text-left hover:text-sky-500 hover:bg-sky-50/50 transition-all py-3 px-4 rounded-xl"
              >
                Bog'lanish
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gradient-to-r from-sky-400 to-blue-500 text-white px-6 py-3 rounded-full shadow-[0_4px_20px_rgba(14,165,233,0.3)] hover:shadow-[0_6px_30px_rgba(14,165,233,0.4)] transition-all font-medium"
              >
                Bog'lanish
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
