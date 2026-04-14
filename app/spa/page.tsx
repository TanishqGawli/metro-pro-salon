"use client";

import Navbar from "../components/Navbar";

export default function Spa() {
  const services = [
    "Head Massage",
    "Full Body Spa",
    "Relax Therapy"
  ];

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      {/* 🔥 HERO SECTION */}
      <div
        className="h-[85vh] flex items-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

        {/* Content LEFT */}
        <div className="relative z-10 px-6 md:px-20 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 leading-tight">
            Luxury Spa
          </h1>

          <p className="mt-6 text-gray-200 text-lg">
            Relax, rejuvenate, and rediscover your inner calm.
          </p>
        </div>
      </div>

      {/* ✨ STORY SECTION */}
      <div className="px-6 md:px-20 py-16 bg-gradient-to-b from-black to-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-8 text-center">
          The Essence of Relaxation
        </h2>

        <div className="max-w-4xl mx-auto text-gray-300 space-y-6 text-lg leading-relaxed">
          <p>
            At Metro Pro Salon, our spa experience is designed to take you away
            from the noise of everyday life and into a world of pure serenity.
            From the moment you step in, the calming ambiance, gentle aromas,
            and soothing atmosphere begin to melt away stress, allowing your
            mind and body to unwind completely.
          </p>

          <p>
            Our therapies are crafted to restore balance and energy. Whether it’s
            a deeply relaxing head massage, a full body spa session, or a
            rejuvenating therapy, each treatment is performed with expert care
            and attention. We combine traditional techniques with modern luxury
            to ensure your body feels refreshed and revitalized.
          </p>

          <p>
            This is more than just relaxation — it’s a complete experience of
            renewal. Let go of tension, recharge your spirit, and step out with
            a sense of calm and clarity. Because true luxury is not just how you
            look, but how you feel within.
          </p>
        </div>
      </div>

      {/* 💎 SERVICES GRID */}
      <div className="px-6 md:px-20 pb-20 bg-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-10 text-center">
          Our Spa Services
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