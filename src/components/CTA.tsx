"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden min-h-[60vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/soft-cavalo.png"
          alt="Soft VVEVA — estilo campo premium"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#141414]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3B2A1E]/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full"
      >
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-8 h-px bg-[#B28B58]" />
            <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
              Comece agora
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Sua marca merece{" "}
            <span className="text-gradient">algo único.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-[#F5F3F0]/60 text-lg leading-relaxed mb-10"
          >
            Vamos criar juntos peças que expressam sua identidade. Entre em
            contato e comece sua jornada com a VVEVA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToContact}
              className="group flex items-center gap-3 px-10 py-5 bg-[#B28B58] text-[#141414] font-semibold text-sm tracking-widest uppercase hover:bg-[#D9C2A3] transition-all duration-300"
            >
              <MessageCircle size={18} />
              Solicitar orçamento
            </button>
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-5 border border-[#F5F3F0]/30 text-[#F5F3F0] font-medium text-sm tracking-widest uppercase hover:border-[#B28B58] hover:text-[#B28B58] transition-all duration-300"
            >
              WhatsApp
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative corner line */}
      <div className="absolute bottom-0 right-0 w-48 h-px bg-gradient-to-l from-[#B28B58]/40 to-transparent" />
      <div className="absolute bottom-0 right-0 w-px h-48 bg-gradient-to-t from-[#B28B58]/40 to-transparent" />
    </section>
  );
}
