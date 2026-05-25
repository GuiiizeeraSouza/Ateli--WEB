"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  Shield,
  Scissors,
  Factory,
  Fingerprint,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Conforto premium",
    description:
      "Tecidos selecionados que proporcionam leveza e conforto incomparáveis em qualquer situação.",
  },
  {
    icon: Shield,
    title: "Alta durabilidade",
    description:
      "Costura reforçada e materiais resistentes para que cada peça dure muito mais.",
  },
  {
    icon: Scissors,
    title: "Acabamentos exclusivos",
    description:
      "Bordados, estampas e detalhes artesanais que elevam o nível de cada coleção.",
  },
  {
    icon: Factory,
    title: "Produção personalizada",
    description:
      "Pequenas e grandes tiragens com a mesma atenção ao detalhe em cada peça.",
  },
  {
    icon: Fingerprint,
    title: "Estilo autêntico",
    description:
      "Design que une a estética do campo com o lifestyle moderno de forma única.",
  },
  {
    icon: BadgeCheck,
    title: "Feito para sua marca",
    description:
      "Cada peça carrega a identidade da sua marca, do desenvolvimento à entrega.",
  },
];

export default function Features() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section className="section-padding bg-[#3B2A1E]/20 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#B28B58,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,#B28B58,transparent_60%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#B28B58]" />
            <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
              Por que escolher a VVEVA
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
            Nossos <span className="text-gradient">diferenciais</span>
          </motion.h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, margin: "-60px" });

            return (
              <motion.div
                key={feature.title}
                ref={ref}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group p-8 border border-[#B28B58]/15 hover:border-[#B28B58]/50 bg-[#141414]/60 backdrop-blur-sm transition-all duration-400"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center border border-[#B28B58]/30 group-hover:border-[#B28B58] group-hover:bg-[#B28B58]/10 transition-all duration-400 mb-6">
                  <Icon
                    size={20}
                    className="text-[#B28B58]/70 group-hover:text-[#B28B58] transition-colors duration-300"
                  />
                </div>

                {/* Checkmark + Title */}
                <div className="flex items-start gap-2 mb-3">
                  <span className="text-[#B28B58] text-lg mt-0.5">✓</span>
                  <h3
                    className="font-serif text-xl font-semibold text-[#F5F3F0] group-hover:text-[#D9C2A3] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {feature.title}
                  </h3>
                </div>

                <p className="text-[#F5F3F0]/45 text-sm leading-relaxed pl-6">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
