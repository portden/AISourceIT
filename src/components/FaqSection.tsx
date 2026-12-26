import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-blue-volumetric-band below-fold-section relative scroll-mt-20 overflow-hidden border-t border-sky-100/70 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[15%] top-12 h-64 w-64 rounded-full bg-[#00AEEF]/12 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] bottom-10 h-64 w-64 rounded-full bg-[#F58220]/10 blur-[95px]"
      />

      <div className="relative z-10 mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold text-[#E06A05]">
            {t(UI_COPY.faqSection.eyebrow, lang)}
          </p>
          <h2
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t(UI_COPY.faqSection.title, lang)}
          </h2>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[22px] border backdrop-blur-xl transition-all duration-200 ${
                  isOpen
                    ? 'border-sky-200/90 bg-white/86 shadow-[inset_0_1px_0_#fff,0_14px_32px_-14px_rgba(0,119,194,0.14)]'
                    : 'border-white/90 bg-white/62 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_18px_-10px_rgba(15,45,80,0.08)] hover:bg-white/80'
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-trigger-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex min-h-[70px] w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer sm:px-6 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#00AEEF]"
                  >
                    <span className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span
                        className={`font-display shrink-0 text-sm font-extrabold tabular-nums transition-colors ${
                          isOpen ? 'text-[#E06A05]' : 'text-[#008BD0]'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
                        {t(item.question, lang)}
                      </span>
                    </span>

                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? 'border-orange-200/60 bg-[#F58220] text-white shadow-[0_4px_12px_-4px_rgba(245,130,32,0.5)]'
                          : 'border-sky-100 bg-white/80 text-[#0082C8]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100/90 bg-white/50 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:pl-14 sm:pr-7 sm:text-base">
                      {t(item.answer, lang)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
