"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const products = [
  {
    id: 1,
    title: "Soft Premium",
    description: "Tecidos macios e resistentes com caimento perfeito.",
    image: "/images/hero.png",
    tag: "Mais vendido",
  },
  {
    id: 2,
    title: "Jaquetas",
    description: "Corte moderno, acabamento impecável para todas as estações.",
    image: "/images/soft-personalizado.png",
  },
  {
    id: 3,
    title: "Camisetas",
    description: "Básicas premium e coleções exclusivas para sua marca.",
    image: "/images/casal-soft.png",
  },
  {
    id: 4,
    title: "Linha Infantil",
    description: "Conforto e estilo pensados especialmente para crianças.",
    image: "/images/infantil.png",
  },
  {
    id: 5,
    title: "Linha Adulta",
    description: "Peças versáteis para o dia a dia com toque premium.",
    image: "/images/casal-soft.png",
  },
  {
    id: 6,
    title: "Coleções para Marcas",
    description: "Desenvolvimento completo de coleções exclusivas.",
    image: "/images/soft-cavalo.png",
    tag: "Exclusivo",
  },
  {
    id: 7,
    title: "Peças Personalizadas",
    description: "Do bordado ao corte: cada detalhe reflete sua identidade.",
    image: "/images/campo.png",
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group relative overflow-hidden bg-[#1a1a1a] cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-[#141414]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Tag */}
        {product.tag && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-[#B28B58] text-[#141414] text-[10px] font-semibold tracking-widest uppercase">
            {product.tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 border border-[#B28B58]/10 border-t-0 group-hover:border-[#B28B58]/30 transition-colors duration-300">
        <h3
          className="font-serif text-xl font-semibold text-[#F5F3F0] mb-2 group-hover:text-[#B28B58] transition-colors duration-300"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {product.title}
        </h3>
        <p className="text-[#F5F3F0]/50 text-sm leading-relaxed">
          {product.description}
        </p>

        {/* Bottom arrow */}
        <div className="mt-4 flex items-center gap-2 text-[#B28B58]/0 group-hover:text-[#B28B58] transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span className="text-xs font-medium tracking-wider uppercase">
            Ver mais
          </span>
          <span className="text-base">→</span>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="h-px w-0 bg-[#B28B58] group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}

export default function Products() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="produtos" className="section-padding bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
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
              Catálogo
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
            Nossos <span className="text-gradient">produtos</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-[#F5F3F0]/50 text-lg mt-4 max-w-xl mx-auto"
          >
            Cada linha pensada para representar sua marca com o máximo de
            sofisticação.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
