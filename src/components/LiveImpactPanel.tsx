import { PERSONAS, type PersonaId } from '../data/studioData';
import type { RoiState } from './RoiCalculator';

interface LiveImpactPanelProps {
  persona: PersonaId;
  roi: RoiState;
  diagnosticsRun: number;
}

export function LiveImpactPanel({ persona, roi, diagnosticsRun }: LiveImpactPanelProps) {
  const baseConversion = persona === 'founder' ? 4.8 : persona === 'client' ? 4.2 : 3.9;
  const boostedConversion = (baseConversion + diagnosticsRun * 0.3).toFixed(1);
  const efficiencyScore = Math.min(
    99,
    78 + Math.round(roi.hoursSavedPerWeek * 0.6) + diagnosticsRun * 2
  );

  return (
    <section id="impacto" className="border-b border-stone-300 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              03 / Telemetria em Direto
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Painel Live Impact
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Métricas que reagem às suas interações nesta página.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
              Conversão Projetada
            </span>
            <p className="mt-3 font-editorial text-4xl text-stone-900">{boostedConversion}%</p>
            <p className="mt-2 text-xs text-stone-600">
              Perfil ativo: {PERSONAS[persona].label}
            </p>
          </div>

          <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
              Índice de Eficiência
            </span>
            <p className="mt-3 font-editorial text-4xl text-stone-900">{efficiencyScore}/100</p>
            <p className="mt-2 text-xs text-stone-600">
              Baseado em {roi.hoursSavedPerWeek}h/semana automatizadas
            </p>
          </div>

          <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
              Diagnósticos na Sessão
            </span>
            <p className="mt-3 font-editorial text-4xl text-stone-900">{diagnosticsRun}</p>
            <p className="mt-2 text-xs text-stone-600">
              {diagnosticsRun === 0
                ? 'Execute o assistente acima para atualizar'
                : 'Funil qualificado e pronto para conversão'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
