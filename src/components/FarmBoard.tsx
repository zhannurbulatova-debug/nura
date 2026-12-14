import React, { useState } from 'react';
import {
  AnimalGroupState,
  FarmTile,
  FarmerSkinId,
  PlacementMode,
  Season,
  WorkshopState,
  ZoneId,
} from '../types/farm';
import { GRID_COLS, GRID_ROWS, ZONES } from '../data/farmData';
import { BuildingSprite, CropStageSprite, DecorWorldSprite } from './FarmTileArt';
import { FarmerSprite } from './FarmerSprite';
import { Droplets, Lock, Move, ZoomIn, ZoomOut } from 'lucide-react';

interface FarmBoardProps {
  tiles: FarmTile[];
  unlockedZones: ZoneId[];
  season: Season;
  timeOfDay: number;
  now: number;
  coop: AnimalGroupState;
  barn: AnimalGroupState;
  kitchen: WorkshopState;
  dairy: WorkshopState;
  playerPos: { x: number; y: number };
  playerFacing: 'left' | 'right';
  isWalking: boolean;
  skinId: FarmerSkinId;
  selectedTile: { x: number; y: number } | null;
  placementMode: PlacementMode | null;
  onTileClick: (tile: FarmTile) => void;
  onLockedZoneClick: (zoneId: ZoneId) => void;
  onOpenSkinPicker: () => void;
}

const SEASON_GROUND: Record<
  Season,
  { meadow: string; meadowAlt: string; border: string; frame: string; fence: string }
> = {
  spring: {
    meadow: '#96d374',
    meadowAlt: '#87c765',
    border: '#639b44',
    frame: '#7cb356',
    fence: '#925e32',
  },
  summer: {
    meadow: '#84c65d',
    meadowAlt: '#77b850',
    border: '#548e36',
    frame: '#68a644',
    fence: '#8b572a',
  },
  autumn: {
    meadow: '#cfb669',
    meadowAlt: '#c1a657',
    border: '#937b36',
    frame: '#ab9147',
    fence: '#7a4b25',
  },
  winter: {
    meadow: '#dce9ef',
    meadowAlt: '#cddde5',
    border: '#98b0bd',
    frame: '#b7cbd6',
    fence: '#7e6551',
  },
};

