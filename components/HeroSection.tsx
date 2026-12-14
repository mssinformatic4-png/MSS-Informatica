'use client';

import { motion } from 'motion/react';
import { MessageSquare, ShieldCheck } from 'lucide-react';
import heroNotebookImg from '@/src/assets/images/hero_notebook_tech_1797276994791.jpg';
import { buildWhatsAppUrl } from '@/lib/mss-data';
import ResilientImage from './ResilientImage';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-royal-blue via-surface-container-low to-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col gap-5 md:gap-6 items-start"
        >
          <div className="inline-flex items-center gap-2 text-secondary font-label text-xs sm:text-[13px] font-semibold tracking-wide">
            <ShieldCheck className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />
            <span>Atendimento Remoto e Presencial · Técnicos Disponíveis</span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[58px] tracking-[-0.02em] font-bold text-on-surface text-balance">
            Suporte técnico e soluções de TI para sua empresa e sua casa
          </h1>

          <p className="font-body text-[15px] leading-[24px] sm:text-[18px] sm:leading-[28px] text-on-surface-variant text-pretty max-w-prose">
            Manutenção de computadores, redes Wi-Fi, upgrades e suporte remoto ou presencial sem filas de espera.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href={buildWhatsAppUrl('Suporte técnico imediato')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp hover:opacity-90 active:scale-[0.99] px-6 py-3.5 sm:py-3 rounded-sm font-label text-[15px] font-semibold transition-all duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chamar Suporte no WhatsApp</span>
            </a>

            <a
              href="#solucoes"
              className="inline-flex items-center justify-center gap-2 bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high px-6 py-3 rounded-sm font-label text-[15px] font-semibold transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <span>Explorar Soluções</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
            <ResilientImage
              src={heroNotebookImg}
              alt="Notebook moderno em ambiente de tecnologia MSS Info"
              variant="infrastructure"
              priority
              width={960}
              height={720}
              className="w-full h-56 sm:h-72 lg:h-80 object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
