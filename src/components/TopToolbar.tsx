import { CheckSquare, FileDown, RotateCw } from 'lucide-react';
import type { OrientationMode } from '../data/flowchartData';

interface TopToolbarProps {
  orientation: OrientationMode;
  onToggleOrientation: () => void;
  isChecklistOpen: boolean;
  onToggleChecklist: () => void;
  onPrint: () => void;
  drgpCheckedCount: number;
  drgpTotalCount: number;
}

export function TopToolbar({
  orientation,
  onToggleOrientation,
  isChecklistOpen,
  onToggleChecklist,
  onPrint,
  drgpCheckedCount,
  drgpTotalCount,
}: TopToolbarProps) {
  return (
    <header className="print:hidden sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-grid grid-cols-3 gap-[2px] rounded-sm p-1 bg-[#198754]/10 shrink-0"
          >
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E11D48]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-transparent" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#198754]" />
          </span>
          <h1 className="truncate text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
            Fluxograma Executivo · Redistribuição de Servidores (Ifes)
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleOrientation}
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#198754] whitespace-nowrap shrink-0 cursor-pointer"
            title={`Modo atual: ${orientation === 'landscape' ? 'A4 Paisagem' : 'A4 Retrato'}`}
          >
            <RotateCw className="h-3.5 w-3.5 text-[#198754]" aria-hidden="true" />
            <span>
              Alternar Orientação ({orientation === 'landscape' ? 'A4 Paisagem' : 'A4 Retrato'})
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleChecklist}
            aria-expanded={isChecklistOpen}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#198754] whitespace-nowrap shrink-0 cursor-pointer ${
              isChecklistOpen
                ? 'border-[#198754] bg-[#198754]/10 text-[#14532D]'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <CheckSquare className="h-3.5 w-3.5 text-[#198754]" aria-hidden="true" />
            <span>
              Mostrar/Ocultar Checklist Interativo
              <span className="ml-1.5 font-mono text-[11px] tabular-nums text-slate-500">
                {drgpCheckedCount}/{drgpTotalCount}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 rounded-md bg-[#198754] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#146c43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#198754] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Imprimir / Salvar PDF A4</span>
          </button>
        </div>
      </div>
    </header>
  );
}
