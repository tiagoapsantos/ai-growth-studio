import { ArrowRight, Sparkles, UserCheck } from 'lucide-react';
import { PERSONAS, type PersonaId } from '../data/studioData';

interface DynamicHeroProps {
  persona: PersonaId;
  onSelectPersona: (id: PersonaId) => void;
}

export function DynamicHero({ persona, onSelectPersona }: DynamicHeroProps) {
  const current = PERSONAS[persona];

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-900/70 via-zinc-950 to-zinc-950 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.14),transparent_45%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            {current.badge}
          </span>

          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 p-1">
            <span className="hidden items-center gap-1.5 px-2.5 text-xs text-zinc-400 sm:inline-flex">
              <UserCheck className="h-3.5 w-3.5" />
              Perfil:
            </span>
            {(Object.keys(PERSONAS) as PersonaId[]).map((id) => {
              const active = id === persona;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectPersona(id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {PERSONAS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-tight">
              {current.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {current.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#diagnostico"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                {current.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#impacto"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
              >
                {current.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                {current.focusMetric}
              </p>
              <p className="mt-2 text-3xl font-bold text-indigo-400">
                {current.focusValue}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                O conteúdo acima adapta-se instantaneamente ao perfil selecionado — demonstrando personalização de marketing sem recarregar a página.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
