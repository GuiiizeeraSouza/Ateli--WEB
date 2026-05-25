"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Você entra em contato",
    description:
      "Nos chame pelo WhatsApp, Instagram ou e-mail. Vamos te ouvir com atenção.",
  },
  {
    number: "02",
    title: "Entendemos sua marca",
    description:
      "Conversamos sobre sua identidade, público e estilo desejado para desenvolver o melhor conceito.",
  },
  {
    number: "03",
    title: "Desenvolvemos as peças",
    description:
      "Nossa equipe cria os modelos, escolhe tecidos e define os acabamentos ideais para você.",
  },
  {
    number: "04",
    title: "Produzimos",
    description:
      "Cada peça é fabricada com cuidado e controle de qualidade em todas as etapas.",
  },
  {
    number: "05",
    title: "Entregamos",
    description:
      "Sua coleção chega até você com toda a qualidade e personalidade da VVEVA.",
  },
];

export default function HowItWorks() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="como-funciona" className="section-padding bg-[#0e0e0e] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-full bg-[radial-gradient(ellipse_at_left,#3B2A1E/30,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#B28B58]" />
            <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
              Processo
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
            Como <span className="text-gradient">funciona</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B28B58]/5 via-[#B28B58]/40 to-[#B28B58]/5" />

          <div className="flex flex-col gap-16">
            {steps.map((step, i) => {
              const ref = useRef(null);
              const isInView = useInView(ref, { once: true, margin: "-80px" });
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  ref={ref}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                    isLeft ? "" : "md:[&>*:first-child]:order-2"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${isLeft ? "md:text-right md:pr-16" : "md:pl-16 md:col-start-2"}`}
                  >
                    <span
                      className="font-serif text-7xl font-bold text-gradient opacity-20 leading-none block"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {step.number}
                    </span>
                    <h3
                      className="font-serif text-2xl font-semibold text-[#F5F3F0] mt-2 mb-3"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#F5F3F0]/50 text-base leading-relaxed max-w-sm md:ml-auto">
                      {step.description}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="w-5 h-5 rounded-full bg-[#B28B58] ring-4 ring-[#141414] ring-offset-0 shadow-[0_0_20px_rgba(178,139,88,0.5)]"
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  {!isLeft && <div className="hidden md:block md:order-first" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
