import { Check } from 'lucide-react';
import {
  FLOWCHART_CHECK_IDS,
  STAGE_1,
  STAGE_2,
  STAGE_3,
  STAGE_4,
  STAGE_5,
  type CheckableItem,
  type OrientationMode,
} from '../data/flowchartData';

interface FlowchartA4SheetProps {
  orientation: OrientationMode;
  checkedIds: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  activeStageId: string | null;
  onSelectStage: (stageId: string | null) => void;
}

interface CheckRowProps {
  item: CheckableItem;
  checked: boolean;
  onToggle: (id: string) => void;
  compact?: boolean;
}

function CheckRow({ item, checked, onToggle, compact = false }: CheckRowProps) {
  return (
    <label
      onClick={(e) => e.stopPropagation()}
      className={`group flex items-start gap-1.5 rounded px-1 py-0.5 transition-colors cursor-pointer select-none ${
        checked
          ? 'bg-[#198754]/[0.06] text-slate-700'
          : 'hover:bg-slate-100/80 text-slate-800'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(item.id)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-[1.5px] flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
          checked
            ? 'border-[#198754] bg-[#198754] text-white'
            : 'border-slate-300 bg-white group-hover:border-[#198754]/70'
        }`}
      >
        {checked && <Check className="h-2.5 w-2.5 stroke-[2.75]" />}
      </span>
      <span
        className={`${
          compact ? 'text-[9.5px] leading-[1.32]' : 'text-[10px] leading-[1.35]'
        } ${checked ? 'text-slate-600' : 'text-slate-800'}`}
      >
        {item.code && (
          <strong className="mr-1 font-mono text-[9.5px] font-semibold tabular-nums text-[#14532D]">
            {item.code}
          </strong>
        )}
        <span className={checked ? 'line-through decoration-slate-400/70' : ''}>
          {item.label}
        </span>
      </span>
    </label>
  );
}

