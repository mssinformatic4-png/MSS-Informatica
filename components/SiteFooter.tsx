import { Mail, MessageSquare } from 'lucide-react';
import {
  BUSINESS_HOURS,
  CONTACT_EMAIL,
  MSS_IMAGES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '@/lib/mss-data';
import ResilientImage from './ResilientImage';

export default function SiteFooter() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="bg-badge-light rounded-sm px-3 py-1.5 flex items-center justify-center shrink-0">
            <ResilientImage
              src={MSS_IMAGES.logo}
              alt="MSS Info"
              variant="logo"
              width={240}
              height={160}
              className="h-12 md:h-14 w-auto object-contain"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-title text-base font-semibold text-on-surface">
              MSS Info — Tecnologia, Suporte e Soluções
            </span>
            <span className="font-body text-sm sm:text-[15px] text-on-surface-variant">
              Atendimento especializado em suporte técnico e soluções de TI.
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 font-body text-sm text-secondary hover:text-on-surface transition-colors duration-150"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-sm text-whatsapp hover:underline tabular-nums transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <span className="font-mono text-sm font-medium text-secondary tabular-nums whitespace-nowrap">
            {BUSINESS_HOURS}
          </span>
          <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5">
            <a
              href="#atendimento"
              className="font-label text-[15px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
            >
              Atendimento
            </a>
            <a
              href="#solucoes"
              className="font-label text-[15px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
            >
              Soluções
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-[15px] font-semibold text-secondary hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
            >
              WhatsApp Suporte
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
