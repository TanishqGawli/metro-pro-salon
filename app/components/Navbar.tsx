"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Sparkles,
  Brush,
  Flower2,
  User,
  Palette,
} from "lucide-react";

export default function Navbar({ setService }: any) {
  const [showServices, setShowServices] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: any) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowServices(false);
        setActiveCategory(null);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ✅ CATEGORY DATA (MAIN → SUB SERVICES)
  const serviceData: any = {
    "Hair Styling": {
      icon: Scissors,
      items: [
        "Hair Cut",
        "Hair Wash",
        "Blow Dry",
        "Hair Straightening",
      ],
    },
    "Hair Coloring": {
      icon: Palette,
      items: [
        "Global Coloring",
        "Highlights",
        "Balayage",
        "Root Touchup",
      ],
    },
    Facials: {
      icon: Sparkles,
      items: [
        "Gold Facial",
        "Fruit Facial",
        "Acne Treatment",
        "Skin Glow Facial",
      ],
    },
    Makeup: {
      icon: Brush,
      items: [
        "Bridal Makeup",
        "Party Makeup",
        "HD Makeup",
      ],
    },
    Spa: {
      icon: Flower2,
      items: [
        "Head Massage",
        "Full Body Spa",
        "Relax Therapy",
      ],
    },
    Grooming: {
      icon: User,
      items: [
        "Cleanup",
        "Detan",
        "Polishing",
        "Waxing",
        "Pedicure",
        "Manicure",
        "Eyebrows",
      ],
    },
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/70 backdrop-blur-xl border-b border-white/10 text-white">
      <div className="flex justify-between items-center px-6 py-4">

        <h1 className="text-xl font-bold text-yellow-500 tracking-wide">
          Metro Pro Salon
        </h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#" className="hover:text-yellow-500 transition">
            Home
          </a>

          {/* SERVICES */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowServices(!showServices)}
              className="hover:text-yellow-500 transition"
            >
              Services
            </button>

            <AnimatePresence>
              {showServices && (
                <>
                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                  />

                  {/* Mega Menu */}
                  <motion.div
                    initial={{ y: "-100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed top-0 left-0 w-full h-[70vh] bg-black/95 backdrop-blur-2xl border-b border-white/10 z-[9999] p-8 overflow-y-auto"
                  >
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-semibold text-yellow-500">
                        Our Premium Services
                      </h2>

                      <button
                        onClick={() => {
                          setShowServices(false);
                          setActiveCategory(null);
                        }}
                        className="text-xl hover:text-yellow-500"
                      >
                        ✕
                      </button>
                    </div>

                    {/* ✅ MAIN VIEW */}
                    {!activeCategory ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                        {Object.keys(serviceData).map((category, i) => {
                          const Icon = serviceData[category].icon;
                          return (
                            <div
                              key={i}
                              onClick={() => setActiveCategory(category)}
                              className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white/5 hover:bg-white/10 hover:scale-105 transition cursor-pointer group"
                            >
                              <Icon className="text-yellow-500 group-hover:scale-110 transition" />
                              <span className="text-yellow-500 font-medium">
                                {category}
                              </span>
                            </div>
                          );
                        })}

                      </div>
                    ) : (
                      /* ✅ SUB SERVICES VIEW */
                      <div>
                        {/* Back */}
                        <button
                          onClick={() => setActiveCategory(null)}
                          className="mb-6 text-yellow-500 hover:underline"
                        >
                          ← Back
                        </button>

                        <h3 className="text-xl font-semibold text-yellow-500 mb-6">
                          {activeCategory}
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

                          {serviceData[activeCategory].items.map(
                            (item: string, i: number) => (
                              <div
                                key={i}
                                onClick={() => {
                                  setService(item);
                                  setShowServices(false);
                                  setActiveCategory(null);

                                  document
                                    .getElementById("booking")
                                    ?.scrollIntoView({
                                      behavior: "smooth",
                                    });
                                }}
                                className="p-4 rounded-lg bg-white/5 hover:bg-white/10 hover:scale-105 transition cursor-pointer"
                              >
                                {item}
                              </div>
                            )
                          )}

                        </div>
                      </div>
                    )}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <a href="#booking" className="hover:text-yellow-500 transition">
            Book
          </a>
        </div>

        {/* Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col items-center gap-4 pb-4 md:hidden"
          >
            <a href="#">Home</a>
            <a href="#booking">Book</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}