import React from 'react';
import {
  AnimalGroupState,
  CropId,
  FarmTile,
  PlacementMode,
  WorkshopState,
  ZoneId,
} from '../types/farm';
import { CROPS, DECORATIONS, ZONES } from '../data/farmData';
import { DecorIcon, ItemIcon } from './FarmIcons';
import { Droplets, Move, Sparkles, Trash2, ArrowUpCircle, X } from 'lucide-react';

interface ContextualBarProps {
  selectedTile: FarmTile | null;
  selectedLockedZone: ZoneId | null;
  placementMode: PlacementMode | null;
  coins: number;
  wood: number;
  level: number;
  now: number;
  coop: AnimalGroupState;
  barn: AnimalGroupState;
  kitchen: WorkshopState;
  dairy: WorkshopState;
  onPlantCrop: (x: number, y: number, cropId: CropId) => void;
  onWaterPlot: (x: number, y: number) => void;
  onHarvestPlot: (x: number, y: number) => void;
  onFeedAnimals: (type: 'coop' | 'barn') => void;
  onCollectAnimals: (type: 'coop' | 'barn') => void;
  onUpgradeBuilding: (type: 'coop' | 'barn' | 'kitchen' | 'dairy') => void;
  onOpenWorkshop: (type: 'kitchen' | 'dairy') => void;
  onOpenMarket: () => void;
  onMoveDecor: (x: number, y: number) => void;
  onStoreDecor: (x: number, y: number) => void;
  onCancelPlacement: () => void;
  onUnlockZone: (zoneId: ZoneId) => void;
  onCloseSelection: () => void;
}

