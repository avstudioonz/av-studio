"use client";

import { useState } from "react";

export default function Home() {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <main className="bg-black text-white">

      {/* NAVBAR (RESTORED ORIGINAL STRUCTURE) */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">

          <h1 className="font-bold tracking-widest">
            AV STUDIO
          </h1>

          <div className="hidden md:flex gap-8 text-xs uppercase text-zinc-400 items-center">

            <a href="#home">Inicio</a>
            <a href="#services">Servicios</a>
            <a href="#portfolio">Portafolio</a>
            <a href="#testimonials">Testimonios</a>

            {/* MÁS DROPDOWN */}
            <div className="relative">

              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="hover:text-[#FFE46A]"
              >
                Más ▾
              </button>

              {moreOpen && (
                <div className="absolute top-8 right-0 bg-[#111] border border-white/10 rounded-xl p-4 flex flex-col gap-3 text-sm w-44">

                  <a href="#about">Conócenos</a>
                  <a href="#learn">Aprende</a>
                  <a href="#courses">Cursos</a>
                  <a href="#contact">Contáctanos</a>

                </div>
              )}

            </div>

          </div>

        </div>
      </nav>

      {/* HERO (RESTORED CLEAN VERSION) */}
      <section id="home" className="min-h-screen flex items-center pt-28">

        <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 items-center">

          <div>

            <p className="text-[#FFE46A] uppercase tracking-[5px] text-xs mb-5">
              Branding · Fotografía · Web
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Construimos marcas
              <br />
              con identidad real
            </h1>

            <p className="text-zinc-400 mb-8">
              Diseño estratégico y contenido visual para marcas que quieren crecer.
            </p>

            {/* HERO BUTTONS (SIN WHATSAPP) */}
            <div className="flex gap-3 flex-wrap">

              <a href="#services" className="border px-5 py-2 rounded-full">
                Servicios
              </a>

              <a href="#portfolio" className="border px-5 py-2 rounded-full">
                Portafolio
              </a>

              <a href="#testimonials" className="border px-5 py-2 rounded-full">
                Testimonios
              </a>

            </div>

          </div>

          <div className="aspect-video bg-[#111] rounded-xl flex items-center justify-center text-zinc-500">
            Video de presentación
          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section id="services" className="py-24">

        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <h2 className="text-4xl font-bold mb-10">
            Servicios
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-[#111] rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-[#FFE46A]">Redes sociales</h3>
              </div>
            </div>

            <div className="bg-[#111] rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-[#FFE46A]">Fotografía</h3>
              </div>
            </div>

            <div className="bg-[#111] rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-[#FFE46A]">Diseño web</h3>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-24 bg-[#111]">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-4xl font-bold">Portafolio</h2>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-4xl font-bold">Testimonios</h2>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-white/10 py-20">

        <div className="max-w-6xl mx-auto px-5 text-center">

          <p className="italic text-zinc-400 mb-10">
            “El diseño no es cómo se ve, es cómo funciona.”
          </p>

          <div className="space-y-2 text-sm text-zinc-400">
            <p>infooavstudio@gmail.com</p>
            <p>+34 667 310 719</p>
            <p>@avstudio.vlc</p>
          </div>

        </div>

      </footer>

      {/* ONLY WHATSAPP FLOAT BUTTON (UNCHANGED STYLE) */}
      <a
        href="https://wa.me/34667310719"
        className="fixed bottom-6 right-6 bg-[#25D366] w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
      >
        📩
      </a>

    </main>
  );
}