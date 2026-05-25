"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Category = "todos" | "infantil" | "adulto" | "softs" | "colecoes";

const categories: { key: Category; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "infantil", label: "Infantil" },
  { key: "adulto", label: "Adulto" },
  { key: "softs", label: "Softs" },
  { key: "colecoes", label: "Coleções" },
];

const galleryItems = [
  {
    id: 1,
    src: "/images/hero.png",
    alt: "Soft premium country — VVEVA",
    title: "Soft Premium Country",
    category: "softs" as Category,
    span: "row-span-2",
  },
  {
    id: 2,
    src: "/images/casal-soft.png",
    alt: "Casal com softs adulto premium",
    title: "Softs Adulto Premium",
    category: "adulto" as Category,
    span: "",
  },
  {
    id: 3,
    src: "/images/infantil.png",
    alt: "Linha infantil VVEVA",
    title: "Linha Infantil",
    category: "infantil" as Category,
    span: "",
  },
  {
    id: 4,
    src: "/images/soft-cavalo.png",
    alt: "Soft VVEVA — coleção equestre",
    title: "Coleção Equestre",
    category: "colecoes" as Category,
    span: "row-span-2",
  },
  {
    id: 5,
    src: "/images/soft-personalizado.png",
    alt: "Soft com logo personalizado",
    title: "Soft Personalizado",
    category: "adulto" as Category,
    span: "",
  },
  {
    id: 6,
    src: "/images/infantil.png",
    alt: "Soft infantil premium",
    title: "Soft Infantil",
    category: "softs" as Category,
    span: "",
  },
  {
    id: 7,
    src: "/images/campo.png",
    alt: "Lookbook campo VVEVA",
    title: "Lookbook Campo",
    category: "colecoes" as Category,
    span: "",
  },
  {
    id: 8,
    src: "/images/casal-soft.png",
    alt: "Coleção adulto exclusiva",
    title: "Coleção Exclusiva",
    category: "adulto" as Category,
    span: "col-span-2",
  },
];

function GalleryItem({
  item,
  index,
}: {
  item: (typeof galleryItems)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative overflow-hidden bg-[#1a1a1a] cursor-pointer ${item.span}`}
    >
      <div className="relative w-full h-64 sm:h-72">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-5">
          <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
            <p className="text-[#B28B58] text-[10px] tracking-[0.2em] uppercase font-medium mb-1">
              VVEVA
            </p>
            <p
              className="font-serif text-[#F5F3F0] text-lg font-semibold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {item.title}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("todos");
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const filtered =
    activeCategory === "todos"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="galeria" className="section-padding bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#B28B58]" />
            <span className="text-[#B28B58] text-xs font-medium tracking-[0.3em] uppercase">
              Portfólio
            </span>
            <span className="w-8 h-px bg-[#B28B58]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F3F0] leading-tight mb-10"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nossa <span className="text-gradient">galeria</span>
          </motion.h2>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat.key
                    ? "bg-[#B28B58] text-[#141414]"
                    : "border border-[#B28B58]/30 text-[#F5F3F0]/50 hover:border-[#B28B58] hover:text-[#B28B58]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Gallery grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <GalleryItem key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
