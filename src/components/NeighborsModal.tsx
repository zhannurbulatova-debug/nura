import React from 'react';
import { ItemId, Season } from '../types/farm';
import { ITEMS, NEIGHBOR_STORIES, SEASON_LABELS } from '../data/farmData';
import { ItemIcon } from './FarmIcons';
import { Gift, Sun, Sunrise, Sunset, Moon, X } from 'lucide-react';

interface NeighborsModalProps {
  isOpen: boolean;
  level: number;
  season: Season;
  timeOfDay: number;
  claimedNeighborIds: string[];
  onClose: () => void;
  onClaimNeighborGift: (neighborId: string) => void;
  onChangeSeason: (season: Season) => void;
  onSetTimeOfDay: (time: number) => void;
}

export const NeighborsModal: React.FC<NeighborsModalProps> = ({
  isOpen,
  level,
  season,
  claimedNeighborIds,
  onClose,
  onClaimNeighborGift,
  onChangeSeason,
  onSetTimeOfDay,
}) => {
  if (!isOpen) return null;

  const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Соседи и атмосфера"
    >
      <div className="w-full sm:max-w-2xl max-h-[88vh] bg-[#fffaf0] border border-[#dfd0b4] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#eadcc4]">
          <div>
            <h2 className="font-display text-xl font-bold text-stone-900">
              Соседи, истории и времена года
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Открывайте тёплые истории деревни и настраивайте уютное время суток
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto cozy-scroll space-y-5 flex-1">
          {/* Season & Time of Day Atmosphere */}
          <div className="bg-[#f6efe2] border border-[#e5d5b7] rounded-2xl p-4 space-y-3">
            <div>
              <div className="text-xs font-bold text-stone-700 mb-2">
                Время года на ферме
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {seasons.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onChangeSeason(s)}
                    className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      season === s
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white border border-[#e5d5b7] text-stone-800 hover:bg-amber-50'
                    }`}
                  >
                    {SEASON_LABELS[s].name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-stone-700 mb-2">
                Освещение (смена дня и ночи идёт плавно сама, но можно выбрать вручную)
              </div>
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => onSetTimeOfDay(0.28)}
                  className="min-h-[40px] px-2 rounded-xl bg-white border border-[#e5d5b7] hover:bg-amber-50 text-xs font-bold text-stone-800 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Sunrise className="w-3.5 h-3.5 text-amber-600" />
                  <span>Утро</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetTimeOfDay(0.5)}
                  className="min-h-[40px] px-2 rounded-xl bg-white border border-[#e5d5b7] hover:bg-amber-50 text-xs font-bold text-stone-800 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>День</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetTimeOfDay(0.76)}
                  className="min-h-[40px] px-2 rounded-xl bg-white border border-[#e5d5b7] hover:bg-amber-50 text-xs font-bold text-stone-800 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Sunset className="w-3.5 h-3.5 text-orange-600" />
                  <span>Закат</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetTimeOfDay(0.9)}
                  className="min-h-[40px] px-2 rounded-xl bg-white border border-[#e5d5b7] hover:bg-amber-50 text-xs font-bold text-stone-800 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Ночь</span>
                </button>
              </div>
            </div>
          </div>

          {/* Neighbor Stories */}
          <div className="space-y-3">
            {NEIGHBOR_STORIES.map((n) => {
              const unlocked = level >= n.unlockLevel;
              const claimed = claimedNeighborIds.includes(n.id);
              const giftItems = Object.entries(n.giftItems ?? {}) as [
                ItemId,
                number,
              ][];

              return (
                <div
                  key={n.id}
                  className={`border rounded-2xl p-4 transition-opacity ${
                    unlocked
                      ? 'bg-white border-[#e7dac2]'
                      : 'bg-stone-100 border-stone-200 opacity-75'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {/* Expressive SVG neighbor portrait */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-black/10 shadow-sm overflow-hidden"
                      style={{ backgroundColor: n.avatarBg }}
                    >
                      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
                        {/* Shoulders & Collar */}
                        <path d="M8 46 C8 34, 40 34, 40 46 Z" fill={n.shirtColor} />
                        <path d="M18 36 L24 41 L30 36" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.6" strokeLinecap="round" />
                        {/* Ears & Head */}
                        <circle cx="14.5" cy="23" r="2.2" fill="#fde68a" />
                        <circle cx="33.5" cy="23" r="2.2" fill="#fde68a" />
                        <circle cx="24" cy="22" r="9.5" fill="#fde68a" stroke="rgba(120,53,15,0.22)" strokeWidth="1" />
                        {/* Hair */}
                        <path d="M14.5 20 C15 11, 33 11, 33.5 20 C30 15.5, 18 15.5, 14.5 20 Z" fill={n.hairColor} />
                        {/* Character-specific details */}
                        {n.id === 'marfa' && (
                          <g>
                            <path d="M13 21 C13 10, 35 10, 35 21 L37 31 L31 28 L24 14 L17 28 L11 31 Z" fill="#e11d48" opacity="0.88" />
                            <circle cx="20.5" cy="22.5" r="3" fill="none" stroke="#451a03" strokeWidth="1" />
                            <circle cx="27.5" cy="22.5" r="3" fill="none" stroke="#451a03" strokeWidth="1" />
                            <line x1="23.5" y1="22.5" x2="24.5" y2="22.5" stroke="#451a03" strokeWidth="1" />
                          </g>
                        )}
                        {n.id === 'boris' && (
                          <g>
                            <path d="M16 14 C13 9, 18 5, 24 6.5 C30 5, 35 9, 32 14 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                            <path d="M20 26 Q24 24.5 28 26" fill="none" stroke={n.hairColor} strokeWidth="2.2" strokeLinecap="round" />
                          </g>
                        )}
                        {n.id === 'anya' && (
                          <g>
                            <path d="M14.5 21 Q12 28 14.5 32" fill="none" stroke={n.hairColor} strokeWidth="3.2" strokeLinecap="round" />
                            <circle cx="31" cy="17" r="2.6" fill="#f43f5e" />
                            <circle cx="31" cy="17" r="1" fill="#fde047" />
                          </g>
                        )}
                        {n.id === 'leo' && (
                          <g>
                            <path d="M16 25 Q24 33 32 25 L30 30 Q24 34 18 30 Z" fill={n.hairColor} opacity="0.85" />
                            <path d="M15 16 C15 10, 33 10, 33 16 Z" fill="#365314" />
                            <path d="M22 15.5 L35 16.5 L24 17 Z" fill="#1a2e05" />
                          </g>
                        )}
                        {/* Expressive Eyes & Blush */}
                        <circle cx="20.5" cy="22.5" r="1.35" fill="#292524" />
                        <circle cx="27.5" cy="22.5" r="1.35" fill="#292524" />
                        <circle cx="21" cy="22" r="0.5" fill="#ffffff" />
                        <circle cx="28" cy="22" r="0.5" fill="#ffffff" />
                        <ellipse cx="18" cy="25" rx="1.7" ry="1" fill="#fb7185" opacity="0.5" />
                        <ellipse cx="30" cy="25" rx="1.7" ry="1" fill="#fb7185" opacity="0.5" />
                        <path d="M21.5 26.5 Q24 28.5 26.5 26.5" fill="none" stroke="#9a3412" strokeWidth="1.25" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-stone-900">
                            {n.name}
                          </div>
                          <div className="text-xs text-stone-500">{n.role}</div>
                        </div>
                        {!unlocked && (
                          <span className="text-xs font-bold text-amber-800">
                            Откроется на {n.unlockLevel} уровне
                          </span>
                        )}
                      </div>

                      {unlocked ? (
                        <>
                          <div className="text-xs font-bold text-amber-900 mt-2">
                            {n.storyTitle}
                          </div>
                          <p className="text-xs sm:text-sm text-stone-700 mt-1 leading-relaxed">
                            {n.storyText}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-stone-100">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-stone-700 tabular-nums">
                              <span>Подарок: {n.giftCoins}💰 · {n.giftWood}🪵</span>
                              {giftItems.map(([id, qty]) => (
                                <span key={id} className="inline-flex items-center gap-1">
                                  <ItemIcon id={id} className="w-4 h-4" />
                                  {ITEMS[id].name} ×{qty}
                                </span>
                              ))}
                            </div>
                            {claimed ? (
                              <span className="text-xs font-bold text-emerald-700">
                                Подарок получен
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onClaimNeighborGift(n.id)}
                                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                              >
                                <Gift className="w-4 h-4" />
                                <span>Принять подарок</span>
                              </button>
                            )}
                          </div>
                        </>
                      ) : (
                        <p className="text-xs text-stone-500 mt-2">
                          Развивайте ферму, чтобы познакомиться поближе и узнать историю соседа.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
