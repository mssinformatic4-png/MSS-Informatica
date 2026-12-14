'use client';

import { CheckCircle2, Home, MessageSquare } from 'lucide-react';
import { RESIDENTIAL_PROFILE, buildWhatsAppUrl } from '@/lib/mss-data';

export default function AudienceSection() {
  return (
    <section
      id="atendimento"
      className="bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] tracking-[-0.015em] font-bold text-on-surface text-balance">
            Atendimento sob medida para cada necessidade
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            Veja como nossa equipe resolve problemas de tecnologia com agilidade e clareza.
          </p>
        </div>

        <article className="bg-surface-container border border-outline-variant rounded-lg p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4 items-start">
            <header className="flex items-center gap-3 md:gap-4">
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-sm bg-royal-blue text-on-royal-blue flex items-center justify-center shrink-0">
                <Home className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-headline text-[20px] leading-[26px] md:text-[24px] md:leading-[30px] tracking-[-0.01em] font-semibold text-on-surface">
                  {RESIDENTIAL_PROFILE.title}
                </h3>
                <span className="font-label text-xs font-semibold text-secondary tracking-wide">
                  {RESIDENTIAL_PROFILE.subtitle}
                </span>
              </div>
            </header>

            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-prose">
              {RESIDENTIAL_PROFILE.description}
            </p>

            <a
              href={buildWhatsAppUrl(RESIDENTIAL_PROFILE.whatsappSubject)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-royal-bright px-6 py-2.5 rounded-sm font-label text-[15px] font-semibold transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{RESIDENTIAL_PROFILE.ctaLabel}</span>
            </a>
          </div>

          <div className="lg:col-span-5 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-outline-variant">
            <ul className="flex flex-col gap-3 text-on-surface">
              {RESIDENTIAL_PROFILE.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[15px] leading-[24px]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
