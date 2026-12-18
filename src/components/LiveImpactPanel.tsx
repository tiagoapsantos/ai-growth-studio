import { Activity, BarChart3, Zap } from 'lucide-react';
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
  const efficiencyScore = Math.min(99, 78 + Math.round(roi.hoursSavedPerWeek * 0.6) + diagnosticsRun * 2);

  return (
    <section id="impacto" className="border-t border-zinc-800/80 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Painel "Live Impact"</h2>
            <p className="text-sm text-zinc-400">
              Métricas em tempo real que reagem às suas interações nesta página.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Taxa de Conversão Projetada</span>
              <Activity className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">{boostedConversion}%</p>
            <p className="mt-1 text-xs text-zinc-500">
              Perfil ativo: {PERSONAS[persona].label}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Índice de Eficiência IA</span>
              <Zap className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">{efficiencyScore}/100</p>
            <p className="mt-1 text-xs text-zinc-500">
              Baseado em {roi.hoursSavedPerWeek}h/semana automatizadas
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Diagnósticos Gerados na Sessão</span>
              <BarChart3 className="h-4 w-4 text-indigo-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">{diagnosticsRun}</p>
            <p className="mt-1 text-xs text-zinc-500">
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
