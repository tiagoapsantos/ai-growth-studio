import { Calculator, Clock, TrendingUp } from 'lucide-react';

export interface RoiState {
  monthlyLeads: number;
  hoursSavedPerWeek: number;
  avgTicket: number;
}

interface RoiCalculatorProps {
  roi: RoiState;
  onChange: (next: RoiState) => void;
}

export function RoiCalculator({ roi, onChange }: RoiCalculatorProps) {
  const projectedExtraConversions = Math.round(roi.monthlyLeads * 0.14);
  const monthlyRevenueLift = projectedExtraConversions * roi.avgTicket;
  const annualHoursSaved = roi.hoursSavedPerWeek * 52;

  return (
    <section id="roi" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Calculadora Interativa de ROI</h2>
            <p className="text-sm text-zinc-400">
              Ajuste os parâmetros para simular o impacto financeiro e operacional.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 lg:col-span-7">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-zinc-300">Leads mensais atuais</span>
                <span className="font-semibold text-white">{roi.monthlyLeads} leads/mês</span>
              </div>
              <input
                type="range"
                min={20}
                max={500}
                step={10}
                value={roi.monthlyLeads}
                onChange={(e) => onChange({ ...roi, monthlyLeads: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-zinc-300">Horas poupadas por semana com IA</span>
                <span className="font-semibold text-white">{roi.hoursSavedPerWeek} h/semana</span>
              </div>
              <input
                type="range"
                min={2}
                max={30}
                step={1}
                value={roi.hoursSavedPerWeek}
                onChange={(e) => onChange({ ...roi, hoursSavedPerWeek: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-zinc-300">Ticket médio por cliente</span>
                <span className="font-semibold text-white">€{roi.avgTicket}</span>
              </div>
              <input
                type="range"
                min={100}
                max={5000}
                step={100}
                value={roi.avgTicket}
                onChange={(e) => onChange({ ...roi, avgTicket: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-emerald-400">
                <TrendingUp className="h-4 w-4" />
                Receita Adicional Estimada / Mês
              </div>
              <p className="mt-2 text-3xl font-bold text-white">
                €{monthlyRevenueLift.toLocaleString('pt-PT')}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                +{projectedExtraConversions} conversões/mês com funil otimizado (+14% uplift).
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-indigo-400">
                <Clock className="h-4 w-4" />
                Tempo Recuperado / Ano
              </div>
              <p className="mt-2 text-3xl font-bold text-white">
                {annualHoursSaved.toLocaleString('pt-PT')} horas
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Equivalente a {Math.round(annualHoursSaved / 8)} dias úteis libertados por ano.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
