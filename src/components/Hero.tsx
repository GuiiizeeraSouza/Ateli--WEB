"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const scrollY = window.scrollY;
      parallaxRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToAbout = () => {
    document.querySelector("#sobre")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Background image with parallax */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 scale-110 will-change-transform"
      >
        <Image
          src="/images/banner.png"
          alt="Peças premium VVEVA — banner principal"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/60 via-[#141414]/40 to-[#141414]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/70 via-transparent to-transparent" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-12 h-px bg-[#B28B58]" />
            <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
              Softs Premium Personalizados
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            className="font-serif text-[clamp(4rem,10vw,8rem)] font-bold leading-none tracking-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="text-gradient">VVEVA</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="font-serif text-[clamp(1.4rem,3vw,2.2rem)] font-light text-[#F5F3F0]/90 mb-4 leading-snug"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Peças que carregam identidade.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="text-[#F5F3F0]/60 text-base md:text-lg max-w-xl leading-relaxed mb-12"
          >
            Criamos softs premium personalizados para marcas que querem vestir
            estilo, conforto e autenticidade.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToAbout}
              className="px-8 py-4 bg-[#B28B58] text-[#141414] font-medium text-sm tracking-widest uppercase hover:bg-[#D9C2A3] transition-all duration-300"
            >
              Conheça nosso trabalho
            </button>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 border border-[#F5F3F0]/40 text-[#F5F3F0] font-medium text-sm tracking-widest uppercase hover:border-[#B28B58] hover:text-[#B28B58] transition-all duration-300"
            >
              Solicitar orçamento
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#B28B58]/60 hover:text-[#B28B58] transition-colors flex flex-col items-center gap-1"
        aria-label="Rolar para baixo"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
