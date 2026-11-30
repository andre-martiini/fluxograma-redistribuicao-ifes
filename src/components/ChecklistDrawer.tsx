import { Check, RotateCcw, X } from 'lucide-react';
import {
  ALL_DRGP_ITEM_IDS,
  DRGP_CHECKLIST_GROUPS,
} from '../data/flowchartData';

interface ChecklistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  checkedIds: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  onResetAll: () => void;
}

export function ChecklistDrawer({
  isOpen,
  onClose,
  checkedIds,
  onToggleCheck,
  onResetAll,
}: ChecklistDrawerProps) {
  if (!isOpen) return null;

  const checkedCount = ALL_DRGP_ITEM_IDS.filter((id) => checkedIds[id]).length;
  const totalCount = ALL_DRGP_ITEM_IDS.length;
  const progressPercent = Math.round((checkedCount / totalCount) * 100);

  return (
    <div className="print:hidden fixed inset-0 z-40 flex justify-end">
      {/* Subtle backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-slate-900/20 backdrop-blur-[1px] transition-opacity"
      />

      {/* Retractable DRGP Checklist Panel */}
      <aside
        aria-label="Checklist Completo DRGP — 19 itens"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#198754]">
              Conferência Processual · DRGP / Ifes
            </div>
            <h2 className="mt-0.5 text-base font-bold tracking-tight text-slate-900">
              Checklist Completo DRGP ({totalCount} itens)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              As marcações são sincronizadas com os documentos do fluxograma A4.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar checklist"
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#198754] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="border-b border-slate-200 bg-[#F8FAFC] px-5 py-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-slate-700">
              Progresso da instrução
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#14532D]">
              {checkedCount}/{totalCount} ({progressPercent}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-[#198754] transition-[width] duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Scrollable 19-Item List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {DRGP_CHECKLIST_GROUPS.map((group) => (
            <section key={group.id}>
              <div className="flex items-baseline justify-between gap-2 border-b border-slate-200/80 pb-1.5 mb-2.5">
                <h3 className="text-xs font-bold tracking-tight text-slate-900">
                  {group.title}
                </h3>
                <span className="font-mono text-[11px] text-slate-500 shrink-0">
                  {group.subtitle}
                </span>
              </div>
              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const isChecked = Boolean(checkedIds[item.id]);
                  return (
                    <label
                      key={item.id}
                      className={`group flex items-start gap-2.5 rounded-md border px-3 py-2 transition-colors cursor-pointer select-none ${
                        isChecked
                          ? 'border-[#198754]/40 bg-[#F0FDF4]/70'
                          : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleCheck(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                          isChecked
                            ? 'border-[#198754] bg-[#198754] text-white'
                            : 'border-slate-300 bg-white group-hover:border-[#198754]'
                        }`}
                      >
                        {isChecked && <Check className="h-3 w-3 stroke-[2.75]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-xs leading-relaxed ${
                            isChecked
                              ? 'text-slate-600 line-through decoration-slate-400/70'
                              : 'text-slate-800'
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-[11px] font-semibold tabular-nums text-[#14532D]">
                            {item.number}.
                          </span>
                          {item.text}
                        </div>
                        {item.reference && (
                          <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                            {item.reference}
                          </div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3">
          <button
            type="button"
            onClick={onResetAll}
            disabled={checkedCount === 0}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpar marcações</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
          >
            Concluir
          </button>
        </div>
      </aside>
    </div>
  );
}
