import React, { useState } from 'react';
import {
  AnimalGroupState,
  DecorId,
  Season,
  WorkshopState,
  ZoneId,
} from '../types/farm';
import { DECORATIONS, SEASON_LABELS, ZONES } from '../data/farmData';
import { DecorIcon } from './FarmIcons';
import { Check, Home, MapPin, Trees, X } from 'lucide-react';

interface BuildDecorModalProps {
  isOpen: boolean;
  coins: number;
  wood: number;
  level: number;
  season: Season;
  unlockedZones: ZoneId[];
  decorInventory: Record<DecorId, number>;
  coop: AnimalGroupState;
  barn: AnimalGroupState;
  kitchen: WorkshopState;
  dairy: WorkshopState;
  onClose: () => void;
  onUnlockZone: (zoneId: ZoneId) => void;
  onStartPlaceDecor: (decorId: DecorId, fromInventory: boolean) => void;
  onUpgradeBuilding: (type: 'coop' | 'barn' | 'kitchen' | 'dairy') => void;
}

export const BuildDecorModal: React.FC<BuildDecorModalProps> = ({
  isOpen,
  coins,
  wood,
  level,
  unlockedZones,
  decorInventory,
  coop,
  barn,
  kitchen,
  dairy,
  onClose,
  onUnlockZone,
  onStartPlaceDecor,
  onUpgradeBuilding,
}) => {
  const [tab, setTab] = useState<'decor' | 'expand' | 'buildings'>('decor');

  if (!isOpen) return null;

  const zoneList = (Object.keys(ZONES) as ZoneId[]).filter(
    (id) => id !== 'starter'
  );
  const decorList = Object.values(DECORATIONS);

  const buildings = [
    {
      type: 'coop' as const,
      name: 'Курятник',
      level: coop.level,
      desc: 'Больше кур и свежих яиц за один сбор.',
      costCoins: coop.level === 1 ? 85 : 175,
      costWood: coop.level === 1 ? 2 : 4,
    },
    {
      type: 'barn' as const,
      name: 'Коровник',
      level: barn.level,
      desc: 'Дополнительные коровы и больше парного молока.',
      costCoins: barn.level === 1 ? 110 : 210,
      costWood: barn.level === 1 ? 2 : 4,
    },
    {
      type: 'kitchen' as const,
      name: 'Кухня',
      level: kitchen.level,
      desc: 'Открывает дополнительный слот для выпечки и варенья.',
      costCoins: kitchen.level === 1 ? 115 : 220,
      costWood: kitchen.level === 1 ? 2 : 4,
    },
    {
      type: 'dairy' as const,
      name: 'Молочная лавка',
      level: dairy.level,
      desc: 'Открывает дополнительный слот для масла и сыра.',
      costCoins: dairy.level === 1 ? 125 : 240,
      costWood: dairy.level === 1 ? 2 : 4,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Участок и украшения"
    >
      <div className="w-full sm:max-w-2xl max-h-[88vh] bg-[#fffaf0] border border-[#dfd0b4] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#eadcc4]">
          <div>
            <h2 className="font-display text-xl font-bold text-stone-900">
              Участок, постройки и декор
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 tabular-nums">
              Ваши ресурсы: {coins}💰 · {wood}🪵
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть окно"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTab('decor')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              tab === 'decor'
                ? 'bg-emerald-700 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <Trees className="w-4 h-4" />
            <span>Украшения</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('expand')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              tab === 'expand'
                ? 'bg-amber-600 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Расширить участок</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('buildings')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              tab === 'buildings'
                ? 'bg-stone-800 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Постройки</span>
          </button>
        </div>

        <div className="p-5 overflow-y-auto cozy-scroll space-y-3 flex-1">
          {tab === 'decor' &&
            decorList.map((d) => {
              const stored = decorInventory[d.id] ?? 0;
              const locked = level < d.unlockLevel;
              const canBuy =
                !locked && coins >= d.price && wood >= d.woodCost;

              return (
                <div
                  key={d.id}
                  className="bg-white border border-[#e7dac2] rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                    <div className="w-12 h-12 rounded-xl bg-[#faf3e5] flex items-center justify-center shrink-0">
                      <DecorIcon id={d.id} className="w-9 h-9" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-stone-900">
                          {d.name}
                        </span>
                        {d.seasonTag && (
                          <span className="text-[11px] font-semibold text-amber-800">
                            · {SEASON_LABELS[d.seasonTag].name}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600">{d.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {stored > 0 && (
                      <button
                        type="button"
                        onClick={() => onStartPlaceDecor(d.id, true)}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold cursor-pointer tabular-nums"
                      >
                        Из склада ({stored})
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={!canBuy}
                      onClick={() => onStartPlaceDecor(d.id, false)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tabular-nums cursor-pointer ${
                        canBuy
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {locked
                        ? `С ${d.unlockLevel} ур.`
                        : `Поставить: ${d.price}💰${d.woodCost > 0 ? ` · ${d.woodCost}🪵` : ''}`}
                    </button>
                  </div>
                </div>
              );
            })}

          {tab === 'expand' &&
            zoneList.map((zoneId) => {
              const zone = ZONES[zoneId];
              const isUnlocked = unlockedZones.includes(zoneId);
              const canAfford =
                !isUnlocked &&
                level >= zone.unlockLevel &&
                coins >= zone.coinCost &&
                wood >= zone.woodCost;

              return (
                <div
                  key={zoneId}
                  className={`border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${
                    isUnlocked
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-white border-[#e7dac2]'
                  }`}
                >
                  <div className="flex-1 min-w-[200px]">
                    <div className="text-sm font-bold text-stone-900">
                      {zone.name}
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {zone.description}
                    </p>
                  </div>

                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 px-3 py-2">
                      <Check className="w-4 h-4" />
                      Открыто
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onUnlockZone(zoneId)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold tabular-nums cursor-pointer ${
                        canAfford
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {level < zone.unlockLevel
                        ? `С ${zone.unlockLevel} уровня`
                        : `Открыть: ${zone.coinCost}💰 · ${zone.woodCost}🪵`}
                    </button>
                  )}
                </div>
              );
            })}

          {tab === 'buildings' &&
            buildings.map((b) => {
              const isMax = b.level >= 3;
              const canAfford =
                !isMax && coins >= b.costCoins && wood >= b.costWood;

              return (
                <div
                  key={b.type}
                  className="bg-white border border-[#e7dac2] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-[200px]">
                    <div className="text-sm font-bold text-stone-900">
                      {b.name} · Уровень {b.level}/3
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">{b.desc}</p>
                  </div>
                  {isMax ? (
                    <span className="text-xs font-bold text-emerald-700 px-3 py-2">
                      Макс. уровень
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onUpgradeBuilding(b.type)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold tabular-nums cursor-pointer ${
                        canAfford
                          ? 'bg-amber-600 hover:bg-amber-700 text-white'
                          : 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Улучшить: {b.costCoins}💰 · {b.costWood}🪵
                    </button>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};
