import { useState } from 'react';
import { DynamicHero } from './components/DynamicHero';
import { RoiCalculator, type RoiState } from './components/RoiCalculator';
import { AiDiagnostic } from './components/AiDiagnostic';
import { LiveImpactPanel } from './components/LiveImpactPanel';
import { ArchitectureSection } from './components/ArchitectureSection';
import { TrustMatrix } from './components/TrustMatrix';
import type { PersonaId } from './data/studioData';

export function App() {
  const [persona, setPersona] = useState<PersonaId>('recruiter');
  const [roi, setRoi] = useState<RoiState>({
    monthlyLeads: 120,
    hoursSavedPerWeek: 10,
    avgTicket: 800,
  });
  const [diagnosticsRun, setDiagnosticsRun] = useState(0);

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      <header className="sticky top-0 z-30 border-b border-stone-300 bg-[#f6f4ef]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-stone-900">
            <span className="font-editorial text-base">Growth Lab</span>
            <span className="rounded border border-stone-300 bg-[#fffdf9] px-1.5 py-0.5 font-mono text-[10px] text-stone-600">
              PoC
            </span>
          </div>
          <nav className="flex items-center gap-5 text-xs font-medium text-stone-600">
            <a href="#roi" className="transition hover:text-stone-900">
              Calculadora ROI
            </a>
            <a href="#diagnostico" className="transition hover:text-stone-900">
              Diagnóstico
            </a>
            <a href="#impacto" className="transition hover:text-stone-900">
              Live Impact
            </a>
            <a href="#arquitetura" className="hidden transition hover:text-stone-900 sm:inline">
              Arquitetura
            </a>
            <a href="#validacao" className="hidden transition hover:text-stone-900 md:inline">
              Validação
            </a>
          </nav>
        </div>
      </header>

      <main>
        <DynamicHero persona={persona} onSelectPersona={setPersona} />
        <RoiCalculator roi={roi} onChange={setRoi} />
        <AiDiagnostic onDiagnosticComplete={() => setDiagnosticsRun((n) => n + 1)} />
        <LiveImpactPanel persona={persona} roi={roi} diagnosticsRun={diagnosticsRun} />
        <ArchitectureSection />
        <TrustMatrix />
      </main>

      <footer className="border-t border-stone-300 py-8 text-center text-xs text-stone-500">
        Growth Lab — Prova de Conceito desenvolvida para portfólio.
      </footer>
    </div>
  );
}

export default App;