export const FarmBoard: React.FC<FarmBoardProps> = ({
  tiles,
  unlockedZones,
  season,
  timeOfDay,
  now,
  coop,
  barn,
  kitchen,
  dairy,
  playerPos,
  playerFacing,
  isWalking,
  skinId,
  selectedTile,
  placementMode,
  onTileClick,
  onLockedZoneClick,
  onOpenSkinPicker,
}) => {
  const [zoomed, setZoomed] = useState(false);

  const isDawn = timeOfDay >= 0.2 && timeOfDay < 0.38;
  const isDusk = timeOfDay >= 0.72 && timeOfDay < 0.84;
  const isNight = timeOfDay >= 0.84 || timeOfDay < 0.2;
  const groundPalette = SEASON_GROUND[season];

  let atmosphereOverlay = 'rgba(0,0,0,0)';
  if (isDawn) {
    atmosphereOverlay = 'rgba(253, 214, 150, 0.10)';
  } else if (isDusk) {
    atmosphereOverlay = 'rgba(234, 138, 62, 0.18)';
  } else if (isNight) {
    atmosphereOverlay = 'rgba(20, 30, 58, 0.36)';
  }

  const skyGradient = isNight
    ? 'linear-gradient(180deg, #1e294b 0%, #33416b 100%)'
    : isDusk
    ? 'linear-gradient(180deg, #f97316 0%, #fdba74 100%)'
    : isDawn
    ? 'linear-gradient(180deg, #7dd3fc 0%, #fde68a 100%)'
    : 'linear-gradient(180deg, #7dd3fc 0%, #bae6fd 100%)';

  const farmerLeftPct = ((playerPos.x + 0.5) / GRID_COLS) * 100;
  const farmerTopPct = ((playerPos.y + 0.5) / GRID_ROWS) * 100;

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      {placementMode && (
        <div className="mb-2 flex items-center gap-2 bg-amber-100 border border-amber-400 text-amber-950 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold shadow-sm">
          <Move className="w-4 h-4 text-amber-700 shrink-0" />
          <span>Нажмите на любую свободную зелёную клетку луга</span>
        </div>
      )}

      <div className="relative w-full max-w-[820px]">
        {/* Mobile Zoom Toggle */}
        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          className="sm:hidden absolute top-2 right-2 z-30 min-h-[36px] px-2.5 py-1 rounded-xl bg-[#fffaf0]/95 border border-[#d7c3a1] text-stone-800 text-xs font-bold flex items-center gap-1 shadow-sm touch-manipulation cursor-pointer"
          aria-label={zoomed ? 'Уменьшить карту' : 'Увеличить карту'}
        >
          {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
          <span>{zoomed ? 'Обзор' : 'Крупнее'}</span>
        </button>

        {/* Scenic Wooden & Meadow Homestead Frame */}
        <div
          className={`w-full rounded-3xl shadow-[0_12px_32px_rgba(68,46,20,0.16)] border-4 transition-colors duration-700 ${
            zoomed ? 'overflow-auto max-h-[47vh] touch-pan-x touch-pan-y cozy-scroll' : 'overflow-hidden'
          }`}
          style={{
            backgroundColor: groundPalette.frame,
            borderColor: groundPalette.fence,
          }}
        >
          <div
            className={`relative transition-all duration-300 ${
              zoomed ? 'min-w-[540px]' : 'w-full'
            }`}
          >
            {/* Scenic Horizon Sky Strip */}
            <div
              className="relative h-6 sm:h-9 w-full overflow-hidden transition-all duration-1000 flex items-center justify-between px-4"
              style={{ background: skyGradient }}
              aria-hidden="true"
            >
              {isNight ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-100 opacity-90 ml-4" />
                  <span className="w-1 h-1 rounded-full bg-white opacity-75 ml-12" />
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-100 shadow-[0_0_8px_#fef3c7] mr-8" />
                  <span className="w-1 h-1 rounded-full bg-white opacity-80 mr-16" />
                </>
              ) : (
                <>
                  {/* Fluffy daytime clouds & sun */}
                  <div className="flex items-center gap-1 opacity-85 animate-gentle-bob">
                    <span className="w-5 h-2.5 rounded-full bg-white/90" />
                    <span className="w-7 h-3.5 -ml-3 rounded-full bg-white/95" />
                  </div>
                  <div className="flex items-center gap-1 opacity-75">
                    <span className="w-6 h-3 rounded-full bg-white/85" />
                  </div>
                  <span
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-[0_0_14px_rgba(251,191,36,0.9)] mr-8 sm:mr-14"
                    style={{
                      backgroundColor: isDusk ? '#fb923c' : '#fde047',
                    }}
                  />
                </>
              )}
              {/* Rolling distant hillside */}
              <svg
                viewBox="0 0 400 18"
                preserveAspectRatio="none"
                className="absolute bottom-0 inset-x-0 w-full h-3 sm:h-4 pointer-events-none"
              >
                <path
                  d="M0 18 L0 10 Q65 1 140 9 T280 8 T400 11 L400 18 Z"
                  fill={groundPalette.border}
                  opacity="0.7"
                />
                <path
                  d="M0 18 L0 12 Q95 5 190 12 T400 12 L400 18 Z"
                  fill={groundPalette.frame}
                />
              </svg>
            </div>

            {/* Inner Homestead Yard */}
            <div
              className="relative p-1.5 sm:p-3.5"
              style={{ backgroundColor: groundPalette.meadowAlt }}
            >
              {/* Atmospheric Day/Dusk/Night Tint */}
              <div
                className="absolute inset-0 pointer-events-none transition-colors duration-1000 z-20"
                style={{ backgroundColor: atmosphereOverlay }}
              />

              {/* Fireflies at Dusk/Night */}
              {(isNight || isDusk) && (
                <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
                  <span className="absolute top-[22%] left-[18%] w-1.5 h-1.5 rounded-full bg-yellow-200 animate-firefly" />
                  <span
                    className="absolute top-[55%] left-[64%] w-1.5 h-1.5 rounded-full bg-yellow-200 animate-firefly"
                    style={{ animationDelay: '1.2s' }}
                  />
                  <span
                    className="absolute top-[74%] left-[32%] w-1.5 h-1.5 rounded-full bg-amber-200 animate-firefly"
                    style={{ animationDelay: '2.4s' }}
                  />
                  <span
                    className="absolute top-[34%] left-[80%] w-1.5 h-1.5 rounded-full bg-yellow-100 animate-firefly"
                    style={{ animationDelay: '0.7s' }}
                  />
                </div>
              )}

              {/* Daytime Seasonal Butterflies & Drifting Petals/Leaves/Snow */}
              {!isNight && (
                <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
                  {(season === 'spring' || season === 'summer') && (
                    <svg
                      viewBox="0 0 24 24"
                      className="absolute top-[36%] left-[44%] w-4 h-4 animate-butterfly opacity-85"
                      aria-hidden="true"
                    >
                      <ellipse cx="9" cy="12" rx="4" ry="5" transform="rotate(-25 9 12)" fill="#fde047" />
                      <ellipse cx="15" cy="12" rx="4" ry="5" transform="rotate(25 15 12)" fill="#facc15" />
                      <line x1="12" y1="8" x2="12" y2="16" stroke="#78350f" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                  )}
                  <span
                    className="absolute top-[10%] left-[22%] w-2 h-2 rounded-full animate-petal-drift"
                    style={{
                      backgroundColor:
                        season === 'spring'
                          ? '#fbcfe8'
                          : season === 'autumn'
                          ? '#ea580c'
                          : season === 'winter'
                          ? '#ffffff'
                          : '#fef08a',
                    }}
                  />
                  <span
                    className="absolute top-[16%] left-[68%] w-2 h-2 rounded-full animate-petal-drift"
                    style={{
                      animationDelay: '2.6s',
                      backgroundColor:
                        season === 'spring'
                          ? '#f9a8d4'
                          : season === 'autumn'
                          ? '#f59e0b'
                          : season === 'winter'
                          ? '#f8fafc'
                          : '#fde047',
                    }}
                  />
                </div>
              )}

              {/* Grid + Walking Farmer Layer */}
              <div className="relative w-full">
                <div
                  className="relative z-10 grid grid-cols-8 gap-1 sm:gap-1.5 w-full"
                  role="grid"
                  aria-label="Игровое поле фермы"
                >
                  {tiles.map((tile) => {
                    const isZoneUnlocked = unlockedZones.includes(tile.zone);
                    const isSelected =
                      selectedTile?.x === tile.x && selectedTile?.y === tile.y;
                    const canPlaceHere =
                      Boolean(placementMode) && isZoneUnlocked && tile.kind === 'grass';

                    let cropProgress = 0;
                    let isCropReady = false;
                    if (tile.kind === 'soil' && tile.plot) {
                      const elapsed = Math.max(0, now - tile.plot.plantedAt);
                      cropProgress = Math.min(1, elapsed / tile.plot.durationMs);
                      isCropReady = cropProgress >= 1;
                    }

                    if (!isZoneUnlocked) {
                      const zoneDef = ZONES[tile.zone];
                      const isZoneBadgeTile =
                        (tile.zone === 'east_meadow' && tile.x === 6 && tile.y === 1) ||
                        (tile.zone === 'south_garden' && tile.x === 2 && tile.y === 4) ||
                        (tile.zone === 'sunny_glade' && tile.x === 6 && tile.y === 4);

                      return (
                        <button
                          key={`${tile.x}-${tile.y}`}
                          type="button"
                          onClick={() => onLockedZoneClick(tile.zone)}
                          className="relative aspect-square rounded-xl flex flex-col items-center justify-center transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-amber-600 cursor-pointer touch-manipulation border border-dashed border-stone-600/30"
                          style={{
                            backgroundColor: 'rgba(244, 241, 228, 0.38)',
                          }}
                          title={`Открыть зону «${zoneDef.name}»`}
                        >
                          {isZoneBadgeTile ? (
                            <div className="flex flex-col items-center justify-center bg-[#fffaf0]/95 border border-amber-300 rounded-xl px-1.5 py-0.5 sm:px-2 sm:py-1 shadow-sm z-10">
                              <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-800" />
                              <span className="text-[9px] sm:text-[11px] font-bold text-amber-950 tabular-nums whitespace-nowrap">
                                {zoneDef.coinCost}💰
                              </span>
                            </div>
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-white/40" />
                          )}
                        </button>
                      );
                    }

                    const isChecker = (tile.x + tile.y) % 2 === 0;
                    const grassBg = isChecker ? groundPalette.meadow : groundPalette.meadowAlt;
                    const soilBg = tile.plot?.watered ? '#683f22' : '#8c5a34';

                    // Subtle cobblestone stepping path in front of market/kitchen
                    const isCobble =
                      (tile.x === 5 && tile.y === 1) ||
                      (tile.x === 4 && tile.y === 1) ||
                      (tile.x === 3 && tile.y === 1);

                    return (
                      <button
                        key={`${tile.x}-${tile.y}`}
                        type="button"
                        onClick={() => onTileClick(tile)}
                        className={`relative aspect-square rounded-xl flex items-center justify-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-amber-700 cursor-pointer touch-manipulation ${
                          isSelected
                            ? 'ring-2 sm:ring-3 ring-amber-300 ring-offset-1 shadow-md z-10 scale-[1.03]'
                            : canPlaceHere
                            ? 'ring-2 ring-emerald-200 hover:ring-amber-300 hover:scale-[1.03]'
                            : 'hover:brightness-105 active:scale-95'
                        }`}
                        style={{
                          backgroundColor: tile.kind === 'soil' ? soilBg : grassBg,
                          boxShadow:
                            tile.kind === 'soil'
                              ? 'inset 0 -3px 0 rgba(55, 32, 16, 0.55), inset 0 2px 5px rgba(0,0,0,0.2)'
                              : 'inset 0 -2px 0 rgba(0,0,0,0.08)',
                        }}
                        aria-label={`Клетка ${tile.x + 1},${tile.y + 1}`}
                      >
                        {/* Cobblestone path */}
                        {tile.kind === 'grass' && isCobble && (
                          <svg viewBox="0 0 36 36" className="w-full h-full opacity-55 pointer-events-none" aria-hidden="true">
                            <ellipse cx="11" cy="12" rx="4.5" ry="3" fill="#e7dec8" />
                            <ellipse cx="24" cy="14" rx="5" ry="3.2" fill="#dfd3b8" />
                            <ellipse cx="15" cy="24" rx="5.5" ry="3" fill="#dfd3b8" />
                            <ellipse cx="26" cy="25" rx="4" ry="2.6" fill="#e7dec8" />
                          </svg>
                        )}

                        {tile.kind === 'soil' && !tile.plot && (
                          <div className="w-[72%] h-[60%] flex flex-col justify-between opacity-35 pointer-events-none">
                            <div className="h-[2.5px] rounded-full bg-amber-950" />
                            <div className="h-[2.5px] rounded-full bg-amber-950" />
                            <div className="h-[2.5px] rounded-full bg-amber-950" />
                          </div>
                        )}

                        {tile.kind === 'soil' && tile.plot && (
                          <>
                            <CropStageSprite
                              cropId={tile.plot.cropId}
                              progress={cropProgress}
                            />
                            {tile.plot.watered && !isCropReady && (
                              <span className="absolute top-0.5 right-0.5 text-sky-300 drop-shadow pointer-events-none">
                                <Droplets className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              </span>
                            )}
                            {!isCropReady && (
                              <div className="absolute bottom-1 left-1.5 right-1.5 h-1 rounded-full bg-black/30 overflow-hidden pointer-events-none">
                                <div
                                  className="h-full bg-lime-300 transition-all duration-300"
                                  style={{ width: `${Math.round(cropProgress * 100)}%` }}
                                />
                              </div>
                            )}
                            {isCropReady && (
                              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border border-white shadow-sm pointer-events-none" />
                            )}
                          </>
                        )}

                        {tile.kind === 'building' && tile.building && (
                          <BuildingSprite
                            type={tile.building}
                            isNight={isNight}
                            coop={coop}
                            barn={barn}
                            kitchen={kitchen}
                            dairy={dairy}
                            now={now}
                          />
                        )}

                        {tile.kind === 'decor' && tile.decorId && (
                          <DecorWorldSprite
                            id={tile.decorId}
                            season={season}
                            isNight={isNight}
                          />
                        )}

                        {tile.kind === 'grass' &&
                          !isCobble &&
                          !canPlaceHere &&
                          (tile.x * 7 + tile.y * 13) % 4 === 0 && (
                            <svg
                              viewBox="0 0 24 24"
                              className="w-4 h-4 opacity-65 pointer-events-none"
                              aria-hidden="true"
                            >
                              <circle
                                cx="9"
                                cy="13"
                                r="1.9"
                                fill={season === 'winter' ? '#ffffff' : '#fef08a'}
                              />
                              <circle
                                cx="15"
                                cy="9"
                                r="1.6"
                                fill={season === 'autumn' ? '#fb923c' : '#fbcfe8'}
                              />
                            </svg>
                          )}

                        {canPlaceHere && (
                          <span className="w-3 h-3 rounded-full bg-emerald-600/50 border border-white" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Walking Farmer Overlay */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenSkinPicker();
                  }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-[64%] transition-all duration-300 ease-out cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-amber-500 rounded-full"
                  style={{
                    left: `${farmerLeftPct}%`,
                    top: `${farmerTopPct}%`,
                  }}
                  title="Нажмите, чтобы сменить скин персонажа"
                  aria-label="Ваш фермер (нажмите, чтобы выбрать скин)"
                >
                  <FarmerSprite
                    skinId={skinId}
                    facing={playerFacing}
                    isWalking={isWalking}
                    className={
                      zoomed
                        ? 'w-12 h-14'
                        : 'w-9 h-10 sm:w-12 sm:h-14'
                    }
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
