"use client";

import Navbar from "../components/Navbar";

export default function Facials() {
  const services = [
    "Gold Facial",
    "Fruit Facial",
    "Acne Treatment",
    "Skin Glow Facial",
  ];

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      {/* 🔥 HERO SECTION (VISIBLE IMAGE + LEFT TEXT) */}
      <div
        className="h-[85vh] flex items-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* 🔥 Left Gradient Overlay (for readability) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

        {/* Content LEFT */}
        <div className="relative z-10 px-6 md:px-20 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 leading-tight">
            Luxury Facials
          </h1>

          <p className="mt-6 text-gray-200 text-lg">
            Where skincare meets indulgence and every touch brings out your
            natural glow.
          </p>
        </div>
      </div>

      {/* ✨ STORY SECTION */}
      <div className="px-6 md:px-20 py-16 bg-gradient-to-b from-black to-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-8 text-center">
          The Experience
        </h2>

        <div className="max-w-4xl mx-auto text-gray-300 space-y-6 text-lg leading-relaxed">
          <p>
            At Metro Pro Salon, facials are more than just skincare treatments —
            they are a journey into relaxation and rejuvenation. From the moment
            you step into our space, every detail is designed to calm your mind
            and revive your skin. Soft lighting, soothing aromas, and expert
            hands come together to create an experience that feels truly
            indulgent.
          </p>

          <p>
            Our facial therapies are tailored to your unique skin type and
            concerns. Whether it’s restoring hydration, enhancing your natural
            glow, or targeting specific issues like acne or dullness, each
            session is customized with precision. We use premium products and
            advanced techniques to ensure visible, lasting results that go
            beyond the surface.
          </p>

          <p>
            This is your time to pause, unwind, and reconnect with yourself.
            Leave behind the stress of everyday life and step into a world where
            beauty meets tranquility. When you walk out, it’s not just your skin
            that feels refreshed — it’s your entire being.
          </p>
        </div>
      </div>

      {/* 💎 SERVICES GRID */}
      <div className="px-6 md:px-20 pb-20 bg-zinc-900">
        <h2 className="text-3xl font-semibold text-yellow-500 mb-10 text-center">
          Our Facial Treatments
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