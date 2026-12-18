import { ArrowUpRight } from 'lucide-react';
import { PERSONAS, type PersonaId } from '../data/studioData';

interface DynamicHeroProps {
  persona: PersonaId;
  onSelectPersona: (id: PersonaId) => void;
}

export function DynamicHero({ persona, onSelectPersona }: DynamicHeroProps) {
  const current = PERSONAS[persona];

  return (
    <section className="border-b border-stone-300 bg-[#f6f4ef] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-stone-300/80 pb-5">
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-widest text-stone-600">
            <span className="inline-block h-2 w-2 rounded-full bg-[#c2410c]" />
            <span>{current.badge}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-stone-500">Ver como:</span>
            {(Object.keys(PERSONAS) as PersonaId[]).map((id) => {
              const active = id === persona;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectPersona(id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                      : 'border-stone-300 bg-[#fffdf9] text-stone-700 hover:border-stone-500'
                  }`}
                >
                  {PERSONAS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-4xl font-normal tracking-tight text-stone-900 sm:text-6xl sm:leading-[1.08]">
              {current.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {current.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#diagnostico"
                className="inline-flex items-center gap-2 rounded-md bg-[#c2410c] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#9a3412]"
              >
                {current.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#impacto"
                className="inline-flex items-center gap-2 rounded-md border border-stone-400 bg-transparent px-5 py-3 text-sm font-medium text-stone-800 transition hover:border-stone-900 hover:bg-stone-200/50"
              >
                {current.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.08)]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
                {current.focusMetric}
              </p>
              <p className="mt-2 font-editorial text-4xl text-stone-900">
                {current.focusValue}
              </p>
              <p className="mt-3 border-t border-stone-200 pt-3 text-xs leading-relaxed text-stone-600">
                O texto e os CTAs acima ajustam-se ao perfil selecionado sem recarregar a página.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
