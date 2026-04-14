"use client";

import Navbar from "../components/Navbar";

export default function HairStyling() {
  const services = [
    "Hair Cut",
    "Hair Wash",
    "Blow Dry",
    "Hair Straightening",
    "Hair Coloring",
  ];

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      {/* 🔥 HERO SECTION */}
      <div
        className="h-[85vh] flex items-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519699047748-de8e457a634e')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

        {/* Content LEFT */}
        <div className="relative z-10 px-6 md:px-20 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 leading-tight">
            Hair Styling
          </h1>

          <p className="mt-6 text-gray-200 text-lg">
            Precision cuts, modern trends, and timeless elegance crafted just for you.
          </p>
        </div>
      </div>

      {/* ✨ STORY SECTION */}
      <div className="px-6 md:px-20 py-16 bg-gradient-to-b from-black to-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-8 text-center">
          The Art of Hair
        </h2>

        <div className="max-w-4xl mx-auto text-gray-300 space-y-6 text-lg leading-relaxed">
          <p>
            At Metro Pro Salon, hair styling is not just a service — it is a form
            of artistry. Every strand is treated with precision, every style
            crafted with intention. Our expert stylists understand that your
            hair is a reflection of your personality, and we take pride in
            creating looks that elevate your confidence and individuality.
          </p>

          <p>
            Whether you’re looking for a bold transformation or a subtle
            refinement, our team blends creativity with technique to deliver
            flawless results. From precision cuts to advanced styling and
            treatments, we use premium products and modern methods to ensure
            your hair not only looks stunning but feels healthy and vibrant.
          </p>

          <p>
            Step into a space where style meets sophistication. Relax, unwind,
            and let our professionals take care of every detail. When you leave,
            it won’t just be a new hairstyle — it will be a renewed sense of
            confidence that turns heads wherever you go.
          </p>
        </div>
      </div>

      {/* 💎 SERVICES GRID */}
      <div className="px-6 md:px-20 pb-20 bg-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-10 text-center">
          Our Hair Services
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