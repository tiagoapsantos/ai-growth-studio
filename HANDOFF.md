# Handoff — AI Growth & Conversion Studio (PoC)

Actualizado a 18/12/2026.

## Identificação
- **URL público:** https://tiagoapsantos.github.io/ai-growth-studio/
- **Repositório:** `https://github.com/tiagoapsantos/ai-growth-studio` (`main`)
- **Pasta local:** `E:\Backup-Tiago\Projetos\ai-growth-studio`
- **Deploy:** `.github/workflows/deploy.yml` (GitHub Actions → GitHub Pages, `base: './'`)

## Stack e Estrutura
- React + TypeScript + Vite + Tailwind CSS v4 + `lucide-react`
- `src/data/studioData.ts`: perfis (`recruiter`, `founder`, `client`) e gerador determinístico de diagnóstico + variações A/B.
- `src/components/DynamicHero.tsx`: hero adaptativo por perfil.
- `src/components/RoiCalculator.tsx`: calculadora interativa de ROI.
- `src/components/AiDiagnostic.tsx`: qualificação em 3 passos com botão de copiar resultado.
- `src/components/LiveImpactPanel.tsx`: métricas em tempo real ligadas às interações da página.
- `src/components/ArchitectureSection.tsx`: secção técnica para recrutadores.

## Comandos
- `npm run dev` — servidor local (`http://localhost:5173`)
- `npm run build` — `tsc -b && vite build` (gera `dist/`)