function formatSeconds(ms: number): string {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  if (sec < 60) return `${sec} с`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}м ${s}с`;
}

export const ContextualBar: React.FC<ContextualBarProps> = ({
  selectedTile,
  selectedLockedZone,
  placementMode,
  coins,
  wood,
  level,
  now,
  coop,
  barn,
  kitchen,
  dairy,
  onPlantCrop,
  onWaterPlot,
  onHarvestPlot,
  onFeedAnimals,
  onCollectAnimals,
  onUpgradeBuilding,
  onOpenWorkshop,
  onOpenMarket,
  onMoveDecor,
  onStoreDecor,
  onCancelPlacement,
  onUnlockZone,
  onCloseSelection,
}) => {
  if (placementMode) {
    const decor = DECORATIONS[placementMode.decorId];
    return (
      <div className="w-full max-w-[820px] bg-amber-50 border border-amber-300 rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <DecorIcon id={placementMode.decorId} className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <div className="text-sm font-bold text-amber-950 truncate">
              {placementMode.mode === 'move_decor' ? 'Перемещение: ' : 'Размещение: '}
              {decor.name}
            </div>
            <div className="text-xs text-amber-800">
              Коснитесь зелёной клетки на ферме или отмените действие
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancelPlacement}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-amber-300 text-amber-950 text-sm font-bold hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Отменить
        </button>
      </div>
    );
  }

  if (selectedLockedZone) {
    const zone = ZONES[selectedLockedZone];
    const canAfford = coins >= zone.coinCost && wood >= zone.woodCost && level >= zone.unlockLevel;
    return (
      <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-stone-900">{zone.name}</h3>
            {level < zone.unlockLevel && (
              <span className="text-xs font-semibold text-amber-800">
                Откроется на {zone.unlockLevel} уровне
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-stone-600">{zone.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={!canAfford}
            onClick={() => onUnlockZone(selectedLockedZone)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
              canAfford
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-stone-200 text-stone-500 cursor-not-allowed'
            }`}
          >
            Открыть: {zone.coinCost}💰 · {zone.woodCost}🪵
          </button>
          <button
            type="button"
            onClick={onCloseSelection}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть подсказку"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  if (!selectedTile) {
    return (
      <div className="hidden sm:flex w-full max-w-[820px] bg-[#fffaf0]/85 border border-[#e7dac2] rounded-2xl px-4 py-2.5 text-sm text-stone-600 items-center justify-between gap-2">
        <span>Нажмите на любую грядку, постройку или украшение на карте (или используйте WASD / стрелки), чтобы взаимодействовать.</span>
      </div>
    );
  }

  // Soil Tile Actions
  if (selectedTile.kind === 'soil') {
    if (!selectedTile.plot) {
      const cropList = Object.values(CROPS);
      return (
        <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl p-3 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-stone-900">
              Свободная грядка — выберите семена для посадки
            </span>
            <button
              type="button"
              onClick={onCloseSelection}
              className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-200/60 cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 cozy-scroll">
            {cropList.map((crop) => {
              const locked = level < crop.unlockLevel;
              const affordable = coins >= crop.seedPrice;
              return (
                <button
                  key={crop.id}
                  type="button"
                  disabled={locked || !affordable}
                  onClick={() => onPlantCrop(selectedTile.x, selectedTile.y, crop.id)}
                  className={`min-h-[48px] px-3 py-1.5 rounded-xl border flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    locked
                      ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed'
                      : affordable
                      ? 'bg-white border-amber-200 hover:border-emerald-500 hover:bg-emerald-50/60 text-stone-900'
                      : 'bg-stone-50 border-stone-200 text-stone-400 cursor-not-allowed'
                  }`}
                >
                  <ItemIcon id={crop.id} className="w-6 h-6 shrink-0" />
                  <div className="text-left">
                    <div className="text-xs font-bold leading-tight">{crop.name}</div>
                    <div className="text-[11px] text-stone-500 tabular-nums leading-tight">
                      {locked
                        ? `Ур. ${crop.unlockLevel}`
                        : `${crop.seedPrice}💰 · ${crop.growSeconds}с`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    const plot = selectedTile.plot;
    const cropDef = CROPS[plot.cropId];
    const remaining = plot.plantedAt + plot.durationMs - now;
    const isReady = remaining <= 0;

    return (
      <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ItemIcon id={plot.cropId} className="w-9 h-9 shrink-0" />
          <div>
            <div className="text-sm font-bold text-stone-900">{cropDef.name}</div>
            <div className="text-xs text-stone-600 tabular-nums">
              {isReady
                ? 'Урожай созрел и готов к сбору!'
                : `Осталось: ${formatSeconds(remaining)}${plot.watered ? ' · Полито' : ''}`}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isReady ? (
            <button
              type="button"
              onClick={() => onHarvestPlot(selectedTile.x, selectedTile.y)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Собрать урожай</span>
            </button>
          ) : !plot.watered ? (
            <button
              type="button"
              onClick={() => onWaterPlot(selectedTile.x, selectedTile.y)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Droplets className="w-4 h-4" />
              <span>Полить (-40% времени)</span>
            </button>
          ) : (
            <span className="text-xs font-semibold text-emerald-700 px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-200">
              Грядка полита, растёт быстрее
            </span>
          )}
          <button
            type="button"
            onClick={onCloseSelection}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // Building Actions
  if (selectedTile.kind === 'building' && selectedTile.building) {
    const b = selectedTile.building;

    if (b === 'coop' || b === 'barn') {
      const group = b === 'coop' ? coop : barn;
      const isCoop = b === 'coop';
      const title = isCoop ? 'Курятник' : 'Коровник';
      const animalCount = isCoop ? group.level + 1 : group.level;
      const productName = isCoop ? `${animalCount} шт. яиц` : `${animalCount} шт. молока`;
      const upgradeCostCoins = isCoop ? (group.level === 1 ? 85 : 175) : (group.level === 1 ? 110 : 210);
      const upgradeCostWood = group.level === 1 ? 2 : 4;
      const canUpgrade = group.level < 3 && coins >= upgradeCostCoins && wood >= upgradeCostWood;
      const remaining = group.startedAt + group.durationMs - now;

      return (
        <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ItemIcon id={isCoop ? 'egg' : 'milk'} className="w-9 h-9 shrink-0" />
            <div>
              <div className="text-sm font-bold text-stone-900">
                {title} · Ур. {group.level} ({animalCount} {isCoop ? 'кур.' : 'кор.'})
              </div>
              <div className="text-xs text-stone-600 tabular-nums">
                {group.status === 'hungry' && 'Питомцы ждут угощение, чтобы дать продукцию.'}
                {group.status === 'producing' && `Готово через ${formatSeconds(remaining)}`}
                {group.status === 'ready' && `Готово к сбору: ${productName}!`}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {group.status === 'hungry' && (
              <button
                type="button"
                onClick={() => onFeedAnimals(b)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {isCoop ? 'Посыпать зерна' : 'Дать свежего сена'}
              </button>
            )}
            {group.status === 'ready' && (
              <button
                type="button"
                onClick={() => onCollectAnimals(b)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Собрать ({productName})
              </button>
            )}
            {group.level < 3 && (
              <button
                type="button"
                disabled={!canUpgrade}
                onClick={() => onUpgradeBuilding(b)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors tabular-nums cursor-pointer ${
                  canUpgrade
                    ? 'bg-amber-100 border border-amber-300 text-amber-950 hover:bg-amber-200'
                    : 'bg-stone-100 border border-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                <ArrowUpCircle className="w-4 h-4" />
                <span>Улучшить: {upgradeCostCoins}💰 · {upgradeCostWood}🪵</span>
              </button>
            )}
            <button
              type="button"
              onClick={onCloseSelection}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    if (b === 'kitchen' || b === 'dairy') {
      const ws = b === 'kitchen' ? kitchen : dairy;
      const isKitchen = b === 'kitchen';
      const upgradeCoins = isKitchen ? (ws.level === 1 ? 115 : 220) : (ws.level === 1 ? 125 : 240);
      const upgradeWood = ws.level === 1 ? 2 : 4;
      const canUpgrade = ws.level < 3 && coins >= upgradeCoins && wood >= upgradeWood;

      return (
        <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ItemIcon id={isKitchen ? 'bread' : 'cheese'} className="w-9 h-9 shrink-0" />
            <div>
              <div className="text-sm font-bold text-stone-900">
                {isKitchen ? 'Уютная кухня' : 'Молочная лавка'} · Ур. {ws.level}
              </div>
              <div className="text-xs text-stone-600 tabular-nums">
                Мест для готовки: {ws.slots.length}/{ws.level}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenWorkshop(b)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Открыть рецепты
            </button>
            {ws.level < 3 && (
              <button
                type="button"
                disabled={!canUpgrade}
                onClick={() => onUpgradeBuilding(b)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors tabular-nums cursor-pointer ${
                  canUpgrade
                    ? 'bg-amber-100 border border-amber-300 text-amber-950 hover:bg-amber-200'
                    : 'bg-stone-100 border border-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                <ArrowUpCircle className="w-4 h-4" />
                <span>+1 место: {upgradeCoins}💰 · {upgradeWood}🪵</span>
              </button>
            )}
            <button
              type="button"
              onClick={onCloseSelection}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    if (b === 'market') {
      return (
        <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold text-stone-900">Фермерский рынок и заказы</div>
            <div className="text-xs text-stone-600">
              Продавайте свежие продукты сразу за монеты или выполняйте заказы соседей.
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenMarket}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Открыть рынок
            </button>
            <button
              type="button"
              onClick={onCloseSelection}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }
  }

  // Decor Tile Actions
  if (selectedTile.kind === 'decor' && selectedTile.decorId) {
    const decor = DECORATIONS[selectedTile.decorId];
    return (
      <div className="w-full max-w-[820px] bg-[#fffaf0] border border-[#e5d5b7] rounded-2xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <DecorIcon id={selectedTile.decorId} className="w-9 h-9 shrink-0" />
          <div>
            <div className="text-sm font-bold text-stone-900">{decor.name}</div>
            <div className="text-xs text-stone-600">{decor.description}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onMoveDecor(selectedTile.x, selectedTile.y)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Move className="w-4 h-4" />
            <span>Переместить</span>
          </button>
          <button
            type="button"
            onClick={() => onStoreDecor(selectedTile.x, selectedTile.y)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-700 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Убрать на склад</span>
          </button>
          <button
            type="button"
            onClick={onCloseSelection}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return null;
};
