export type PersonaId = 'recruiter' | 'founder' | 'client';

export interface PersonaConfig {
  id: PersonaId;
  label: string;
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  focusMetric: string;
  focusValue: string;
}

export const PERSONAS: Record<PersonaId, PersonaConfig> = {
  recruiter: {
    id: 'recruiter',
    label: 'Recrutador / Tech Lead',
    badge: 'Modo Avaliação Técnica & Produto',
    headline: 'Design, Marketing e IA num único sistema orientado a resultados.',
    subheadline:
      'Esta Prova de Conceito demonstra como transformo interfaces estáticas em motores de conversão mensuráveis, com UX sem fricção e automação inteligente.',
    primaryCta: 'Testar Diagnóstico IA',
    secondaryCta: 'Ver Métricas ao Vivo',
    focusMetric: 'Eficiência de Entrega',
    focusValue: '3.4x mais rápido',
  },
  founder: {
    id: 'founder',
    label: 'Fundador / CEO',
    badge: 'Modo Crescimento & ROI',
    headline: 'Converta mais visitantes em clientes sem aumentar a equipa.',
    subheadline:
      'Personalização dinâmica de copy, qualificação automática de leads em 30 segundos e cálculo imediato de retorno financeiro.',
    primaryCta: 'Calcular Meu ROI',
    secondaryCta: 'Simular Funil IA',
    focusMetric: 'Retorno Projetado',
    focusValue: '+42% Conversão',
  },
  client: {
    id: 'client',
    label: 'Cliente / Parceiro',
    badge: 'Modo Experiência & Solução',
    headline: 'Um website que entende o que precisa antes mesmo de preencher um formulário.',
    subheadline:
      'Experimente um fluxo guiado por IA que diagnostica o seu desafio, sugere a melhor estratégia e gera propostas na hora.',
    primaryCta: 'Iniciar Diagnóstico',
    secondaryCta: 'Explorar Calculadora',
    focusMetric: 'Tempo de Resposta',
    focusValue: '< 2 segundos',
  },
};

export interface DiagnosticInput {
  goal: string;
  bottleneck: string;
  channel: string;
}

export interface DiagnosticResult {
  summary: string;
  actions: string[];
  abVariants: {
    label: string;
    headline: string;
    predictedLift: string;
  }[];
  estimatedSpeedup: string;
}

export function generateDiagnostic(input: DiagnosticInput): DiagnosticResult {
  const goalMap: Record<string, string> = {
    leads: 'Aumentar geração de leads qualificados',
    conversion: 'Melhorar taxa de conversão da landing page',
    automation: 'Automatizar triagem e follow-up com IA',
  };

  const bottleneckMap: Record<string, string> = {
    copy: 'Mensagem genérica que não conecta com o visitante',
    speed: 'Processos manuais lentos no atendimento inicial',
    ux: 'Fricção elevada nos formulários e navegação',
  };

  const channelMap: Record<string, string> = {
    organic: 'Tráfego Orgânico / SEO',
    paid: 'Anúncios Pagos (Meta / Google)',
    outbound: 'Prospeção Direta / LinkedIn',
  };

  return {
    summary: `Plano otimizado para "${goalMap[input.goal] ?? input.goal}" focado em resolver "${bottleneckMap[input.bottleneck] ?? input.bottleneck}" no canal ${channelMap[input.channel] ?? input.channel}.`,
    actions: [
      'Implementar Hero adaptativo por intenção de visita para reduzir bounce rate.',
      'Substituir formulário longo por qualificação interativa em 3 passos.',
      'Ativar resposta automática contextualizada com resumo imediato de ROI.',
    ],
    abVariants: [
      {
        label: 'Variante A (Foco em Velocidade)',
        headline: 'Diagnóstico e plano de ação em 30 segundos — sem reuniões desnecessárias.',
        predictedLift: '+28% CTR',
      },
      {
        label: 'Variante B (Foco em Resultado)',
        headline: 'Recupere até 12h/semana e aumente a conversão do seu funil já este mês.',
        predictedLift: '+36% Conversão',
      },
    ],
    estimatedSpeedup: '68% menos trabalho manual',
  };
}
