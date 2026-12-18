import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { DynamicHero } from './components/DynamicHero';
import { RoiCalculator, type RoiState } from './components/RoiCalculator';
import { AiDiagnostic } from './components/AiDiagnostic';
import { LiveImpactPanel } from './components/LiveImpactPanel';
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
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>AI Growth Studio</span>
            <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
              PoC
            </span>
          </div>
          <nav className="flex items-center gap-5 text-xs font-medium text-zinc-400">
            <a href="#roi" className="transition hover:text-white">
              Calculadora ROI
            </a>
            <a href="#diagnostico" className="transition hover:text-white">
              Diagnóstico IA
            </a>
            <a href="#impacto" className="transition hover:text-white">
              Live Impact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <DynamicHero persona={persona} onSelectPersona={setPersona} />
        <RoiCalculator roi={roi} onChange={setRoi} />
        <AiDiagnostic onDiagnosticComplete={() => setDiagnosticsRun((n) => n + 1)} />
        <LiveImpactPanel persona={persona} roi={roi} diagnosticsRun={diagnosticsRun} />
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        AI Growth &amp; Conversion Studio — Prova de Conceito desenvolvida para portfólio.
      </footer>
    </div>
  );
}

export default App;
