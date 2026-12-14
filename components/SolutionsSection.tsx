'use client';

import {
  ArrowRight,
  Headset,
  MemoryStick,
  Router,
} from 'lucide-react';
import { SOLUTIONS, SolutionItem, buildWhatsAppUrl } from '@/lib/mss-data';

const SOLUTION_ICONS: Record<SolutionItem['id'], typeof Headset> = {
  helpdesk: Headset,
  redes: Router,
  manutencao: MemoryStick,
};

export default function SolutionsSection() {
  return (
    <section id="solucoes" className="bg-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] tracking-[-0.015em] font-bold text-on-surface text-balance">
            Soluções de TI completas
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            Infraestrutura sólida e manutenção preventiva para manter tudo operando no máximo desempenho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {SOLUTIONS.map((solution) => {
            const Icon = SOLUTION_ICONS[solution.id];

            return (
              <article
                key={solution.id}
                className="bg-surface-container border border-outline-variant hover:border-outline rounded-lg p-5 md:p-6 flex flex-col justify-between gap-4 h-full transition-colors duration-150"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-sm bg-royal-blue text-on-royal-blue flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-[18px] md:text-[20px] leading-[26px] md:leading-[28px] font-semibold text-on-surface">
                        {solution.title}
                      </h3>
                      <p className="font-label text-xs font-semibold text-secondary tracking-wide">
                        {solution.subtitle}
                      </p>
                    </div>
                  </header>

                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                    {solution.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                  <a
                    href={buildWhatsAppUrl(solution.subjectValue)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-secondary hover:text-on-surface transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                  >
                    <span>Solicitar este serviço</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
