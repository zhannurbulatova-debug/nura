import React from 'react';
import { ItemId, WorkshopState, WorkshopType } from '../types/farm';
import { ITEMS, RECIPES } from '../data/farmData';
import { ItemIcon } from './FarmIcons';
import { ChefHat, Milk, Sparkles, X } from 'lucide-react';

interface WorkshopModalProps {
  activeWorkshop: WorkshopType | null;
  kitchen: WorkshopState;
  dairy: WorkshopState;
  inventory: Record<ItemId, number>;
  level: number;
  now: number;
  onClose: () => void;
  onSwitchWorkshop: (w: WorkshopType) => void;
  onStartCraft: (workshop: WorkshopType, recipeId: ItemId) => void;
  onCollectCraft: (workshop: WorkshopType, slotId: string) => void;
}

export const WorkshopModal: React.FC<WorkshopModalProps> = ({
  activeWorkshop,
  kitchen,
  dairy,
  inventory,
  level,
  now,
  onClose,
  onSwitchWorkshop,
  onStartCraft,
  onCollectCraft,
}) => {
  if (!activeWorkshop) return null;

  const isKitchen = activeWorkshop === 'kitchen';
  const ws = isKitchen ? kitchen : dairy;
  const recipes = RECIPES.filter((r) => r.workshop === activeWorkshop);

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isKitchen ? 'Кухня' : 'Молочная лавка'}
    >
      <div className="w-full sm:max-w-xl max-h-[88vh] bg-[#fffaf0] border border-[#dfd0b4] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#eadcc4]">
          <div className="flex items-center gap-2.5">
            {isKitchen ? (
              <ChefHat className="w-6 h-6 text-amber-700" />
            ) : (
              <Milk className="w-6 h-6 text-sky-700" />
            )}
            <div>
              <h2 className="font-display text-xl font-bold text-stone-900">
                {isKitchen ? 'Уютная кухня' : 'Молочная лавка'}
              </h2>
              <p className="text-xs text-stone-600 tabular-nums">
                Уровень {ws.level} · Слотов: {ws.slots.length}/{ws.level}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть мастерскую"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSwitchWorkshop('kitchen')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              isKitchen
                ? 'bg-amber-600 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Кухня</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchWorkshop('dairy')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              !isKitchen
                ? 'bg-sky-700 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <Milk className="w-4 h-4" />
            <span>Молочная лавка</span>
          </button>
        </div>

        <div className="p-5 overflow-y-auto cozy-scroll space-y-4 flex-1">
          {/* Active Slots */}
          <div>
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Сейчас готовится
            </h3>
            {ws.slots.length === 0 ? (
              <div className="bg-[#f6efe2] border border-dashed border-[#d9c8aa] rounded-2xl p-3.5 text-sm text-stone-600">
                Печь свободна — выберите рецепт ниже!
              </div>
            ) : (
              <div className="space-y-2">
                {ws.slots.map((slot) => {
                  const def = ITEMS[slot.recipeId];
                  const elapsed = Math.max(0, now - slot.startedAt);
                  const progress = Math.min(1, elapsed / slot.durationMs);
                  const remaining = Math.max(
                    0,
                    Math.ceil((slot.durationMs - elapsed) / 1000)
                  );
                  const ready = progress >= 1;

                  return (
                    <div
                      key={slot.id}
                      className="bg-white border border-[#e7dac2] rounded-2xl p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <ItemIcon id={slot.recipeId} className="w-9 h-9 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-stone-900 truncate">
                            {def.name}
                          </div>
                          {ready ? (
                            <div className="text-xs font-bold text-emerald-700">
                              Готово к выдаче!
                            </div>
                          ) : (
                            <div className="mt-1">
                              <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                                <div
                                  className="h-full bg-amber-500 transition-all duration-300"
                                  style={{ width: `${Math.round(progress * 100)}%` }}
                                />
                              </div>
                              <div className="text-[11px] text-stone-500 tabular-nums mt-0.5">
                                Осталось {remaining} с
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      {ready && (
                        <button
                          type="button"
                          onClick={() => onCollectCraft(activeWorkshop, slot.id)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Забрать</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recipe List */}
          <div>
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Доступные рецепты
            </h3>
            <div className="space-y-2.5">
              {recipes.map((recipe) => {
                const def = ITEMS[recipe.id];
                const locked = level < recipe.unlockLevel;
                const ingredients = Object.entries(recipe.ingredients) as [
                  ItemId,
                  number,
                ][];
                const hasIngredients = ingredients.every(
                  ([id, need]) => (inventory[id] ?? 0) >= need
                );
                const hasFreeSlot = ws.slots.length < ws.level;
                const canCraft = !locked && hasIngredients && hasFreeSlot;

                return (
                  <div
                    key={recipe.id}
                    className={`border rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                      locked
                        ? 'bg-stone-100 border-stone-200 opacity-75'
                        : 'bg-white border-[#e7dac2]'
                    }`}
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-[200px]">
                      <div className="w-11 h-11 rounded-xl bg-[#faf3e5] flex items-center justify-center shrink-0">
                        <ItemIcon id={recipe.id} className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-stone-900">
                            {recipe.name}
                          </span>
                          <span className="text-xs text-stone-500 tabular-nums">
                            · {recipe.craftSeconds}с · Цена {def.sellPrice}💰
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {ingredients.map(([id, need]) => {
                            const have = inventory[id] ?? 0;
                            const ok = have >= need;
                            return (
                              <span
                                key={id}
                                className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-lg tabular-nums ${
                                  ok
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'bg-rose-50 text-rose-800'
                                }`}
                              >
                                <ItemIcon id={id} className="w-4 h-4" />
                                {ITEMS[id].name} {have}/{need}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!canCraft}
                      onClick={() => onStartCraft(activeWorkshop, recipe.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold transition-colors shrink-0 cursor-pointer ${
                        canCraft
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {locked
                        ? `С ${recipe.unlockLevel} ур.`
                        : !hasFreeSlot
                        ? 'Нет мест'
                        : 'Готовить'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