function HorizontalArrow({ label }: { label?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center shrink-0 w-[24px] select-none"
      aria-hidden="true"
    >
      {label && (
        <span className="mb-0.5 font-mono text-[8px] font-bold tracking-wider text-[#198754]">
          {label}
        </span>
      )}
      <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
        <line x1="1" y1="8" x2="18" y2="8" stroke="#198754" strokeWidth="1.6" />
        <path
          d="M14.5 3.5L20.5 8L14.5 12.5"
          stroke="#198754"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function DownArrow({ label }: { label?: string }) {
  return (
    <div
      className="flex items-center justify-center gap-1.5 h-[22px] w-full shrink-0 select-none"
      aria-hidden="true"
    >
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
        <line x1="8" y1="1" x2="8" y2="15" stroke="#198754" strokeWidth="1.6" />
        <path
          d="M3.5 11.5L8 17.5L12.5 11.5"
          stroke="#198754"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label && (
        <span className="font-mono text-[8.5px] font-bold tracking-wider text-[#198754]">
          {label}
        </span>
      )}
    </div>
  );
}

function ElbowStep3To4({
  startPercent,
  endPercent,
}: {
  startPercent: number;
  endPercent: number;
}) {
  return (
    <div className="h-[22px] w-full shrink-0 select-none" aria-hidden="true">
      <svg
        className="h-full w-full"
        viewBox="0 0 100 22"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={`M ${startPercent} 0 V 10 H ${endPercent} V 18`}
          stroke="#198754"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative -mt-[8px] flex w-full">
        <div
          style={{ left: `${endPercent}%` }}
          className="absolute -translate-x-1/2"
        >
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path
              d="M2 1.5L6 6.5L10 1.5"
              stroke="#198754"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function FlowchartA4Sheet({
  orientation,
  checkedIds,
  onToggleCheck,
  activeStageId,
  onSelectStage,
}: FlowchartA4SheetProps) {
  const isLandscape = orientation === 'landscape';

  const checkedFlowCount = FLOWCHART_CHECK_IDS.filter((id) => checkedIds[id]).length;
  const totalFlowCount = FLOWCHART_CHECK_IDS.length;

  const getStageCardClass = (stageId: string, extra = '') => {
    const isActive = activeStageId === stageId;
    return `flex flex-col rounded-lg border transition-colors duration-150 ${
      isActive
        ? 'border-[#198754] bg-[#F0FDF4]/55 ring-1 ring-[#198754]/25'
        : 'border-slate-200/90 bg-white hover:border-[#198754]/60 hover:bg-[#F8FAFC]/70'
    } ${extra}`;
  };

  const renderStageHeader = (
    stepNumber: string,
    title: string,
    actor: string,
    compact = false,
  ) => (
    <div className="border-b border-slate-200/80 pb-1.5 mb-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[9px] font-bold tracking-[0.08em] uppercase text-[#198754]">
          {stepNumber}
        </span>
        <span className="text-[9px] font-medium text-slate-500 text-right leading-tight">
          {actor}
        </span>
      </div>
      <h2
        className={`mt-0.5 font-semibold tracking-tight text-slate-900 ${
          compact ? 'text-[11.5px] leading-tight' : 'text-[12px] leading-tight'
        }`}
      >
        {title}
      </h2>
    </div>
  );

  const renderLegalFooter = (legalText: string) => (
    <div className="mt-auto border-t border-slate-200/70 pt-1.5 text-[9px] leading-[1.3] text-slate-600">
      <span className="font-semibold text-slate-700">Fundamentação Legal: </span>
      <span className="italic">{legalText}</span>
    </div>
  );

  const renderStage1 = (portraitMode: boolean) => (
    <section
      onClick={() => onSelectStage(activeStageId === STAGE_1.id ? null : STAGE_1.id)}
      className={getStageCardClass(
        STAGE_1.id,
        portraitMode ? 'p-2.5 w-full' : 'p-2.5 h-full w-full',
      )}
    >
      {renderStageHeader(STAGE_1.stepNumber, STAGE_1.title, STAGE_1.actor, portraitMode)}

      <p className="text-[9.5px] leading-[1.35] text-slate-700 mb-1.5">
        <strong className="font-semibold text-slate-900">Ação: </strong>
        {STAGE_1.action}
      </p>

      <div className="mb-1.5">
        <div className="mb-1 text-[9px] font-semibold uppercase tracking-[0.05em] text-slate-500">
          {STAGE_1.documentsLabel}
        </div>
        <div
          className={
            portraitMode
              ? 'grid grid-cols-2 gap-x-3 gap-y-0.5'
              : 'flex flex-col gap-0.5'
          }
        >
          {STAGE_1.items.map((item) => (
            <CheckRow
              key={item.id}
              item={item}
              checked={Boolean(checkedIds[item.id])}
              onToggle={onToggleCheck}
              compact={portraitMode}
            />
          ))}
        </div>
      </div>

      {renderLegalFooter(STAGE_1.legalBasis)}
    </section>
  );

  const renderSimpleStage = (
    stage: typeof STAGE_2,
    compact = false,
    extraClass = '',
  ) => (
    <section
      onClick={() => onSelectStage(activeStageId === stage.id ? null : stage.id)}
      className={getStageCardClass(stage.id, `p-2.5 ${extraClass}`)}
    >
      {renderStageHeader(stage.stepNumber, stage.title, stage.actor, compact)}

      <p className="text-[9.5px] leading-[1.35] text-slate-700 mb-1.5">
        <strong className="font-semibold text-slate-900">Ação: </strong>
        {stage.action}
      </p>

      <div className="mb-1.5">
        <div className="mb-0.5 text-[9px] font-semibold uppercase tracking-[0.05em] text-slate-500">
          {stage.documentsLabel}
        </div>
        <div className="flex flex-col gap-0.5">
          {stage.items.map((item) => (
            <CheckRow
              key={item.id}
              item={item}
              checked={Boolean(checkedIds[item.id])}
              onToggle={onToggleCheck}
              compact={compact}
            />
          ))}
        </div>
      </div>

      {renderLegalFooter(stage.legalBasis)}
    </section>
  );

  const renderStage4Decision = (compact = false, extraClass = '') => {
    const simBranch = STAGE_4.branches[0];
    const naoBranch = STAGE_4.branches[1];

    return (
      <section
        onClick={() => onSelectStage(activeStageId === STAGE_4.id ? null : STAGE_4.id)}
        className={getStageCardClass(STAGE_4.id, `p-2.5 ${extraClass}`)}
      >
        {renderStageHeader(STAGE_4.stepNumber, STAGE_4.title, STAGE_4.actor, compact)}

        {/* Geometric Decision Diamond Prompt */}
        <div className="mb-2 flex items-center gap-2 rounded-md border border-slate-200/90 bg-slate-50/90 px-2.5 py-1.5">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <path
              d="M12 2L22 12L12 22L2 12L12 2Z"
              fill="#ECFDF5"
              stroke="#198754"
              strokeWidth="1.6"
            />
            <text
              x="12"
              y="15.5"
              textAnchor="middle"
              fill="#14532D"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              ?
            </text>
          </svg>
          <p className="text-[10px] font-semibold leading-[1.3] text-slate-900">
            {STAGE_4.question}
          </p>
        </div>

        {/* Two Explicit Decision Branches */}
        <div className="grid grid-cols-2 gap-2 mb-1.5">
          {/* Caminho SIM */}
          <label
            onClick={(e) => e.stopPropagation()}
            className={`group flex flex-col justify-between rounded-md border p-2 transition-colors cursor-pointer select-none ${
              checkedIds[simBranch.id]
                ? 'border-[#198754] bg-[#198754]/10'
                : 'border-[#198754]/35 bg-[#F0FDF4]/60 hover:border-[#198754]'
            }`}
          >
            <input
              type="checkbox"
              checked={Boolean(checkedIds[simBranch.id])}
              onChange={() => onToggleCheck(simBranch.id)}
              className="sr-only"
            />
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono text-[9px] font-bold tracking-wider text-[#14532D]">
                  CAMINHO SIM →
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                    checkedIds[simBranch.id]
                      ? 'border-[#198754] bg-[#198754] text-white'
                      : 'border-[#198754]/50 bg-white'
                  }`}
                >
                  {checkedIds[simBranch.id] && (
                    <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                  )}
                </span>
              </div>
              <div className="text-[10px] font-semibold text-slate-900 leading-tight mb-0.5">
                {simBranch.title}
              </div>
              <p className="text-[9px] leading-[1.32] text-slate-700">
                {simBranch.description}
              </p>
            </div>
            <div className="mt-1 pt-1 border-t border-[#198754]/15 font-mono text-[8.5px] font-medium text-[#14532D]">
              Segue para Etapa 5 (SIMEC)
            </div>
          </label>

          {/* Caminho NÃO */}
          <label
            onClick={(e) => e.stopPropagation()}
            className={`group flex flex-col justify-between rounded-md border p-2 transition-colors cursor-pointer select-none ${
              checkedIds[naoBranch.id]
                ? 'border-amber-600 bg-amber-50'
                : 'border-amber-600/30 bg-amber-50/45 hover:border-amber-600/70'
            }`}
          >
            <input
              type="checkbox"
              checked={Boolean(checkedIds[naoBranch.id])}
              onChange={() => onToggleCheck(naoBranch.id)}
              className="sr-only"
            />
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono text-[9px] font-bold tracking-wider text-amber-800">
                  CAMINHO NÃO ↺
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                    checkedIds[naoBranch.id]
                      ? 'border-amber-600 bg-amber-600 text-white'
                      : 'border-amber-600/45 bg-white'
                  }`}
                >
                  {checkedIds[naoBranch.id] && (
                    <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                  )}
                </span>
              </div>
              <div className="text-[10px] font-semibold text-slate-900 leading-tight mb-0.5">
                {naoBranch.title}
              </div>
              <p className="text-[9px] leading-[1.32] text-slate-700">
                {naoBranch.description}
              </p>
            </div>
            {naoBranch.note && (
              <div className="mt-1 pt-1 border-t border-amber-600/15 font-mono text-[8.5px] font-medium text-amber-800">
                {naoBranch.note}
              </div>
            )}
          </label>
        </div>

        {renderLegalFooter(STAGE_4.legalBasis)}
      </section>
    );
  };

  return (
    <article
      aria-label={`Fluxograma de Redistribuição Ifes em formato A4 ${
        isLandscape ? 'Paisagem' : 'Retrato'
      }`}
      className={`a4-sheet relative flex flex-col justify-between bg-white border border-slate-200 shadow-[0_6px_28px_rgba(15,23,42,0.08)] overflow-hidden ${
        isLandscape
          ? 'w-[297mm] h-[210mm] px-[8.5mm] py-[7mm]'
          : 'w-[210mm] h-[297mm] px-[8mm] py-[7mm]'
      }`}
    >
      {/* Institutional A4 Document Header */}
      <header className="flex items-end justify-between gap-4 border-b border-slate-200 pb-2 mb-2.5 shrink-0">
        <div className="flex items-center gap-3">
          {/* Iconic Ifes Modular Geometric Emblem */}
          <svg
            width="28"
            height="32"
            viewBox="0 0 28 32"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <circle cx="4.5" cy="4.5" r="3.5" fill="#D91E2A" />
            <rect x="10.5" y="1" width="7" height="7" rx="1.2" fill="#198754" />
            <rect x="19.5" y="1" width="7" height="7" rx="1.2" fill="#198754" />
            <rect x="1" y="10" width="7" height="7" rx="1.2" fill="#198754" />
            <rect x="10.5" y="10" width="7" height="7" rx="1.2" fill="#198754" />
            <rect x="1" y="19" width="7" height="7" rx="1.2" fill="#198754" />
            <rect x="10.5" y="19" width="7" height="7" rx="1.2" fill="#198754" />
            <rect x="19.5" y="19" width="7" height="7" rx="1.2" fill="#198754" />
          </svg>
          <div>
            <div className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.06em] uppercase text-[#198754]">
              <span>Instituto Federal do Espírito Santo</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500">Diretoria de Gestão de Pessoas (DRGP)</span>
            </div>
            <h1 className="text-[16px] font-bold tracking-tight text-slate-900 leading-tight mt-0.5">
              Fluxograma Executivo — Processo de Redistribuição de Servidores
            </h1>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-[9.5px] font-medium text-slate-600">
            Lei nº 8.112/1990 (Art. 37) · Portaria SEGRT/MGI nº 619/2023
          </div>
          <div className="mt-0.5 font-mono text-[9px] tabular-nums text-slate-500">
            Sipac / SIMEC · Conferência no fluxo:{' '}
            <span className="font-semibold text-[#14532D]">
              {checkedFlowCount}/{totalFlowCount}
            </span>
          </div>
        </div>
      </header>

      {/* Main Flowchart Body */}
      {isLandscape ? (
        <main className="flex flex-1 min-h-0 items-stretch">
          {/* Left Column: Etapa 1 */}
          <div className="w-[34.5%] shrink-0 flex flex-col">
            {renderStage1(false)}
          </div>

          {/* Horizontal Connector: Etapa 1 -> Etapa 2 (aligned with top row) */}
          <div className="flex flex-col shrink-0">
            <div className="h-[42%] flex items-center">
              <HorizontalArrow />
            </div>
          </div>

          {/* Right Zone: Top Row (2 -> 3) + Elbow + Bottom Row (4 -> 5) */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Top Row: Etapa 2 -> Etapa 3 */}
            <div className="flex items-stretch h-[42%] min-h-0">
              <div className="w-[48%] shrink-0 flex flex-col">
                {renderSimpleStage(STAGE_2, false, 'h-full')}
              </div>
              <div className="flex items-center">
                <HorizontalArrow />
              </div>
              <div className="flex-1 min-w-0 flex flex-col">
                {renderSimpleStage(STAGE_3, false, 'h-full')}
              </div>
            </div>

            {/* Orthogonal Connector: Etapa 3 (top-right ~75%) -> Etapa 4 (bottom-left ~31%) */}
            <ElbowStep3To4 startPercent={75} endPercent={31} />

            {/* Bottom Row: Etapa 4 -> Etapa 5 */}
            <div className="flex items-stretch flex-1 min-h-0">
              <div className="w-[62%] shrink-0 flex flex-col">
                {renderStage4Decision(false, 'h-full')}
              </div>
              <div className="flex items-center">
                <HorizontalArrow label="SIM" />
              </div>
              <div className="flex-1 min-w-0 flex flex-col">
                {renderSimpleStage(STAGE_5, false, 'h-full')}
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main className="flex flex-1 min-h-0 flex-col justify-between">
          {/* Row 1: Etapa 1 (2-col docs) */}
          {renderStage1(true)}

          <DownArrow />

          {/* Row 2: Etapa 2 -> Etapa 3 */}
          <div className="flex items-stretch">
            <div className="w-[48.5%] shrink-0 flex flex-col">
              {renderSimpleStage(STAGE_2, true, 'h-full')}
            </div>
            <div className="flex items-center">
              <HorizontalArrow />
            </div>
            <div className="flex-1 min-w-0 flex flex-col">
              {renderSimpleStage(STAGE_3, true, 'h-full')}
            </div>
          </div>

          {/* Orthogonal Connector: Etapa 3 (right ~75%) -> Etapa 4 (center ~50%) */}
          <ElbowStep3To4 startPercent={75} endPercent={50} />

          {/* Row 3: Etapa 4 (Decision) */}
          {renderStage4Decision(true)}

          <DownArrow label="SIM" />

          {/* Row 4: Etapa 5 */}
          {renderSimpleStage(STAGE_5, true)}
        </main>
      )}

      {/* Discreet Institutional Sheet Footer */}
      <footer className="mt-2 flex items-center justify-between border-t border-slate-200 pt-1.5 text-[8.5px] text-slate-500 shrink-0">
        <span>
          Base normativa consolidada: Art. 37 da Lei nº 8.112/1990 · Portaria SEGRT/MGI nº
          619/2023 · ON SEGEP/MP nº 7/2012 · Decreto nº 4.004/2001.
        </span>
        <span className="font-mono tabular-nums text-slate-500">
          Ifes · DRGP · Formato A4 {isLandscape ? 'Paisagem (297×210 mm)' : 'Retrato (210×297 mm)'}
        </span>
      </footer>
    </article>
  );
}
