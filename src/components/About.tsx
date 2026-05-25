"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="relative overflow-hidden bg-[#141414]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            ref={ref}
            className="relative h-[50vh] lg:h-auto overflow-hidden"
          >
            <Image
              src="/images/infantil.png"
              alt="Crianças com softs premium VVEVA"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#141414]/30 hidden lg:block" />
          </motion.div>

          {/* Text column */}
          <div className="flex items-center px-8 md:px-16 py-20 lg:py-0 bg-[#141414]">
            <div className="max-w-lg">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex items-center gap-3 mb-8"
              >
                <span className="w-8 h-px bg-[#B28B58]" />
                <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
                  Sobre nós
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="font-serif text-4xl md:text-5xl font-bold text-[#F5F3F0] leading-tight mb-8"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Nossa <br />
                <span className="text-gradient">história</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-[#F5F3F0]/65 text-lg leading-relaxed mb-6"
              >
                A VVEVA nasceu para transformar peças em identidade. Mais do que
                fabricar roupas, criamos produtos que representam marcas,
                pessoas e estilos de vida.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-[#F5F3F0]/45 text-base leading-relaxed mb-10"
              >
                Cada detalhe é pensado com cuidado: do tecido ao acabamento,
                da estampa ao caimento. Aqui, tradição e modernidade andam
                juntas para entregar o que sua marca merece.
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="grid grid-cols-3 gap-6 pt-8 border-t border-[#B28B58]/20"
              >
                {[
                  { value: "500+", label: "Peças produzidas" },
                  { value: "50+", label: "Marcas atendidas" },
                  { value: "100%", label: "Personalizado" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="font-serif text-2xl font-bold text-gradient"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[#F5F3F0]/40 text-xs tracking-wide mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
