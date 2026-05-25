"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Qualidade impecável e acabamento diferenciado. As peças superaram todas as expectativas da nossa marca.",
    author: "Camila Rodrigues",
    role: "Fundadora — CR Equestrian",
    stars: 5,
  },
  {
    id: 2,
    text: "Conseguiram transformar nossa ideia em identidade. Cada peça conta a história da nossa marca.",
    author: "Rafael Mendonça",
    role: "Diretor Criativo — Cerrado Brand",
    stars: 5,
  },
  {
    id: 3,
    text: "Parceria incrível. Atenção aos detalhes, entrega no prazo e um produto final de altíssimo nível.",
    author: "Ana Luísa Ferreira",
    role: "CEO — Campo & Arte",
    stars: 5,
  },
  {
    id: 4,
    text: "Já fizemos 3 coleções com a VVEVA. Cada uma melhor que a anterior. Recomendo sem hesitar.",
    author: "Lucas Almeida",
    role: "Sócio — Pampa Co.",
    stars: 5,
  },
];

export default function Testimonials() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section className="section-padding bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#B28B58]" />
            <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
              Clientes
            </span>
            <span className="w-8 h-px bg-[#B28B58]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F3F0] leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            O que dizem sobre <span className="text-gradient">nós</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, margin: "-60px" });

            return (
              <motion.div
                key={t.id}
                ref={ref}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group p-8 border border-[#B28B58]/15 hover:border-[#B28B58]/40 bg-[#1a1a1a] transition-all duration-400 flex flex-col gap-6"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="fill-[#B28B58] text-[#B28B58]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote>
                  <span className="text-[#B28B58] text-5xl font-serif leading-none block -mb-4"
                    style={{ fontFamily: "var(--font-playfair)" }}>
                    &ldquo;
                  </span>
                  <p className="text-[#F5F3F0]/75 text-lg leading-relaxed font-light">
                    {t.text}
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-[#B28B58]/10">
                  <div className="w-10 h-10 rounded-full bg-[#B28B58]/20 flex items-center justify-center">
                    <span
                      className="text-[#B28B58] font-serif font-bold text-sm"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {t.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-[#F5F3F0] text-sm font-medium">
                      {t.author}
                    </p>
                    <p className="text-[#F5F3F0]/40 text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
