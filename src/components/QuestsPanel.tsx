import React from 'react';
import { ActiveQuest } from '../types/farm';
import { CheckCircle2, Compass, X } from 'lucide-react';

interface QuestsPanelProps {
  quests: ActiveQuest[];
  onClaimQuest: (questId: string) => void;
  isMobileModal?: boolean;
  onClose?: () => void;
}

export const QuestsPanel: React.FC<QuestsPanelProps> = ({
  quests,
  onClaimQuest,
  isMobileModal = false,
  onClose,
}) => {
  const content = (
    <div className="space-y-2.5">
      {quests.map((q) => {
        const pct = Math.min(100, Math.round((q.progress / q.def.targetCount) * 100));
        return (
          <div
            key={q.def.id}
            className={`rounded-2xl p-3.5 border transition-colors ${
              q.completed
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-white border-[#e7dac2]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-sm font-bold text-stone-900">
                {q.def.title}
              </div>
              <span className="text-xs font-bold text-stone-600 tabular-nums shrink-0">
                {q.progress}/{q.def.targetCount}
              </span>
            </div>

            <p className="text-xs text-stone-600 mt-1 leading-snug">
              {q.def.description}
            </p>

            {q.def.tutorialTip && !q.completed && (
              <p className="text-[11px] text-amber-900 bg-amber-50/90 rounded-lg px-2.5 py-1.5 mt-2">
                Подсказка: {q.def.tutorialTip}
              </p>
            )}

            <div className="mt-2.5 h-1.5 rounded-full bg-stone-200 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  q.completed ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-stone-600 tabular-nums">
                +{q.def.coinReward}💰 · +{q.def.xpReward} XP · +{q.def.woodReward}🪵
              </span>
              {q.completed && (
                <button
                  type="button"
                  onClick={() => onClaimQuest(q.def.id)}
                  className="min-h-[36px] px-3 py-1 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Забрать</span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  if (isMobileModal) {
    return (
      <div
        className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-end justify-center"
        role="dialog"
        aria-modal="true"
        aria-label="Текущие задания"
      >
        <div className="w-full max-h-[82vh] bg-[#fffaf0] border-t border-[#dfd0b4] rounded-t-3xl shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#eadcc4]">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-700" />
              <h2 className="font-display text-lg font-bold text-stone-900">
                Короткие задания
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/60 cursor-pointer"
              aria-label="Закрыть задания"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 overflow-y-auto cozy-scroll">{content}</div>
        </div>
      </div>
    );
  }

  return (
    <aside className="hidden lg:flex flex-col w-80 shrink-0 bg-[#fffaf0] border border-[#e5d5b7] rounded-3xl p-4 shadow-sm self-start">
      <div className="flex items-center gap-2 mb-3">
        <Compass className="w-5 h-5 text-amber-700" />
        <h2 className="font-display text-lg font-bold text-stone-900">
          Текущие задания
        </h2>
      </div>
      {content}
    </aside>
  );
};
