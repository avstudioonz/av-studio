"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-black text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex justify-between items-center">

          <h2 className="text-white text-lg font-semibold tracking-widest">
            AV STUDIO
          </h2>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex gap-10 text-xs uppercase tracking-[3px] text-zinc-400">
            <a className="hover:text-[#FFE46A] transition" href="#">Inicio</a>
            <a className="hover:text-[#FFE46A] transition" href="#">Servicios</a>
            <a className="hover:text-[#FFE46A] transition" href="#">Portfolio</a>
            <a className="hover:text-[#FFE46A] transition" href="#">Contacto</a>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl"
          >
            ☰
          </button>

        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 right-0 w-full h-full bg-black z-50 flex flex-col items-center justify-center gap-10 text-xl uppercase tracking-[4px]"
          >

            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 text-2xl"
            >
              ✕
            </button>

            <a onClick={() => setMenuOpen(false)} href="#">Inicio</a>
            <a onClick={() => setMenuOpen(false)} href="#">Servicios</a>
            <a onClick={() => setMenuOpen(false)} href="#">Portfolio</a>
            <a onClick={() => setMenuOpen(false)} href="#">Contacto</a>

          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="min-h-screen flex items-center pt-28">
        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[6px] text-[#FFE46A] mb-5 text-xs md:text-sm"
          >
            Branding · Fotografía · Diseño Web
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] mb-6"
          >
            Estudio creativo
            <br />
            para marcas reales
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-sm md:text-lg text-zinc-400 mb-8"
          >
            Construimos identidad visual, estrategia y contenido para marcas que quieren posicionarse con intención.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-3">

            <a
              href="https://wa.me/000000000"
              className="bg-[#FFE46A] text-black px-7 py-3 rounded-full font-semibold hover:scale-105 transition text-center"
            >
              Solicitar presupuesto
            </a>

            <a
              href="#"
              className="border border-[#FFE46A] text-[#FFE46A] px-7 py-3 rounded-full hover:scale-105 transition text-center"
            >
              Briefing
            </a>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-28 bg-[#111111]">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto px-5 md:px-8 text-center"
        >

          <p className="text-[#FFE46A] uppercase tracking-[6px] mb-5 text-xs">
            Estudio creativo
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Diseño con intención,
            no con decoración.
          </h2>

          <p className="text-zinc-400">
            Transformamos ideas en sistemas visuales claros, coherentes y funcionales.
          </p>

        </motion.div>

      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-28 bg-black">

        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <h2 className="text-3xl md:text-5xl font-semibold text-center mb-14">
            Servicios
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {[
              { t: "Branding", d: "Identidad visual y estrategia de marca." },
              { t: "Fotografía", d: "Contenido visual para marcas reales." },
              { t: "Diseño Web", d: "Webs rápidas y enfocadas en conversión." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#111111] p-7 rounded-xl border border-white/10 hover:border-[#FFE46A] transition"
              >
                <h3 className="text-lg font-semibold mb-2">
                  {item.t}
                </h3>
                <p className="text-zinc-400 text-sm">
                  {item.d}
                </p>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* PORTFOLIO */}
      <section className="py-24 md:py-28 bg-[#111111]">

        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <h2 className="text-3xl md:text-5xl font-semibold text-center mb-14">
            Portfolio
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {[
              "https://images.unsplash.com/photo-1526481280695-3c687fd5432c",
              "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
              "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-xl relative"
              >
                <img
                  src={img}
                  className="w-full h-[260px] md:h-[320px] object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
                  <p className="text-white text-sm">
                    Proyecto {i + 1}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* CONTACTO */}
      <section className="py-24 md:py-28 bg-black">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-5 md:px-8 text-center"
        >

          <h2 className="text-3xl md:text-5xl font-semibold mb-5">
            ¿Trabajamos juntos?
          </h2>

          <p className="text-zinc-400 mb-8">
            Cuéntanos tu proyecto y te respondemos con una propuesta clara.
          </p>

          <a
            href="mailto:contacto@avstudio.com"
            className="bg-[#FFE46A] text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Contactar
          </a>

        </motion.div>

      </section>

    </main>
  );
}