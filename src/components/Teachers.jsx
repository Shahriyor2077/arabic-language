import { Star, Phone } from "lucide-react";

export default function Teachers() {
    const teachers = [
        {
            id: 1,
            name: "Amina Said",
            specialty: "O'rta daraja",
            experience: "6 yil tajriba",
            rating: 5,
            initials: "AS",
            bgColor: "bg-blue-500"
        },
        {
            id: 2,
            name: "Muhammad Al-Hasan",
            specialty: "Suhbat arabchasi",
            experience: "8 yil tajriba",
            rating: 5,
            initials: "MH",
            bgColor: "bg-green-500"
        },
        {
            id: 3,
            name: "Laylo Karimova",
            specialty: "Boshlang'ich daraja",
            experience: "5 yil tajriba",
            rating: 5,
            initials: "LK",
            bgColor: "bg-purple-500"
        },
        {
            id: 4,
            name: "Ahmad Yusuf",
            specialty: "Intensiv kurs",
            experience: "10 yil tajriba",
            rating: 5,
            initials: "AY",
            bgColor: "bg-orange-500"
        }
    ];

    return (
        <section id="teachers" className="py-16 md:py-20 px-4 md:px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                        Bizning ustozlar
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4 md:px-0">
                        Sizga o'z sohasining mutaxassislari dars berishadi.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {teachers.map((teacher) => (
                        <div key={teacher.id} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 group">
                            <div className={`w-20 h-20 ${teacher.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                                <span className="text-white text-2xl font-bold">
                                    {teacher.initials}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-500 transition-colors">
                                {teacher.name}
                            </h3>

                            <p className="text-blue-500 font-medium mb-2">
                                {teacher.specialty}
                            </p>

                            <p className="text-gray-600 text-sm mb-4">
                                {teacher.experience}
                            </p>

                            <div className="flex justify-center items-center gap-1 mb-4">
                                {[...Array(teacher.rating)].map((_, index) => (
                                    <Star
                                        key={index}
                                        size={16}
                                        className="text-yellow-400 fill-current group-hover:scale-125 transition-transform"
                                        style={{ transitionDelay: `${index * 50}ms` }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-4">
                        Ustozlarimiz bilan tanishishni xohlaysizmi?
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