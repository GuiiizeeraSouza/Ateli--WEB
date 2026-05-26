"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "@/assets/images/logo.png";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Produtos", href: "#produtos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#141414]/95 backdrop-blur-md border-b border-[#B28B58]/20 py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group"
          >
            <Image
              src={logo}
              alt="VVEVA"
              height={72}
              className="h-20 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-sm font-medium tracking-wider text-[#F5F3F0]/70 hover:text-[#B28B58] transition-colors duration-300 uppercase"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick("#contato")}
              className="ml-2 px-5 py-2.5 border border-[#B28B58] text-[#B28B58] text-sm font-medium tracking-wider uppercase hover:bg-[#B28B58] hover:text-[#141414] transition-all duration-300"
            >
              Orçamento
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-[#F5F3F0] p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#141414] flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={() => handleLinkClick(link.href)}
                className="font-serif text-3xl font-medium text-[#F5F3F0] hover:text-[#B28B58] transition-colors duration-300"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => handleLinkClick("#contato")}
              className="mt-4 px-8 py-3 border border-[#B28B58] text-[#B28B58] text-base font-medium tracking-wider uppercase hover:bg-[#B28B58] hover:text-[#141414] transition-all duration-300"
            >
              Solicitar Orçamento
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
