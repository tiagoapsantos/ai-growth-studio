const MATRIX_ROWS = [
  {
    type: 'Estrutura & Rascunhos',
    aiAllowed: 'Sim — criar variações A/B, resumos e estruturas de página.',
    requirement: 'Rever tom de voz e clareza antes de publicar.',
    status: 'Autonomia Assistida',
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  {
    type: 'Métricas, ROI & Resultados',
    aiAllowed: 'Apenas com fórmula visível ou fonte real verificada.',
    requirement: 'Assinalar sempre quando os valores são simulação/demo.',
    status: 'Exige Fonte / Rótulo',
    badgeClass: 'bg-amber-100 text-amber-800',
  },
  {
    type: 'Dados de Clientes & RGPD',
    aiAllowed: 'Nunca enviar dados pessoais ou clínicos sem consentimento.',
    requirement: 'Anonimizar inputs e manter aprovação humana no envio.',
    status: 'Bloqueio Estrito',
    badgeClass: 'bg-red-100 text-red-800',
  },
  {
    type: 'Comunicação Pública / Marca',
    aiAllowed: 'Rascunho inicial baseado em regras de posicionamento.',
    requirement: 'Validação humana final de factos e promessas comerciais.',
    status: 'Aprovação Obrigatória',
    badgeClass: 'bg-orange-100 text-[#c2410c]',
  },
];

export function TrustMatrix() {
  return (
    <section id="validacao" className="border-t border-stone-300 bg-[#f6f4ef] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              05 / Controlo &amp; Rigor
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Matriz de Validação (Trust Matrix)
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Regras claras sobre o que a IA pode gerar e o que exige revisão humana.
          </p>
        </div>

        <div className="overflow-x-auto rounded-md border border-stone-300 bg-[#fffdf9]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-300 bg-[#efece6] font-mono text-[11px] uppercase tracking-wider text-stone-600">
                <th className="px-5 py-3.5 font-medium">Tipo de Output</th>
                <th className="px-5 py-3.5 font-medium">O que a IA pode fazer</th>
                <th className="px-5 py-3.5 font-medium">Regra de Verificação</th>
                <th className="px-5 py-3.5 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {MATRIX_ROWS.map((row) => (
                <tr key={row.type} className="align-top transition hover:bg-[#f6f4ef]/60">
                  <td className="px-5 py-4 font-medium text-stone-900">{row.type}</td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-stone-600">
                    {row.aiAllowed}
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-stone-700">
                    {row.requirement}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-block whitespace-nowrap rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${row.badgeClass}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
