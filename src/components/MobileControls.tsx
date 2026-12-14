import React from 'react';
import {
  AnimalGroupState,
  FarmTile,
  WorkshopState,
} from '../types/farm';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Hand,
  Shirt,
} from 'lucide-react';

interface MobileControlsProps {
  currentTile: FarmTile | null;
  now: number;
  coop: AnimalGroupState;
  barn: AnimalGroupState;
  kitchen: WorkshopState;
  dairy: WorkshopState;
  onMove: (dx: number, dy: number) => void;
  onQuickInteract: () => void;
  onOpenSkins: () => void;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  currentTile,
  now,
  coop,
  barn,
  kitchen,
  dairy,
  onMove,
  onQuickInteract,
  onOpenSkins,
}) => {
  // Determine smart label for the right-thumb quick action button
  let actionLabel = 'Осмотреть';
  let actionHighlight = false;

  if (currentTile) {
    if (currentTile.kind === 'soil') {
      if (!currentTile.plot) {
        actionLabel = 'Посадить';
      } else if (now >= currentTile.plot.plantedAt + currentTile.plot.durationMs) {
        actionLabel = 'Собрать!';
        actionHighlight = true;
      } else if (!currentTile.plot.watered) {
        actionLabel = 'Полить';
        actionHighlight = true;
      } else {
        actionLabel = 'Растёт';
      }
    } else if (currentTile.kind === 'building' && currentTile.building) {
      const b = currentTile.building;
      if (b === 'coop') {
        if (coop.status === 'ready') {
          actionLabel = 'Яйца!';
          actionHighlight = true;
        } else if (coop.status === 'hungry') {
          actionLabel = 'Покормить';
          actionHighlight = true;
        } else {
          actionLabel = 'Курятник';
        }
      } else if (b === 'barn') {
        if (barn.status === 'ready') {
          actionLabel = 'Молоко!';
          actionHighlight = true;
        } else if (barn.status === 'hungry') {
          actionLabel = 'Дать сена';
          actionHighlight = true;
        } else {
          actionLabel = 'Коровник';
        }
      } else if (b === 'kitchen') {
        const ready = kitchen.slots.some((s) => now - s.startedAt >= s.durationMs);
        actionLabel = ready ? 'Забрать!' : 'Кухня';
        actionHighlight = ready;
      } else if (b === 'dairy') {
        const ready = dairy.slots.some((s) => now - s.startedAt >= s.durationMs);
        actionLabel = ready ? 'Забрать!' : 'Молочная';
        actionHighlight = ready;
      } else if (b === 'market') {
        actionLabel = 'Рынок';
        actionHighlight = true;
      }
    } else if (currentTile.kind === 'decor') {
      actionLabel = 'Декор';
    }
  }

  return (
    <div className="sm:hidden w-full max-w-[820px] flex items-center justify-between gap-3 px-1 pt-0.5 select-none">
      {/* Compact Cross D-Pad for Left Thumb */}
      <div
        className="grid grid-cols-3 gap-1 w-[138px] shrink-0"
        role="group"
        aria-label="Управление персонажем"
      >
        <div />
        <button
          type="button"
          onClick={() => onMove(0, -1)}
          className="h-11 rounded-xl bg-[#fffaf0] active:bg-amber-200 border border-[#dac6a3] flex items-center justify-center text-stone-800 shadow-sm touch-manipulation cursor-pointer"
          aria-label="Идти вверх"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => onMove(-1, 0)}
          className="h-11 rounded-xl bg-[#fffaf0] active:bg-amber-200 border border-[#dac6a3] flex items-center justify-center text-stone-800 shadow-sm touch-manipulation cursor-pointer"
          aria-label="Идти влево"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onMove(0, 1)}
          className="h-11 rounded-xl bg-[#fffaf0] active:bg-amber-200 border border-[#dac6a3] flex items-center justify-center text-stone-800 shadow-sm touch-manipulation cursor-pointer"
          aria-label="Идти вниз"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onMove(1, 0)}
          className="h-11 rounded-xl bg-[#fffaf0] active:bg-amber-200 border border-[#dac6a3] flex items-center justify-center text-stone-800 shadow-sm touch-manipulation cursor-pointer"
          aria-label="Идти вправо"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Right Thumb Quick Actions */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenSkins}
          className="min-h-[48px] px-3 rounded-2xl bg-[#fffaf0] active:bg-amber-100 border border-[#dac6a3] text-stone-800 text-xs font-bold flex flex-col items-center justify-center gap-0.5 shadow-sm touch-manipulation cursor-pointer"
          aria-label="Выбрать скин персонажа"
        >
          <Shirt className="w-4 h-4 text-amber-700" />
          <span>Скин</span>
        </button>

        <button
          type="button"
          onClick={onQuickInteract}
          className={`min-h-[54px] min-w-[110px] px-4 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-95 touch-manipulation cursor-pointer ${
            actionHighlight
              ? 'bg-emerald-700 text-white border border-emerald-800'
              : 'bg-amber-500 text-white border border-amber-600'
          }`}
        >
          <Hand className="w-4 h-4 shrink-0" />
          <span>{actionLabel}</span>
        </button>
      </div>
    </div>
  );
};
