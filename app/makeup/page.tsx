"use client";

import Navbar from "../components/Navbar";

export default function Makeup() {
  const services = [
    "Bridal Makeup",
    "Party Makeup",
    "HD Makeup"
  ];

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      {/* 🔥 HERO SECTION */}
      <div
        className="h-[85vh] flex items-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522337660859-02fbefca4702')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

        {/* Content LEFT */}
        <div className="relative z-10 px-6 md:px-20 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 leading-tight">
            Makeup Studio
          </h1>

          <p className="mt-6 text-gray-200 text-lg">
            Elegance, precision, and beauty crafted to perfection.
          </p>
        </div>
      </div>

      {/* ✨ STORY SECTION */}
      <div className="px-6 md:px-20 py-16 bg-gradient-to-b from-black to-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-8 text-center">
          The Art of Beauty
        </h2>

        <div className="max-w-4xl mx-auto text-gray-300 space-y-6 text-lg leading-relaxed">
          <p>
            At Metro Pro Salon, makeup is more than just application — it is a
            refined art that enhances your natural beauty while expressing your
            unique personality. Every brush stroke is intentional, every detail
            perfected to create a look that feels effortlessly elegant and
            timeless.
          </p>

          <p>
            Whether it’s your wedding day, a special celebration, or a glamorous
            evening event, our expert artists tailor each look to suit your
            features, skin tone, and style. Using premium products and advanced
            techniques, we ensure a flawless finish that lasts, shines, and
            photographs beautifully in every light.
          </p>

          <p>
            Step into a world of luxury where beauty meets confidence. Relax as
            our professionals transform your vision into reality, leaving you
            feeling radiant, empowered, and unforgettable. Because true beauty
            isn’t just seen — it’s experienced.
          </p>
        </div>
      </div>

      {/* 💎 SERVICES GRID */}
      <div className="px-6 md:px-20 pb-20 bg-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-10 text-center">
          Our Makeup Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white/5 rounded-xl border border-white/10 hover:scale-105 hover:bg-white/10 transition duration-300 text-center"
            >
              <span className="text-lg font-medium text-white">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}