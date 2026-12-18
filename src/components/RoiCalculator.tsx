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
    <section id="roi" className="border-b border-stone-300 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              01 / Simulador Financeiro
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Calculadora de ROI
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Ajuste os valores para estimar o retorno operacional e comercial.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-md border border-stone-300 bg-[#fffdf9] p-6 lg:col-span-7">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-stone-700">Leads mensais atuais</span>
                <span className="font-mono font-semibold text-stone-900">
                  {roi.monthlyLeads} / mês
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={500}
                step={10}
                value={roi.monthlyLeads}
                onChange={(e) => onChange({ ...roi, monthlyLeads: Number(e.target.value) })}
                className="w-full accent-[#c2410c]"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-stone-700">Horas poupadas por semana</span>
                <span className="font-mono font-semibold text-stone-900">
                  {roi.hoursSavedPerWeek} h / sem
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={30}
                step={1}
                value={roi.hoursSavedPerWeek}
                onChange={(e) => onChange({ ...roi, hoursSavedPerWeek: Number(e.target.value) })}
                className="w-full accent-[#c2410c]"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-stone-700">Ticket médio por cliente</span>
                <span className="font-mono font-semibold text-stone-900">€{roi.avgTicket}</span>
              </div>
              <input
                type="range"
                min={100}
                max={5000}
                step={100}
                value={roi.avgTicket}
                onChange={(e) => onChange({ ...roi, avgTicket: Number(e.target.value) })}
                className="w-full accent-[#c2410c]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-md border border-stone-900 bg-stone-900 p-6 text-[#f6f4ef]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-stone-400">
                Receita Adicional Estimada / Mês
              </p>
              <p className="mt-2 font-editorial text-4xl text-white">
                €{monthlyRevenueLift.toLocaleString('pt-PT')}
              </p>
              <p className="mt-2 text-xs text-stone-300">
                +{projectedExtraConversions} conversões/mês com funil otimizado (+14% uplift).
              </p>
            </div>

            <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-stone-500">
                Tempo Recuperado / Ano
              </p>
              <p className="mt-2 font-editorial text-4xl text-stone-900">
                {annualHoursSaved.toLocaleString('pt-PT')} horas
              </p>
              <p className="mt-2 text-xs text-stone-600">
                Equivalente a {Math.round(annualHoursSaved / 8)} dias úteis libertados por ano.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
