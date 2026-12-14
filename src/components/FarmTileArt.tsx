import React from 'react';
import {
  AnimalGroupState,
  BuildingType,
  CropId,
  DecorId,
  Season,
  WorkshopState,
} from '../types/farm';
import { DecorIcon, ItemIcon } from './FarmIcons';

export const BuildingSprite: React.FC<{
  type: BuildingType;
  isNight: boolean;
  coop?: AnimalGroupState;
  barn?: AnimalGroupState;
  kitchen?: WorkshopState;
  dairy?: WorkshopState;
  now: number;
}> = ({ type, isNight, coop, barn, kitchen, dairy, now }) => {
  const windowGlow = isNight ? '#fef08a' : '#bae6fd';
  const isKitchenBusy = kitchen && kitchen.slots.some((s) => now - s.startedAt < s.durationMs);
  const isKitchenReady = kitchen && kitchen.slots.some((s) => now - s.startedAt >= s.durationMs);
  const isDairyBusy = dairy && dairy.slots.some((s) => now - s.startedAt < s.durationMs);
  const isDairyReady = dairy && dairy.slots.some((s) => now - s.startedAt >= s.durationMs);

  switch (type) {
    case 'barn':
      return (
        <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
          <svg viewBox="0 0 80 80" className="w-[106%] h-[106%] drop-shadow-sm overflow-visible">
            {/* Ground shadow */}
            <ellipse cx="40" cy="70" rx="31" ry="7" fill="rgba(50,35,20,0.18)" />
            {/* Barn body */}
            <rect x="14" y="34" width="52" height="34" rx="3" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.8" />
            {/* Roof */}
            <path d="M8 36 L22 18 L40 12 L58 18 L72 36 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.8" strokeLinejoin="round" />
            {/* Hayloft window */}
            <rect x="34" y="21" width="12" height="10" rx="1.5" fill={windowGlow} stroke="#451a03" strokeWidth="1.5" />
            {/* Barn doors with X */}
            <rect x="28" y="44" width="24" height="24" rx="1.5" fill="#991b1b" stroke="#fef3c7" strokeWidth="1.8" />
            <line x1="28" y1="44" x2="52" y2="68" stroke="#fef3c7" strokeWidth="1.5" />
            <line x1="52" y1="44" x2="28" y2="68" stroke="#fef3c7" strokeWidth="1.5" />
            {/* Friendly cows in yard */}
            <g className={barn?.status === 'producing' ? 'animate-animal-stroll' : 'animate-gentle-bob'}>
              <ellipse cx="19" cy="67" rx="8.5" ry="5.5" fill="#ffffff" stroke="#334155" strokeWidth="1.2" />
              <circle cx="15" cy="65.5" r="2.1" fill="#334155" />
              <circle cx="21" cy="68.5" r="1.6" fill="#334155" />
              {/* Horns & Ears */}
              <path d="M22.5 59.5 L21.5 57.5 M27 59.5 L28 57.5" stroke="#fde68a" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="25" cy="63" r="4" fill="#ffffff" stroke="#334155" strokeWidth="1.15" />
              <ellipse cx="25.5" cy="65" rx="2.7" ry="1.8" fill="#fbcfe8" />
              <circle cx="23.5" cy="62" r="0.8" fill="#1e293b" />
              <circle cx="26.5" cy="62" r="0.8" fill="#1e293b" />
              {(barn?.level ?? 1) >= 2 && (
                <g transform="translate(40, 2)">
                  <ellipse cx="18" cy="66" rx="7" ry="4.8" fill="#fef3c7" stroke="#78350f" strokeWidth="1.1" />
                  <circle cx="13.5" cy="63" r="3.4" fill="#fef3c7" stroke="#78350f" strokeWidth="1" />
                  <ellipse cx="13" cy="64.5" rx="2" ry="1.3" fill="#fbcfe8" />
                  <circle cx="12.5" cy="62.2" r="0.7" fill="#451a03" />
                </g>
              )}
            </g>
          </svg>
          {barn?.status === 'ready' && (
            <span className="absolute -top-2 right-0 bg-amber-50 text-amber-900 border border-amber-400 rounded-full p-1 shadow-sm animate-ready-pulse">
              <ItemIcon id="milk" className="w-4 h-4" />
            </span>
          )}
          {barn?.status === 'hungry' && (
            <span className="absolute -top-1 right-0 bg-white/95 text-[10px] font-bold text-amber-900 border border-amber-300 rounded-full px-1.5 py-0.5 shadow-sm">
              Сено
            </span>
          )}
        </div>
      );

    case 'coop':
      return (
        <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
          <svg viewBox="0 0 80 80" className="w-[104%] h-[104%] drop-shadow-sm overflow-visible">
            <ellipse cx="40" cy="70" rx="28" ry="6.5" fill="rgba(50,35,20,0.18)" />
            {/* Coop wood house */}
            <rect x="18" y="36" width="44" height="30" rx="3" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" />
            <polygon points="12,38 40,18 68,38" fill="#b45309" stroke="#78350f" strokeWidth="1.8" strokeLinejoin="round" />
            {/* Window & arch door */}
            <circle cx="40" cy="30" r="4" fill={windowGlow} stroke="#78350f" strokeWidth="1.4" />
            <path d="M33 66 L33 50 C33 45, 47 45, 47 50 L47 66 Z" fill="#451a03" />
            {/* Ramp */}
            <polygon points="34,66 46,66 49,73 31,73" fill="#d97706" stroke="#78350f" strokeWidth="1" />
            {/* Chickens */}
            <g className={coop?.status === 'producing' ? 'animate-animal-stroll' : 'animate-gentle-bob'}>
              <ellipse cx="20" cy="67" rx="4.8" ry="3.7" fill="#ffffff" stroke="#78350f" strokeWidth="1.1" />
              <path d="M17 67 Q20 69 22 66" fill="none" stroke="#e2e8f0" strokeWidth="1.2" />
              <circle cx="23.5" cy="64" r="2.4" fill="#ffffff" stroke="#78350f" strokeWidth="1" />
              <circle cx="24.2" cy="63.6" r="0.6" fill="#1e293b" />
              <polygon points="25.5,64 28,64.6 25.5,65.5" fill="#f97316" />
              <path d="M22.5 61.8 L23.5 60 L24.5 61.8" stroke="#dc2626" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            <g className={coop?.status === 'producing' ? 'animate-gentle-bob' : ''}>
              <ellipse cx="59" cy="68" rx="4.5" ry="3.5" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.1" />
              <circle cx="56" cy="65" r="2.3" fill="#fed7aa" stroke="#9a3412" strokeWidth="1" />
              <circle cx="55.3" cy="64.6" r="0.55" fill="#451a03" />
              <polygon points="54,65 51.5,65.5 54,66.2" fill="#f97316" />
              <path d="M55 62.8 L56 61.2 L57 62.8" stroke="#dc2626" strokeWidth="1.3" strokeLinecap="round" />
            </g>
          </svg>
          {coop?.status === 'ready' && (
            <span className="absolute -top-2 right-0 bg-amber-50 text-amber-900 border border-amber-400 rounded-full p-1 shadow-sm animate-ready-pulse">
              <ItemIcon id="egg" className="w-4 h-4" />
            </span>
          )}
          {coop?.status === 'hungry' && (
            <span className="absolute -top-1 right-0 bg-white/95 text-[10px] font-bold text-amber-900 border border-amber-300 rounded-full px-1.5 py-0.5 shadow-sm">
              Зерно
            </span>
          )}
        </div>
      );

    case 'kitchen':
      return (
        <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
          <svg viewBox="0 0 80 80" className="w-[104%] h-[104%] drop-shadow-sm overflow-visible">
            <ellipse cx="40" cy="70" rx="29" ry="6.5" fill="rgba(50,35,20,0.18)" />
            {/* Chimney */}
            <rect x="52" y="12" width="8" height="16" rx="1" fill="#9a3412" stroke="#451a03" strokeWidth="1.4" />
            {isKitchenBusy && (
              <g>
                <circle cx="56" cy="8" r="3.2" fill="rgba(255,255,255,0.8)" className="animate-smoke-rise" />
                <circle cx="58" cy="6" r="2.4" fill="rgba(255,255,255,0.6)" className="animate-smoke-rise" style={{ animationDelay: '0.9s' }} />
              </g>
            )}
            {/* Cottage walls */}
            <rect x="15" y="34" width="50" height="34" rx="3" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" />
            {/* Roof */}
            <polygon points="10,36 40,15 70,36" fill="#c2410c" stroke="#7c2d12" strokeWidth="1.8" strokeLinejoin="round" />
            {/* Door & cozy window */}
            <rect x="23" y="47" width="13" height="21" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.3" />
            <rect x="43" y="44" width="14" height="12" rx="2" fill={windowGlow} stroke="#78350f" strokeWidth="1.5" />
            <line x1="50" y1="44" x2="50" y2="56" stroke="#78350f" strokeWidth="1.2" />
            <line x1="43" y1="50" x2="57" y2="50" stroke="#78350f" strokeWidth="1.2" />
          </svg>
          {isKitchenReady && (
            <span className="absolute -top-2 right-0 bg-amber-50 border border-amber-400 rounded-full p-1 shadow-sm animate-ready-pulse">
              <ItemIcon id="bread" className="w-4 h-4" />
            </span>
          )}
        </div>
      );

    case 'dairy':
      return (
        <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
          <svg viewBox="0 0 80 80" className="w-[104%] h-[104%] drop-shadow-sm overflow-visible">
            <ellipse cx="40" cy="70" rx="28" ry="6.5" fill="rgba(50,35,20,0.18)" />
            <rect x="16" y="35" width="48" height="33" rx="3" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.8" />
            <polygon points="11,37 40,17 69,37" fill="#0284c7" stroke="#0c4a6e" strokeWidth="1.8" strokeLinejoin="round" />
            <rect x="24" y="47" width="12" height="21" rx="2" fill="#0369a1" />
            <rect x="42" y="45" width="14" height="11" rx="2" fill={windowGlow} stroke="#0369a1" strokeWidth="1.4" />
            {/* Milk jug sign */}
            <circle cx="40" cy="27" r="4.5" fill="#fef3c7" stroke="#0369a1" strokeWidth="1.2" />
          </svg>
          {isDairyReady && (
            <span className="absolute -top-2 right-0 bg-amber-50 border border-amber-400 rounded-full p-1 shadow-sm animate-ready-pulse">
              <ItemIcon id="cheese" className="w-4 h-4" />
            </span>
          )}
          {!isDairyReady && isDairyBusy && (
            <span className="absolute -top-1 right-0 bg-sky-50 text-[10px] font-bold text-sky-800 border border-sky-300 rounded-full px-1.5 py-0.5 shadow-sm">
              Готовится
            </span>
          )}
        </div>
      );

    case 'market':
      return (
        <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
          <svg viewBox="0 0 80 80" className="w-[104%] h-[104%] drop-shadow-sm overflow-visible">
            <ellipse cx="40" cy="70" rx="29" ry="6.5" fill="rgba(50,35,20,0.18)" />
            {/* Wooden counter */}
            <rect x="15" y="46" width="50" height="21" rx="2" fill="#b45309" stroke="#78350f" strokeWidth="1.6" />
            <rect x="18" y="28" width="3.5" height="20" fill="#78350f" />
            <rect x="58.5" y="28" width="3.5" height="20" fill="#78350f" />
            {/* Striped awning */}
            <path d="M11 32 L17 18 L63 18 L69 32 Z" fill="#e11d48" stroke="#881337" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M23 18 L20 32 L29 32 L31 18 Z" fill="#fffbeb" />
            <path d="M40 18 L40 32 L49 32 L48 18 Z" fill="#fffbeb" />
            <path d="M56 18 L59 32 L67 32 L62 18 Z" fill="#fffbeb" />
            {/* Crates on counter */}
            <circle cx="29" cy="43" r="4" fill="#f97316" />
            <circle cx="38" cy="43" r="4" fill="#22c55e" />
            <circle cx="48" cy="43" r="4" fill="#facc15" />
          </svg>
        </div>
      );
  }
};

