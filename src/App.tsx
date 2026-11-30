import { useCallback, useEffect, useState } from 'react';
import { ChecklistDrawer } from './components/ChecklistDrawer';
import { FlowchartA4Sheet } from './components/FlowchartA4Sheet';
import { TopToolbar } from './components/TopToolbar';
import { ALL_DRGP_ITEM_IDS, type OrientationMode } from './data/flowchartData';

const STORAGE_KEY = 'ifes-redistribuicao-checks-v1';

// Exact A4 pixel equivalents at 96 DPI (1mm = 3.7795275591px)
const A4_PX = {
  landscape: { width: 1122.5, height: 793.7 },
  portrait: { width: 793.7, height: 1122.5 },
} as const;

export default function App() {
  const [orientation, setOrientation] = useState<OrientationMode>('landscape');
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [activeStageId, setActiveStageId] = useState<string | null>(null);
  const [scale, setScale] = useState(1);

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota or restricted context errors
    }
  }, [checkedIds]);

  // Compute responsive screen preview scale when viewport is narrower than the A4 sheet
  useEffect(() => {
    const updateScale = () => {
      const sheetWidth = A4_PX[orientation].width;
      const horizontalPadding = window.innerWidth < 640 ? 24 : 48;
      const availableWidth = window.innerWidth - horizontalPadding;
      const nextScale = availableWidth < sheetWidth ? Math.max(0.32, availableWidth / sheetWidth) : 1;
      setScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [orientation]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isChecklistOpen) {
        setIsChecklistOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isChecklistOpen]);

  const handleToggleOrientation = useCallback(() => {
    setOrientation((prev) => (prev === 'landscape' ? 'portrait' : 'landscape'));
  }, []);

  const handleToggleChecklist = useCallback(() => {
    setIsChecklistOpen((prev) => !prev);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleToggleCheck = useCallback((id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  const handleResetAll = useCallback(() => {
    setCheckedIds({});
  }, []);

  const drgpCheckedCount = ALL_DRGP_ITEM_IDS.filter((id) => checkedIds[id]).length;
  const sheetDimensions = A4_PX[orientation];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 print:min-h-0 print:bg-white">
      {/* Dynamic @page orientation rule synced with the active A4 orientation */}
      <style>{`@media print { @page { size: A4 ${orientation}; margin: 0; } }`}</style>

      <TopToolbar
        orientation={orientation}
        onToggleOrientation={handleToggleOrientation}
        isChecklistOpen={isChecklistOpen}
        onToggleChecklist={handleToggleChecklist}
        onPrint={handlePrint}
        drgpCheckedCount={drgpCheckedCount}
        drgpTotalCount={ALL_DRGP_ITEM_IDS.length}
      />

      <main className="flex flex-col items-center justify-start px-3 py-5 sm:px-6 sm:py-6 print:block print:p-0">
        <div
          className="a4-scale-wrapper origin-top-left sm:origin-top print:w-auto print:h-auto"
          style={
            scale < 1
              ? {
                  width: `${sheetDimensions.width * scale}px`,
                  height: `${sheetDimensions.height * scale}px`,
                }
              : undefined
          }
        >
          <div
            className="origin-top-left print:transform-none"
            style={scale < 1 ? { transform: `scale(${scale})` } : undefined}
          >
            <FlowchartA4Sheet
              orientation={orientation}
              checkedIds={checkedIds}
              onToggleCheck={handleToggleCheck}
              activeStageId={activeStageId}
              onSelectStage={setActiveStageId}
            />
          </div>
        </div>
      </main>

      <ChecklistDrawer
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
        checkedIds={checkedIds}
        onToggleCheck={handleToggleCheck}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
