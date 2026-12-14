import React from 'react';
import { FarmerSkinId } from '../types/farm';
import { FARMER_SKINS } from '../data/farmData';
import { FarmerSprite } from './FarmerSprite';
import { Check, X } from 'lucide-react';

interface SkinModalProps {
  isOpen: boolean;
  currentSkin: FarmerSkinId;
  onClose: () => void;
  onSelectSkin: (skinId: FarmerSkinId) => void;
}

export const SkinModal: React.FC<SkinModalProps> = ({
  isOpen,
  currentSkin,
  onClose,
  onSelectSkin,
}) => {
  if (!isOpen) return null;

  const skins = Object.values(FARMER_SKINS);

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Выбор скина персонажа"
    >
      <div className="w-full sm:max-w-xl max-h-[86vh] bg-[#fffaf0] border border-[#dfd0b4] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#eadcc4]">
          <div>
            <h2 className="font-display text-xl font-bold text-stone-900">
              Образ фермера
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Выберите скин для вашего персонажа на карте
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть выбор скина"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto cozy-scroll grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skins.map((skin) => {
            const active = currentSkin === skin.id;
            return (
              <button
                key={skin.id}
                type="button"
                onClick={() => {
                  onSelectSkin(skin.id);
                  onClose();
                }}
                className={`text-left rounded-2xl p-3.5 border transition-all flex items-center gap-3.5 cursor-pointer min-h-[76px] ${
                  active
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-400/40'
                    : 'bg-white border-[#e7dac2] hover:border-amber-400 hover:bg-amber-50/40'
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-[#f6efe2] flex items-center justify-center shrink-0">
                  <FarmerSprite skinId={skin.id} className="w-12 h-12" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-stone-900 truncate">
                      {skin.name}
                    </span>
                    {active && (
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-stone-600 mt-0.5 leading-snug">
                    {skin.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
