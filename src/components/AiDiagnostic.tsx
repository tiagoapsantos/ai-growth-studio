import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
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
  { id: 'organic', label: 'SEO / Orgânico' },
  { id: 'paid', label: 'Meta / Google Ads' },
  { id: 'outbound', label: 'LinkedIn / Direto' },
];

export function AiDiagnostic({ onDiagnosticComplete }: AiDiagnosticProps) {
  const [input, setInput] = useState<DiagnosticInput>({
    goal: 'leads',
    bottleneck: 'copy',
    channel: 'organic',
  });
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [copied, setCopied] = useState(false);

  function handleGenerate() {
    const generated = generateDiagnostic(input);
    setResult(generated);
    setCopied(false);
    onDiagnosticComplete(generated);
  }

  function handleCopy() {
    if (!result) return;
    const text = [
      `Diagnóstico AI Growth Studio (${result.estimatedSpeedup})`,
      result.summary,
      '',
      'Plano de Ação:',
      ...result.actions.map((a, i) => `${i + 1}. ${a}`),
      '',
      'Testes A/B Sugeridos:',
      ...result.abVariants.map((v) => `- ${v.label} (${v.predictedLift}): "${v.headline}"`),
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="diagnostico" className="border-b border-stone-300 bg-[#efece6] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              02 / Qualificação &amp; Copy
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Assistente de Diagnóstico
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Responda em 3 cliques para gerar um plano de ação e variações A/B.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 rounded-md border border-stone-300 bg-[#fffdf9] p-6 lg:col-span-5">
            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-stone-500">
                1. Objetivo Principal
              </label>
              <div className="space-y-2">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setInput({ ...input, goal: g.id })}
                    className={`w-full rounded-md border px-3.5 py-2.5 text-left text-sm transition ${
                      input.goal === g.id
                        ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                        : 'border-stone-300 bg-[#f6f4ef]/60 text-stone-700 hover:border-stone-500'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-stone-500">
                2. Maior Gargalo Atual
              </label>
              <div className="space-y-2">
                {BOTTLENECKS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setInput({ ...input, bottleneck: b.id })}
                    className={`w-full rounded-md border px-3.5 py-2.5 text-left text-sm transition ${
                      input.bottleneck === b.id
                        ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                        : 'border-stone-300 bg-[#f6f4ef]/60 text-stone-700 hover:border-stone-500'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-stone-500">
                3. Canal Prioritário
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {CHANNELS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setInput({ ...input, channel: c.id })}
                    className={`rounded-md border px-3 py-2 text-center text-xs font-medium transition ${
                      input.channel === c.id
                        ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                        : 'border-stone-300 bg-[#f6f4ef]/60 text-stone-700 hover:border-stone-500'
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
              className="w-full rounded-md bg-[#c2410c] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#9a3412]"
            >
              Gerar Diagnóstico &amp; Copy A/B
            </button>
          </div>

          <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6 lg:col-span-7">
            {!result ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <p className="font-editorial text-xl text-stone-800">
                  Pronto para simular o diagnóstico
                </p>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-stone-500">
                  Selecione as 3 opções ao lado e clique em &ldquo;Gerar Diagnóstico&rdquo; para ver o plano de ação e testes A/B.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
                  <div>
                    <span className="inline-block rounded bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-medium text-[#c2410c]">
                      {result.estimatedSpeedup}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-stone-800">{result.summary}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-900 hover:text-stone-900"
                      title="Copiar diagnóstico"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span className="text-emerald-700">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="rounded-md border border-stone-300 p-1.5 text-stone-600 hover:border-stone-900 hover:text-stone-900"
                      title="Reiniciar"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-stone-500">
                    Plano de Ação Recomendado
                  </h3>
                  <ol className="space-y-2.5">
                    {result.actions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-stone-700">
                        <span className="font-mono text-xs font-semibold text-[#c2410c]">
                          0{idx + 1}.
                        </span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-stone-500">
                    Sugestões de Teste A/B (Headlines)
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {result.abVariants.map((v) => (
                      <div
                        key={v.label}
                        className="rounded-md border border-stone-300 bg-[#f6f4ef] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-stone-600">{v.label}</span>
                          <span className="font-mono text-xs font-semibold text-[#c2410c]">
                            {v.predictedLift}
                          </span>
                        </div>
                        <p className="mt-2 font-editorial text-base text-stone-900">
                          &ldquo;{v.headline}&rdquo;
                        </p>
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
