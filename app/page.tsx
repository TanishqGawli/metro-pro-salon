"use client";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import Navbar from "./components/Navbar";

export default function Home() {

  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [success, setSuccess] = useState(false);

  const handleBooking = (e: any) => {
    e.preventDefault();

    if (!service || !name || !phone || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    const message = `New Booking:
Service: ${service}
Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}`;

    const url = `https://wa.me/919912863408?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20">

      <Navbar setService={setService} />

      {success && (
        <div className="fixed top-5 right-5 bg-green-500 px-6 py-3 rounded-lg shadow-lg z-50">
          Booking Opened in WhatsApp ✅
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919912863408?text=I%20want%20to%20book%20an%20appointment"
        target="_blank"
        className="fixed bottom-5 right-5 bg-green-500 p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-green-500/50 transition z-50 flex items-center justify-center"
      >
        <FaWhatsapp size={24} color="white" />
      </a>

      {/* 🔥 HERO SECTION WITH FIXED VIDEO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        {/* 🎥 PREMIUM VIDEO */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        <video
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  className="absolute w-full h-full object-cover"
>
  <source src="/videos/hero.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
        

        {/* 🌑 DARK LUXURY OVERLAY */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* ✨ CONTENT */}
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-7xl font-bold text-yellow-500"
          >
            Metro Pro Salon
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-gray-300 text-lg"
          >
            Experience Luxury Like Never Before
          </motion.p>

          <a href="#booking">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-3 bg-yellow-500 text-black rounded-full font-semibold shadow-lg hover:shadow-yellow-500/50"
            >
              Book Appointment
            </motion.button>
          </a>
        </div>

      </section>

      {/* Services Section */}
<section
  className="relative px-6 py-16 overflow-hidden"
  id="services"
>
  {/* 🖼️ BACKGROUND IMAGE */}
  <div
    className="absolute inset-0 bg-cover bg-center opacity-20"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9')",
    }}
  ></div>

  {/* 🌑 DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/80"></div>

  {/* ✨ CONTENT */}
  <div className="relative z-10">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-500">
      Our Services
    </h2>

    <p className="text-center text-gray-400 mt-2">
      Premium care for your style and beauty
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
      {[
        { title: "Hair Styling", link: "/hair-styling" }, // ✅ FIXED HERE
        { title: "Facials", link: "/facials" },
        { title: "Makeup", link: "/makeup" },
        { title: "Spa", link: "/spa" },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          whileHover={{ scale: 1.05 }}
          className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-lg"
        >
          <h3 className="text-xl font-semibold text-yellow-500">
            {item.title}
          </h3>

          <p className="text-gray-400 mt-2">
            Premium professional service
          </p>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => {
                setService(item.title);
                document.getElementById("booking")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="flex-1 bg-yellow-500 text-black py-2 rounded-lg text-sm hover:scale-105 transition"
            >
              Book Now
            </button>

            <a
              href={item.link}
              className="flex-1 text-center border border-yellow-500 text-yellow-500 py-2 rounded-lg text-sm hover:bg-yellow-500 hover:text-black transition"
            >
              View
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>
      {/* Gallery Section */}
      <section className="px-6 py-16 bg-black" id="gallery">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-500">
          Our Work
        </h2>

        <p className="text-center text-gray-400 mt-2">
          Real transformations from our salon
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {[
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
            "https://images.unsplash.com/photo-1519741497674-611481863552",
            "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1",
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8",
            "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
            "https://images.unsplash.com/photo-1605497788044-5a32c7078486",
            "https://images.unsplash.com/photo-1559599101-f09722fb4948",
            "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
          ].map((img, index) => (
            <div key={index} className="overflow-hidden rounded-xl">
              <img
                src={img}
                alt="gallery"
                className="w-full h-40 md:h-60 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Booking Section */}
<section
  className="relative px-6 py-16 overflow-hidden"
  id="booking"
>
  {/* 🖼️ BACKGROUND IMAGE */}
  <div
    className="absolute inset-0 bg-cover bg-center opacity-20"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1605497788044-5a32c7078486')",
    }}
  ></div>

  {/* 🌑 DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/85"></div>

  {/* ✨ CONTENT */}
  <div className="relative z-10">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-500">
      Book Appointment
    </h2>

    <form
      onSubmit={handleBooking}
      className="max-w-xl mx-auto mt-10 flex flex-col gap-5 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-xl shadow-xl"
    >

      {/* ✅ SERVICE DROPDOWN (FIXED) */}
      <select
        value={service}
        onChange={(e) => setService(e.target.value)}
        className="p-3 rounded-lg bg-black border border-white/10 text-yellow-500"
      >
        <option value="">Select Service</option>

        <optgroup label="Hair Styling">
          <option>Hair Styling</option>
          <option>Hair Cut</option>
          <option>Hair Wash</option>
          <option>Blow Dry</option>
          <option>Hair Straightening</option>
        </optgroup>

        <optgroup label="Hair Coloring">
          <option>Hair Colouring</option>
          <option>Global Colouring</option>
          <option>Highlights</option>
          <option>Balayage</option>
          <option>Root Touchup</option>
        </optgroup>

        <optgroup label="Hair Treatment">
          <option>Hair Treatment</option>
          <option>Hair Spa</option>
          <option>Keratin</option>
          <option>Botox</option>
          <option>Smoothing</option>
        </optgroup>

        <optgroup label="Facials">
          <option>Gold Facial</option>
          <option>Fruit Facial</option>
          <option>Acne Treatment</option>
          <option>Skin Glow Facial</option>
        </optgroup>

        <optgroup label="Makeup">
          <option>Bridal Makeup</option>
          <option>Party Makeup</option>
          <option>HD Makeup</option>
        </optgroup>

        <optgroup label="Spa">
          <option>Spa</option>
          <option>Head Massage</option>
          <option>Relax Therapy</option>
        </optgroup>

        <optgroup label="Grooming">
          <option>Grooming</option>
          <option>Cleanup</option>
          <option>Detan</option>
          <option>Polishing</option>
          <option>Waxing</option>
          <option>Pedicure</option>
          <option>Manicure</option>
          <option>Eyebrows</option>
        </optgroup>
      </select>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-3 rounded-lg bg-black border border-white/10 focus:border-yellow-500 outline-none"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="p-3 rounded-lg bg-black border border-white/10 focus:border-yellow-500 outline-none"
      />

      <div className="flex gap-4">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="p-3 w-1/2 rounded-lg bg-black border border-white/10 focus:border-yellow-500"
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="p-3 w-1/2 rounded-lg bg-black border border-white/10 focus:border-yellow-500"
        />
      </div>

      <button
        type="submit"
        className="bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:scale-105 transition shadow-lg hover:shadow-yellow-500/50"
      >
        Confirm Booking
      </button>
    </form>
  </div>
</section>
{/* 💎 ABOUT US (NEW SECTION) */}
      <section
        className="relative px-6 py-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/85"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-500 mb-6">
            About Metro Pro Salon
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            Located in the heart of Malkajgiri, Hyderabad, Metro Pro Salon is a
            destination where style meets sophistication. We are dedicated to
            delivering world-class grooming and beauty services in a space
            designed for comfort and luxury.
          </p>

          <p className="text-gray-300 leading-relaxed mb-6">
            Our team of skilled professionals combines modern techniques with
            premium products to create personalized experiences for every
            client. Whether it’s a simple refresh or a complete transformation,
            we ensure every visit feels exclusive and refined.
          </p>

          <p className="text-gray-300 leading-relaxed">
            At Metro Pro Salon, we believe beauty is not just about appearance —
            it’s about confidence. Step into our salon and experience a level of
            care that goes beyond expectations.
          </p>
        </div>
      </section>
      {/* 👑 FOUNDER SECTION */}
<section className="relative px-6 md:px-20 py-20 overflow-hidden">

  {/* 🖼️ Subtle Background */}
  <div
    className="absolute inset-0 bg-cover bg-center opacity-10"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9')",
    }}
  ></div>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/85"></div>

  {/* Content */}
  <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">

    {/* 📸 IMAGE */}
    <div className="flex justify-center">
      <img
        src="/images/ranjith.jpg"
        alt="Ranjith Ellakanti"
        className="w-[300px] md:w-[400px] rounded-2xl object-cover shadow-2xl border border-yellow-500/20"
      />
    </div>

    {/* ✍️ TEXT */}
    <div>
      <h2 className="text-3xl md:text-4xl font-bold text-yellow-500 mb-6">
        The Mastermind Behind Metro Pro Salon
      </h2>

      <h3 className="text-xl text-white font-semibold mb-4">
        Ranjith Ellakanti
      </h3>

      <div className="space-y-5 text-gray-300 leading-relaxed">

        <p>
  With a total of 15 years of experience in the professional salon industry,
  Ranjith Ellakanti is the vision and precision behind Metro Pro Salon.
  His journey began with a deep passion for transforming not just appearances,
  but confidence itself. Over the years, he has worked with renowned brands
  like Jawed Habib’s, Toni & Guy, and Hair Kraft, gaining expertise across
  diverse styles and techniques. Trained in Chennai and refined through years
  of hands-on experience, he has mastered the art of blending modern trends
  with timeless techniques, creating a signature style that reflects elegance
  and perfection.
</p>

<p>
  Ranjith believes that every client deserves a personalized experience.
  His approach goes beyond routine services — it is about understanding
  individuality, enhancing natural beauty, and delivering results that
  feel luxurious yet effortless. His exposure to top-tier salons and
  continuous learning has shaped his eye for detail and commitment to
  excellence, which is what truly sets Metro Pro Salon apart.
</p>

<p>
  Backed by a team of highly skilled professionals trained under his
  guidance, the salon stands as a reflection of his standards. Each team
  member carries forward his vision of precision, creativity, and care.
  Together, they create an environment where innovation meets comfort,
  ensuring every client walks out feeling confident, refreshed, and
  truly valued.
</p>

      </div>
    </div>

  </div>
</section>
      {/* 📞 CONTACT SECTION */}
<section
  className="relative px-6 py-20"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1487412912498-0447578fcca8')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/85"></div>

  {/* Content */}
  <div className="relative z-10 max-w-5xl mx-auto text-center">

    <h2 className="text-3xl md:text-4xl font-bold text-yellow-500 mb-10">
      Contact Us
    </h2>

    <p className="text-gray-400 mb-10">
      We’d love to hear from you. Visit us or connect with us online.
    </p>

    <div className="grid md:grid-cols-3 gap-6">

      {/* 📍 LOCATION */}
      <a
        href="https://maps.app.goo.gl/vCNnPYPdmW6KZFoJA?g_st=aw"
        target="_blank"
        className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl hover:scale-105 hover:bg-white/10 transition"
      >
        <h3 className="text-yellow-500 text-xl font-semibold mb-2">
          Our Location
        </h3>
        <p className="text-gray-300 text-sm">
          Malkajgiri, Hyderabad
        </p>
        <p className="text-gray-500 text-xs mt-2">
          Tap to open in Google Maps
        </p>
      </a>

      {/* 📸 INSTAGRAM */}
      <a
        href="https://www.instagram.com/metropro1618?utm_source=qr&igsh=MTUyOXczMzE0ejVlbA=="
        target="_blank"
        className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl hover:scale-105 hover:bg-white/10 transition"
      >
        <h3 className="text-yellow-500 text-xl font-semibold mb-2">
          Instagram
        </h3>
        <p className="text-gray-300 text-sm">
          @metropro1618
        </p>
        <p className="text-gray-500 text-xs mt-2">
          Follow us for updates & transformations
        </p>
      </a>

      {/* 📧 EMAIL */}
      <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl hover:scale-105 hover:bg-white/10 transition">
        <h3 className="text-yellow-500 text-xl font-semibold mb-2">
          Email Us
        </h3>
        <p className="text-gray-300 text-sm">
          metroprosalon@gmail.com
        </p>
        <p className="text-gray-500 text-xs mt-2">
          Reach out for bookings & queries
        </p>
      </div>

    </div>
  </div>
</section>

    </div>
  );
}