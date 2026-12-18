const PILLARS = [
  {
    num: '01',
    title: 'Design & UX Modular',
    description:
      'Componentes isolados em React + TypeScript com Tailwind CSS v4, focados em hierarquia visual clara e zero fricção.',
  },
  {
    num: '02',
    title: 'Marketing Orientado a Dados',
    description:
      'Personalização dinâmica por perfil de visitante e testes A/B simulados para demonstrar impacto direto na conversão.',
  },
  {
    num: '03',
    title: 'Eficiência & Performance',
    description:
      'Bundle leve (~77 kB gzip) com resposta instantânea no cliente, sem latência de servidor ou dependências pesadas.',
  },
  {
    num: '04',
    title: 'Arquitetura Segura para Static Host',
    description:
      'Motor de diagnóstico determinístico no frontend — zero exposição de chaves de API e deploy contínuo via GitHub Actions.',
  },
];

export function ArchitectureSection() {
  return (
    <section id="arquitetura" className="bg-[#efece6] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
            04 / Bastidores
          </span>
          <h2 className="font-editorial mt-1 text-3xl text-stone-900">
            Arquitetura &amp; Decisões Técnicas
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <div
              key={item.title}
              className="rounded-md border border-stone-300 bg-[#fffdf9] p-5 transition hover:border-stone-900"
            >
              <span className="font-mono text-xs font-semibold text-[#c2410c]">{item.num}</span>
              <h3 className="mt-3 text-sm font-semibold text-stone-900">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
