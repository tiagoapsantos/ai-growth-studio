import { useState } from 'react';
import { Bot, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { generateDiagnostic, type DiagnosticInput, type DiagnosticResult } from '../data/studioData';

interface AiDiagnosticProps {
  onDiagnosticComplete: (result: DiagnosticResult) => void;
}

const GOALS = [
  { id: 'leads', label: 'Gerar mais leads qualificados' },
  { id: 'conversion', label: 'Aumentar conversão da página' },
  { id: 'automation', label: 'Automatizar triagem com IA' },
];

const BOTTLENECKS = [
  { id: 'copy', label: 'Mensagem genérica / pouco clara' },
  { id: 'speed', label: 'Atendimento inicial lento' },
  { id: 'ux', label: 'Formulários longos e fricção' },
];

const CHANNELS = [
  { id: 'organic', label: 'SEO / Tráfego Orgânico' },
  { id: 'paid', label: 'Meta / Google Ads' },
  { id: 'outbound', label: 'LinkedIn / Prospeção' },
];

export function AiDiagnostic({ onDiagnosticComplete }: AiDiagnosticProps) {
  const [input, setInput] = useState<DiagnosticInput>({
    goal: 'leads',
    bottleneck: 'copy',
    channel: 'organic',
  });
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  function handleGenerate() {
    const generated = generateDiagnostic(input);
    setResult(generated);
    onDiagnosticComplete(generated);
  }

  return (
    <section id="diagnostico" className="border-t border-zinc-800/80 bg-zinc-900/20 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Assistente de Diagnóstico IA</h2>
            <p className="text-sm text-zinc-400">
              Responda em 3 cliques para gerar um plano de ação e variações A/B de copy.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 lg:col-span-5">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                1. Objetivo Principal
              </label>
              <div className="space-y-2">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setInput({ ...input, goal: g.id })}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      input.goal === g.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-white'
                        : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                2. Maior Gargalo Atual
              </label>
              <div className="space-y-2">
                {BOTTLENECKS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setInput({ ...input, bottleneck: b.id })}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      input.bottleneck === b.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-white'
                        : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                3. Canal Prioritário
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {CHANNELS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setInput({ ...input, channel: c.id })}
                    className={`rounded-xl border px-3 py-2 text-center text-xs font-medium transition ${
                      input.channel === c.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-white'
                        : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <Sparkles className="h-4 w-4" />
              Gerar Diagnóstico & Copy A/B
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 lg:col-span-7">
            {!result ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <Bot className="mb-3 h-10 w-10 text-zinc-600" />
                <p className="text-sm font-medium text-zinc-300">
                  Pronto para simular o diagnóstico
                </p>
                <p className="mt-1 max-w-sm text-xs text-zinc-500">
                  Selecione as 3 opções ao lado e clique em "Gerar Diagnóstico" para ver o plano de ação e testes A/B gerados na hora.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                      {result.estimatedSpeedup}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-200">{result.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                    title="Reiniciar"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Plano de Ação Recomendado
                  </h3>
                  <ul className="space-y-2.5">
                    {result.actions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Sugestões de Teste A/B (Headlines)
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {result.abVariants.map((v) => (
                      <div
                        key={v.label}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-zinc-400">{v.label}</span>
                          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-xs font-semibold text-indigo-300">
                            {v.predictedLift}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-white">"{v.headline}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
