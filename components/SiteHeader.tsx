'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, MessageSquare, X } from 'lucide-react';
import { MSS_IMAGES, buildWhatsAppUrl } from '@/lib/mss-data';
import ResilientImage from './ResilientImage';

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#atendimento', label: 'Atendimento' },
  { href: '#solucoes', label: 'Soluções de TI' },
] as const;

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark / Logo */}
        <a
          href="#inicio"
          className="flex items-center shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          aria-label="MSS Info Página Inicial"
        >
          <div className="bg-badge-light rounded-sm px-3 py-1.5 flex items-center justify-center">
            <ResilientImage
              src={MSS_IMAGES.logo}
              alt="MSS Info — Tecnologia, Suporte e Soluções"
              variant="logo"
              priority
              width={270}
              height={180}
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
          </div>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[15px] font-semibold text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp hover:opacity-90 active:scale-[0.99] px-3 py-2 sm:px-5 sm:py-2.5 rounded-sm font-label text-xs sm:text-[15px] font-semibold transition-all duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden px-4 pb-4 pt-2 border-t border-outline-variant flex flex-col gap-1 bg-surface-container-lowest"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2.5 px-2 rounded-sm font-label text-[15px] font-semibold text-on-surface hover:bg-surface-container transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