export const CropStageSprite: React.FC<{
  cropId: CropId;
  progress: number; // 0..1
}> = ({ cropId, progress }) => {
  if (progress >= 1) {
    return (
      <div className="relative flex flex-col items-center justify-center animate-ready-pulse">
        <ItemIcon id={cropId} className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-sm" />
      </div>
    );
  }

  if (progress < 0.35) {
    // Seeds / tiny shoots
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <ellipse cx="12" cy="24" rx="2.2" ry="1.3" fill="#d97706" />
        <ellipse cx="22" cy="22" rx="2.2" ry="1.3" fill="#d97706" />
        <ellipse cx="17" cy="27" rx="2.2" ry="1.3" fill="#b45309" />
        <path d="M17 24 Q17 18 20 17" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Leafy medium sprout
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 sm:w-9 sm:h-9 animate-crop-sway" aria-hidden="true">
      <path d="M18 30 L18 16" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M18 22 C12 20, 10 14, 15 13 C18 13, 18 18, 18 22 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1" />
      <path d="M18 20 C24 18, 26 12, 21 11 C18 11, 18 16, 18 20 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1" />
    </svg>
  );
};

export const DecorWorldSprite: React.FC<{
  id: DecorId;
  season: Season;
  isNight: boolean;
}> = ({ id, season, isNight }) => {
  if (id === 'apple_tree') {
    const canopyColor =
      season === 'spring'
        ? '#f9a8d4'
        : season === 'autumn'
        ? '#ea580c'
        : season === 'winter'
        ? '#e2e8f0'
        : '#16a34a';
    const canopyStroke =
      season === 'spring'
        ? '#db2777'
        : season === 'autumn'
        ? '#9a3412'
        : season === 'winter'
        ? '#94a3b8'
        : '#14532d';

    return (
      <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-sm overflow-visible">
        <ellipse cx="24" cy="43" rx="14" ry="4" fill="rgba(40,30,15,0.18)" />
        <rect x="20" y="25" width="8" height="17" rx="2" fill="#78350f" />
        <circle cx="24" cy="18" r="14" fill={canopyColor} stroke={canopyStroke} strokeWidth="1.5" />
        {season === 'summer' && (
          <>
            <circle cx="17" cy="16" r="2.4" fill="#ef4444" />
            <circle cx="29" cy="14" r="2.4" fill="#ef4444" />
            <circle cx="25" cy="22" r="2.4" fill="#ef4444" />
          </>
        )}
        {season === 'spring' && (
          <>
            <circle cx="18" cy="15" r="2" fill="#fff1f2" />
            <circle cx="28" cy="18" r="2" fill="#fff1f2" />
          </>
        )}
      </svg>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {id === 'lantern' && isNight && (
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(253,224,71,0.65) 0%, rgba(253,224,71,0) 72%)',
            transform: 'scale(2.1)',
          }}
        />
      )}
      <DecorIcon id={id} className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-sm relative z-10" />
    </div>
  );
};
