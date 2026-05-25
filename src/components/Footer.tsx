"use client";

import { motion } from "framer-motion";
import { Share2, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contato" className="bg-[#0e0e0e] border-t border-[#B28B58]/20">
      {/* Top divider line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#B28B58]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Logo & tagline */}
          <div className="flex flex-col gap-4">
            <span
              className="font-serif text-3xl font-bold tracking-[0.15em] text-gradient"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              VVEVA
            </span>
            <p className="text-[#F5F3F0]/50 text-sm leading-relaxed max-w-xs">
              Feito para quem vive sua própria história.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <p className="text-[#B28B58] text-xs font-medium tracking-[0.2em] uppercase mb-2">
              Navegação
            </p>
            {["#sobre", "#produtos", "#galeria", "#como-funciona"].map(
              (href) => (
                <button
                  key={href}
                  onClick={() => handleScroll(href)}
                  className="text-[#F5F3F0]/50 hover:text-[#B28B58] text-sm transition-colors duration-300 text-left capitalize"
                >
                  {href.replace("#", "").replace("-", " ")}
                </button>
              )
            )}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-[#B28B58] text-xs font-medium tracking-[0.2em] uppercase mb-2">
              Contato
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://instagram.com/vveva"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5F3F0]/50 hover:text-[#B28B58] transition-colors duration-300 text-sm"
              >
                <Share2 size={16} />
                Instagram @vveva
              </a>
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5F3F0]/50 hover:text-[#B28B58] transition-colors duration-300 text-sm"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href="mailto:contato@vveva.com.br"
                className="flex items-center gap-3 text-[#F5F3F0]/50 hover:text-[#B28B58] transition-colors duration-300 text-sm"
              >
                <Mail size={16} />
                contato@vveva.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[#B28B58]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#F5F3F0]/30 text-xs tracking-wider">
            © {new Date().getFullYear()} VVEVA. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B28B58]" />
            <p className="text-[#F5F3F0]/30 text-xs tracking-wider">
              Softs Premium • Fabricação Personalizada
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
