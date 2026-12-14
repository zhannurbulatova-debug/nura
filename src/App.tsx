import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActiveQuest,
  CropId,
  DecorId,
  FarmTile,
  FarmerSkinId,
  FloatingToast,
  GameState,
  ItemId,
  PlacementMode,
  QuestActionType,
  Season,
  WorkshopType,
  ZoneId,
} from './types/farm';
import {
  CROPS,
  DECORATIONS,
  GRID_COLS,
  GRID_ROWS,
  ITEMS,
  NEIGHBOR_STORIES,
  RECIPES,
  SEASON_LABELS,
  TUTORIAL_QUESTS,
  ZONES,
  createInitialGameState,
  generateCustomerOrder,
  generateDynamicQuest,
  getXpForCurrentLevelBase,
  getXpForNextLevel,
} from './data/farmData';
import { soundEngine } from './utils/sound';
import { FarmBoard } from './components/FarmBoard';
import { ContextualBar } from './components/ContextualBar';
import { MarketModal } from './components/MarketModal';
import { WorkshopModal } from './components/WorkshopModal';
import { BuildDecorModal } from './components/BuildDecorModal';
import { NeighborsModal } from './components/NeighborsModal';
import { QuestsPanel } from './components/QuestsPanel';
import { SkinModal } from './components/SkinModal';
import { MobileControls } from './components/MobileControls';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  ChefHat,
  Compass,
  Moon,
  Music,
  Shirt,
  ShoppingBag,
  Sun,
  Sunrise,
  Sunset,
  Trees,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';

const SAVE_KEY = 'solnechnaya_usadba_save_v1';

function loadSavedState(): GameState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createInitialGameState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || !Array.isArray(parsed.tiles) || typeof parsed.coins !== 'number') {
      return createInitialGameState();
    }
    const base = createInitialGameState();
    return {
      ...base,
      ...parsed,
      playerPos: parsed.playerPos ?? base.playerPos,
      playerFacing: parsed.playerFacing ?? base.playerFacing,
      skinId: parsed.skinId ?? base.skinId,
    };
  } catch {
    return createInitialGameState();
  }
}

function getTimeLabel(t: number): { label: string; icon: 'sunrise' | 'sun' | 'sunset' | 'moon' } {
  if (t >= 0.2 && t < 0.42) return { label: 'Утро', icon: 'sunrise' };
  if (t >= 0.42 && t < 0.72) return { label: 'День', icon: 'sun' };
  if (t >= 0.72 && t < 0.84) return { label: 'Закат', icon: 'sunset' };
  return { label: 'Ночь', icon: 'moon' };
}

export default function App() {
  const [game, setGame] = useState<GameState>(() => loadSavedState());
  const [now, setNow] = useState<number>(() => Date.now());
  const [selectedCoords, setSelectedCoords] = useState<{ x: number; y: number } | null>(null);
  const [selectedLockedZone, setSelectedLockedZone] = useState<ZoneId | null>(null);
  const [placementMode, setPlacementMode] = useState<PlacementMode | null>(null);
  const [marketOpen, setMarketOpen] = useState(false);
  const [activeWorkshop, setActiveWorkshop] = useState<WorkshopType | null>(null);
  const [buildModalOpen, setBuildModalOpen] = useState(false);
  const [neighborsOpen, setNeighborsOpen] = useState(false);
  const [mobileQuestsOpen, setMobileQuestsOpen] = useState(false);
  const [skinModalOpen, setSkinModalOpen] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [toasts, setToasts] = useState<FloatingToast[]>([]);
  const walkTimerRef = React.useRef<number | null>(null);

  const pushToast = useCallback(
    (text: string, tone: FloatingToast['tone'] = 'info') => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2200);
    },
    []
  );

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(game));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [game]);

  // Sync music engine on toggle
  useEffect(() => {
    soundEngine.setMusic(game.musicEnabled);
    return () => {
      soundEngine.setMusic(false);
    };
  }, [game.musicEnabled]);

  // Gentle real-time tick for crops, animals, workshops, and day/night cycle
  useEffect(() => {
    const timer = window.setInterval(() => {
      const tickNow = Date.now();
      setNow(tickNow);

      setGame((prev) => {
        let changed = false;
        let nextCoop = prev.coop;
        let nextBarn = prev.barn;

        if (
          prev.coop.status === 'producing' &&
          tickNow >= prev.coop.startedAt + prev.coop.durationMs
        ) {
          nextCoop = { ...prev.coop, status: 'ready' };
          changed = true;
        }

        if (
          prev.barn.status === 'producing' &&
          tickNow >= prev.barn.startedAt + prev.barn.durationMs
        ) {
          nextBarn = { ...prev.barn, status: 'ready' };
          changed = true;
        }

        // Advance day/night softly (~4.5 minutes per full day)
        let nextTime = prev.timeOfDay + 0.0018;
        let nextDay = prev.dayCount;
        if (nextTime >= 1) {
          nextTime = nextTime - 1;
          nextDay += 1;
        }
        changed = true;

        return changed
          ? {
              ...prev,
              coop: nextCoop,
              barn: nextBarn,
              timeOfDay: nextTime,
              dayCount: nextDay,
            }
          : prev;
      });
    }, 500);

    return () => window.clearInterval(timer);
  }, []);

  // Esc cancels placement mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && placementMode) {
        setPlacementMode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [placementMode]);

  const triggerWalkAnimation = useCallback(() => {
    setIsWalking(true);
    if (walkTimerRef.current !== null) {
      window.clearTimeout(walkTimerRef.current);
    }
    walkTimerRef.current = window.setTimeout(() => {
      setIsWalking(false);
      walkTimerRef.current = null;
    }, 300);
  }, []);

  const walkToCoords = useCallback(
    (x: number, y: number) => {
      setGame((prev) => {
        if (prev.playerPos.x === x && prev.playerPos.y === y) return prev;
        const nextFacing =
          x < prev.playerPos.x
            ? 'left'
            : x > prev.playerPos.x
            ? 'right'
            : prev.playerFacing;
        return {
          ...prev,
          playerPos: { x, y },
          playerFacing: nextFacing,
        };
      });
      triggerWalkAnimation();
    },
    [triggerWalkAnimation]
  );

  const moveFarmerBy = useCallback(
    (dx: number, dy: number) => {
      const nextX = Math.max(0, Math.min(GRID_COLS - 1, game.playerPos.x + dx));
      const nextY = Math.max(0, Math.min(GRID_ROWS - 1, game.playerPos.y + dy));
      if (nextX === game.playerPos.x && nextY === game.playerPos.y) {
        if (dx !== 0) {
          setGame((prev) => ({
            ...prev,
            playerFacing: dx < 0 ? 'left' : 'right',
          }));
        }
        return;
      }

      const targetTile = game.tiles.find((t) => t.x === nextX && t.y === nextY);
      if (!targetTile) return;

      if (!game.unlockedZones.includes(targetTile.zone)) {
        setSelectedCoords(null);
        setSelectedLockedZone(targetTile.zone);
        soundEngine.playClick(game.soundEnabled);
        return;
      }

      setSelectedLockedZone(null);
      walkToCoords(nextX, nextY);
      setSelectedCoords({ x: nextX, y: nextY });
      soundEngine.playClick(game.soundEnabled);
    },
    [game.playerPos.x, game.playerPos.y, game.soundEnabled, game.tiles, game.unlockedZones, walkToCoords]
  );

  // Helper to apply XP & level up
  const applyXpAndQuests = (
    prev: GameState,
    xpDelta: number,
    actionType?: QuestActionType,
    targetItem?: ItemId,
    amount = 1
  ): GameState => {
    let xp = prev.xp + xpDelta;
    let level = prev.level;
    while (xp >= getXpForNextLevel(level)) {
      level += 1;
    }

    const activeQuests: ActiveQuest[] = prev.activeQuests.map((q) => {
      if (q.completed || !actionType) return q;
      const matchesAction =
        q.def.actionType === actionType ||
        (q.def.actionType === 'expand_or_upgrade' &&
          (actionType === 'place_decor' || actionType === 'expand_or_upgrade'));
      const matchesItem = !q.def.targetItem || q.def.targetItem === targetItem;

      if (matchesAction && matchesItem) {
        const nextProgress = Math.min(q.def.targetCount, q.progress + amount);
        return {
          ...q,
          progress: nextProgress,
          completed: nextProgress >= q.def.targetCount,
        };
      }
      return q;
    });

    return {
      ...prev,
      xp,
      level,
      activeQuests,
    };
  };

  const selectedTile = useMemo(() => {
    if (!selectedCoords) return null;
    return (
      game.tiles.find(
        (t) => t.x === selectedCoords.x && t.y === selectedCoords.y
      ) ?? null
    );
  }, [game.tiles, selectedCoords]);

  const currentPlayerTile = useMemo(() => {
    return (
      game.tiles.find(
        (t) => t.x === game.playerPos.x && t.y === game.playerPos.y
      ) ?? null
    );
  }, [game.tiles, game.playerPos.x, game.playerPos.y]);

  const handleTileClick = (tile: FarmTile) => {
    setSelectedLockedZone(null);
    walkToCoords(tile.x, tile.y);

    // Handle active placement / move decor mode
    if (placementMode) {
      if (tile.kind !== 'grass') {
        pushToast('Выберите свободную зелёную клетку луга', 'info');
        return;
      }

      const decorDef = DECORATIONS[placementMode.decorId];
      if (placementMode.mode === 'buy_decor') {
        const storedCount = game.decorInventory[placementMode.decorId] ?? 0;
        const useFromStorage = storedCount > 0;

        if (
          !useFromStorage &&
          (game.coins < decorDef.price || game.wood < decorDef.woodCost)
        ) {
          pushToast('Недостаточно монет или досок', 'info');
          setPlacementMode(null);
          return;
        }

        soundEngine.playPlant(game.soundEnabled);
        setGame((prev) => {
          const fromInv = (prev.decorInventory[placementMode.decorId] ?? 0) > 0;
          const nextTiles = prev.tiles.map((t) =>
            t.x === tile.x && t.y === tile.y
              ? { ...t, kind: 'decor' as const, decorId: placementMode.decorId }
              : t
          );
          const updated: GameState = {
            ...prev,
            coins: fromInv ? prev.coins : prev.coins - decorDef.price,
            wood: fromInv ? prev.wood : prev.wood - decorDef.woodCost,
            decorInventory: fromInv
              ? {
                  ...prev.decorInventory,
                  [placementMode.decorId]: prev.decorInventory[placementMode.decorId] - 1,
                }
              : prev.decorInventory,
            tiles: nextTiles,
          };
          return applyXpAndQuests(updated, 8, 'place_decor');
        });
        pushToast(`Установлено: ${decorDef.name}`, 'harvest');
        setPlacementMode(null);
        setSelectedCoords({ x: tile.x, y: tile.y });
        return;
      }

      if (placementMode.mode === 'move_decor' && placementMode.fromTile) {
        const from = placementMode.fromTile;
        soundEngine.playClick(game.soundEnabled);
        setGame((prev) => ({
          ...prev,
          tiles: prev.tiles.map((t) => {
            if (t.x === from.x && t.y === from.y) {
              return { ...t, kind: 'grass', decorId: undefined };
            }
            if (t.x === tile.x && t.y === tile.y) {
              return { ...t, kind: 'decor', decorId: placementMode.decorId };
            }
            return t;
          }),
        }));
        pushToast('Украшение переставлено', 'info');
        setPlacementMode(null);
        setSelectedCoords({ x: tile.x, y: tile.y });
        return;
      }
    }

    // One-tap harvest if clicking a ready crop!
    if (tile.kind === 'soil' && tile.plot) {
      const ready = now >= tile.plot.plantedAt + tile.plot.durationMs;
      if (ready) {
        handleHarvestPlot(tile.x, tile.y);
        return;
      }
    }

    soundEngine.playClick(game.soundEnabled);
    setSelectedCoords({ x: tile.x, y: tile.y });
  };

  const handlePlantCrop = (x: number, y: number, cropId: CropId) => {
    const crop = CROPS[cropId];
    if (game.coins < crop.seedPrice) {
      pushToast('Недостаточно монет для покупки семян', 'info');
      return;
    }

    soundEngine.playPlant(game.soundEnabled);
    const plantNow = Date.now();
    setGame((prev) => {
      const nextTiles = prev.tiles.map((t) =>
        t.x === x && t.y === y
          ? {
              ...t,
              plot: {
                cropId,
                plantedAt: plantNow,
                durationMs: crop.growSeconds * 1000,
                watered: false,
              },
            }
          : t
      );
      const updated: GameState = {
        ...prev,
        coins: prev.coins - crop.seedPrice,
        tiles: nextTiles,
      };
      return applyXpAndQuests(updated, 2, 'plant_any', cropId, 1);
    });
  };

  const handleWaterPlot = (x: number, y: number) => {
    soundEngine.playWater(game.soundEnabled);
    const waterNow = Date.now();
    setGame((prev) => {
      const nextTiles = prev.tiles.map((t) => {
        if (t.x !== x || t.y !== y || !t.plot || t.plot.watered) return t;
        const elapsed = Math.max(0, waterNow - t.plot.plantedAt);
        const remaining = Math.max(2000, t.plot.durationMs - elapsed);
        const newDuration = elapsed + Math.round(remaining * 0.6);
        return {
          ...t,
          plot: {
            ...t.plot,
            watered: true,
            durationMs: newDuration,
          },
        };
      });
      return applyXpAndQuests(
        { ...prev, tiles: nextTiles },
        3,
        'water_any',
        undefined,
        1
      );
    });
    pushToast('Грядка полита! Рост ускорен', 'info');
  };

  const handleHarvestPlot = (x: number, y: number) => {
    const tile = game.tiles.find((t) => t.x === x && t.y === y);
    if (!tile || !tile.plot) return;

    const crop = CROPS[tile.plot.cropId];
    const bonus = tile.plot.watered && Math.random() < 0.35 ? 1 : 0;
    const totalYield = crop.harvestYield + bonus;

    soundEngine.playHarvest(game.soundEnabled);
    setGame((prev) => {
      const prevLevel = prev.level;
      const nextTiles = prev.tiles.map((t) =>
        t.x === x && t.y === y ? { ...t, plot: undefined } : t
      );
      const nextInv = {
        ...prev.inventory,
        [crop.id]: (prev.inventory[crop.id] ?? 0) + totalYield,
      };
      const nextState = applyXpAndQuests(
        {
          ...prev,
          tiles: nextTiles,
          inventory: nextInv,
          stats: {
            ...prev.stats,
            cropsHarvested: prev.stats.cropsHarvested + totalYield,
          },
        },
        crop.xpReward,
        'harvest_crop',
        crop.id,
        1
      );

      if (nextState.level > prevLevel) {
        soundEngine.playQuest(prev.soundEnabled);
        pushToast(`Новый уровень ${nextState.level}! Открыты новинки`, 'xp');
      }
      return nextState;
    });

    pushToast(
      `+${totalYield} ${crop.name}${bonus ? ' (бонус за полив!)' : ''}`,
      'harvest'
    );
  };

  const handleFeedAnimals = (type: 'coop' | 'barn') => {
    soundEngine.playAnimal(type, game.soundEnabled);
    const feedNow = Date.now();
    setGame((prev) => {
      const current = prev[type];
      if (current.status !== 'hungry') return prev;
      const baseMs = type === 'coop' ? 18000 : 25000;
      const speedFactor = 1 - (current.level - 1) * 0.12;
      const updated = {
        ...prev,
        [type]: {
          ...current,
          status: 'producing' as const,
          startedAt: feedNow,
          durationMs: Math.round(baseMs * speedFactor),
        },
      };
      return applyXpAndQuests(updated, 4, 'feed_animals', undefined, 1);
    });
    pushToast(
      type === 'coop' ? 'Курочки клюют зерно!' : 'Корова ест свежее сено!',
      'info'
    );
  };

  const handleCollectAnimals = (type: 'coop' | 'barn') => {
    const group = game[type];
    if (group.status !== 'ready') return;

    const itemId: ItemId = type === 'coop' ? 'egg' : 'milk';
    const qty = type === 'coop' ? group.level + 1 : group.level;

    soundEngine.playHarvest(game.soundEnabled);
    setGame((prev) => {
      const updated: GameState = {
        ...prev,
        [type]: {
          ...prev[type],
          status: 'hungry' as const,
          startedAt: 0,
        },
        inventory: {
          ...prev.inventory,
          [itemId]: (prev.inventory[itemId] ?? 0) + qty,
        },
      };
      return applyXpAndQuests(updated, 10 * qty, 'collect_animal', itemId, 1);
    });
    pushToast(`+${qty} ${ITEMS[itemId].name}`, 'harvest');
  };

  const handleStartCraft = (workshop: WorkshopType, recipeId: ItemId) => {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;

    const ws = game[workshop];
    if (ws.slots.length >= ws.level) {
      pushToast('Все места в мастерской заняты', 'info');
      return;
    }

    const entries = Object.entries(recipe.ingredients) as [ItemId, number][];
    const hasAll = entries.every(([id, need]) => (game.inventory[id] ?? 0) >= need);
    if (!hasAll) {
      pushToast('Не хватает продуктов для рецепта', 'info');
      return;
    }

    soundEngine.playCraft(game.soundEnabled);
    const speedFactor = 1 - (ws.level - 1) * 0.15;
    const durationMs = Math.round(recipe.craftSeconds * 1000 * speedFactor);

    setGame((prev) => {
      const nextInv = { ...prev.inventory };
      for (const [id, need] of entries) {
        nextInv[id] = Math.max(0, (nextInv[id] ?? 0) - need);
      }
      const nextSlot = {
        id: `slot_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        recipeId,
        startedAt: Date.now(),
        durationMs,
      };
      return {
        ...prev,
        inventory: nextInv,
        [workshop]: {
          ...prev[workshop],
          slots: [...prev[workshop].slots, nextSlot],
        },
      };
    });
    pushToast(`Началось приготовление: ${recipe.name}`, 'info');
  };

  const handleCollectCraft = (workshop: WorkshopType, slotId: string) => {
    const ws = game[workshop];
    const slot = ws.slots.find((s) => s.id === slotId);
    if (!slot) return;

    const recipe = RECIPES.find((r) => r.id === slot.recipeId);
    const xpReward = recipe?.xpReward ?? 15;

    soundEngine.playHarvest(game.soundEnabled);
    setGame((prev) => {
      const updated: GameState = {
        ...prev,
        [workshop]: {
          ...prev[workshop],
          slots: prev[workshop].slots.filter((s) => s.id !== slotId),
        },
        inventory: {
          ...prev.inventory,
          [slot.recipeId]: (prev.inventory[slot.recipeId] ?? 0) + 1,
        },
        stats: {
          ...prev.stats,
          goodsCrafted: prev.stats.goodsCrafted + 1,
        },
      };
      return applyXpAndQuests(updated, xpReward, 'craft_any', slot.recipeId, 1);
    });
    pushToast(`Готово: ${ITEMS[slot.recipeId].name}!`, 'harvest');
  };

  const handleSellItem = (itemId: ItemId, qty: number) => {
    const have = game.inventory[itemId] ?? 0;
    const sellQty = Math.min(have, qty);
    if (sellQty <= 0) return;

    const earned = ITEMS[itemId].sellPrice * sellQty;
    soundEngine.playCoin(game.soundEnabled);
    setGame((prev) => {
      const updated: GameState = {
        ...prev,
        coins: prev.coins + earned,
        inventory: {
          ...prev.inventory,
          [itemId]: Math.max(0, (prev.inventory[itemId] ?? 0) - sellQty),
        },
        stats: {
          ...prev.stats,
          coinsEarned: prev.stats.coinsEarned + earned,
        },
      };
      return applyXpAndQuests(updated, 3, 'sell_market', itemId, 1);
    });
    pushToast(`+${earned}💰 за ${ITEMS[itemId].name}`, 'coin');
  };

  const handleCompleteOrder = (orderId: string) => {
    const order = game.orders.find((o) => o.id === orderId);
    if (!order) return;

    const entries = Object.entries(order.items) as [ItemId, number][];
    const canFulfill = entries.every(
      ([id, need]) => (game.inventory[id] ?? 0) >= need
    );
    if (!canFulfill) return;

    soundEngine.playCoin(game.soundEnabled);
    setGame((prev) => {
      const nextInv = { ...prev.inventory };
      for (const [id, need] of entries) {
        nextInv[id] = Math.max(0, (nextInv[id] ?? 0) - need);
      }
      const nextOrders = prev.orders.map((o) =>
        o.id === orderId
          ? generateCustomerOrder(prev.level, prev.stats.ordersCompleted + 3)
          : o
      );

      let updated: GameState = {
        ...prev,
        coins: prev.coins + order.coinReward,
        wood: prev.wood + order.woodReward,
        inventory: nextInv,
        orders: nextOrders,
        stats: {
          ...prev.stats,
          ordersCompleted: prev.stats.ordersCompleted + 1,
          coinsEarned: prev.stats.coinsEarned + order.coinReward,
        },
      };
      updated = applyXpAndQuests(updated, order.xpReward, 'complete_order', undefined, 1);
      // Also count as market sale for tutorial quest!
      updated = applyXpAndQuests(updated, 0, 'sell_market', undefined, 1);
      return updated;
    });
    pushToast(
      `Заказ выполнен! +${order.coinReward}💰 и +${order.woodReward}🪵`,
      'coin'
    );
  };

  const handleRefreshOrder = (orderId: string) => {
    soundEngine.playClick(game.soundEnabled);
    setGame((prev) => ({
      ...prev,
      orders: prev.orders.map((o, idx) =>
        o.id === orderId
          ? generateCustomerOrder(prev.level, prev.questCounter + idx + 5)
          : o
      ),
      questCounter: prev.questCounter + 1,
    }));
  };

  const handleUnlockZone = (zoneId: ZoneId) => {
    if (game.unlockedZones.includes(zoneId)) return;
    const zone = ZONES[zoneId];
    if (
      game.level < zone.unlockLevel ||
      game.coins < zone.coinCost ||
      game.wood < zone.woodCost
    ) {
      pushToast('Недостаточно ресурсов или уровня', 'info');
      return;
    }

    soundEngine.playQuest(game.soundEnabled);
    setGame((prev) => {
      const updated: GameState = {
        ...prev,
        coins: prev.coins - zone.coinCost,
        wood: prev.wood - zone.woodCost,
        unlockedZones: [...prev.unlockedZones, zoneId],
      };
      return applyXpAndQuests(updated, 35, 'expand_or_upgrade', undefined, 1);
    });
    setSelectedLockedZone(null);
    setBuildModalOpen(false);
    pushToast(`Открыта новая зона: ${zone.name}!`, 'harvest');
  };

  const handleUpgradeBuilding = (type: 'coop' | 'barn' | 'kitchen' | 'dairy') => {
    const currentLv = game[type].level;
    if (currentLv >= 3) return;
    const costs: Record<typeof type, { c: number[]; w: number[] }> = {
      coop: { c: [85, 175], w: [2, 4] },
      barn: { c: [110, 210], w: [2, 4] },
      kitchen: { c: [115, 220], w: [2, 4] },
      dairy: { c: [125, 240], w: [2, 4] },
    };
    const cCost = costs[type].c[currentLv - 1];
    const wCost = costs[type].w[currentLv - 1];

    if (game.coins < cCost || game.wood < wCost) {
      pushToast('Недостаточно монет или досок', 'info');
      return;
    }

    soundEngine.playQuest(game.soundEnabled);
    setGame((prev) => {
      const updated: GameState = {
        ...prev,
        coins: prev.coins - cCost,
        wood: prev.wood - wCost,
        [type]: {
          ...prev[type],
          level: prev[type].level + 1,
        },
      };
      return applyXpAndQuests(updated, 30, 'expand_or_upgrade', undefined, 1);
    });
    pushToast(`Постройка улучшена до ${currentLv + 1} ур.!`, 'xp');
  };

  const handleStartPlaceDecor = (decorId: DecorId, fromInventory: boolean) => {
    const def = DECORATIONS[decorId];
    if (
      !fromInventory &&
      (game.coins < def.price || game.wood < def.woodCost)
    ) {
      pushToast('Недостаточно монет или досок', 'info');
      return;
    }
    setBuildModalOpen(false);
    setSelectedCoords(null);
    setPlacementMode({
      mode: 'buy_decor',
      decorId,
    });
  };

  const handleMoveDecor = (x: number, y: number) => {
    const tile = game.tiles.find((t) => t.x === x && t.y === y);
    if (!tile || tile.kind !== 'decor' || !tile.decorId) return;
    setSelectedCoords(null);
    setPlacementMode({
      mode: 'move_decor',
      decorId: tile.decorId,
      fromTile: { x, y },
    });
  };

  const handleStoreDecor = (x: number, y: number) => {
    const tile = game.tiles.find((t) => t.x === x && t.y === y);
    if (!tile || tile.kind !== 'decor' || !tile.decorId) return;
    const dId = tile.decorId;

    soundEngine.playClick(game.soundEnabled);
    setGame((prev) => ({
      ...prev,
      tiles: prev.tiles.map((t) =>
        t.x === x && t.y === y
          ? { ...t, kind: 'grass', decorId: undefined }
          : t
      ),
      decorInventory: {
        ...prev.decorInventory,
        [dId]: (prev.decorInventory[dId] ?? 0) + 1,
      },
    }));
    setSelectedCoords(null);
    pushToast('Украшение убрано на склад', 'info');
  };

  const handleClaimQuest = (questId: string) => {
    const quest = game.activeQuests.find((q) => q.def.id === questId);
    if (!quest || !quest.completed) return;

    soundEngine.playQuest(game.soundEnabled);
    setGame((prev) => {
      const prevLevel = prev.level;
      let nextCompletedTut = prev.completedTutorialIds;
      let replacementQuest: ActiveQuest | null = null;
      let nextCounter = prev.questCounter;

      if (quest.def.isTutorial) {
        nextCompletedTut = [...prev.completedTutorialIds, quest.def.id];
        const nextTut = TUTORIAL_QUESTS.find(
          (tq) => !nextCompletedTut.includes(tq.id)
        );
        if (nextTut) {
          replacementQuest = { def: nextTut, progress: 0, completed: false };
        } else {
          replacementQuest = {
            def: generateDynamicQuest(prev.level, nextCounter),
            progress: 0,
            completed: false,
          };
          nextCounter += 1;
        }
      } else {
        replacementQuest = {
          def: generateDynamicQuest(prev.level, nextCounter),
          progress: 0,
          completed: false,
        };
        nextCounter += 1;
      }

      const remaining = prev.activeQuests.filter((q) => q.def.id !== questId);
      const nextQuests = replacementQuest
        ? [...remaining, replacementQuest]
        : remaining;

      const afterCoins: GameState = {
        ...prev,
        coins: prev.coins + quest.def.coinReward,
        wood: prev.wood + quest.def.woodReward,
        activeQuests: nextQuests,
        completedTutorialIds: nextCompletedTut,
        questCounter: nextCounter,
      };
      const withXp = applyXpAndQuests(afterCoins, quest.def.xpReward);
      if (withXp.level > prevLevel) {
        pushToast(`Новый уровень ${withXp.level}!`, 'xp');
      }
      return withXp;
    });

    pushToast(
      `Задание выполнено! +${quest.def.coinReward}💰 · +${quest.def.woodReward}🪵`,
      'coin'
    );
  };

  const handleClaimNeighborGift = (neighborId: string) => {
    const story = NEIGHBOR_STORIES.find((s) => s.id === neighborId);
    if (!story || game.claimedNeighborIds.includes(neighborId)) return;

    soundEngine.playQuest(game.soundEnabled);
    setGame((prev) => {
      const nextInv = { ...prev.inventory };
      for (const [id, qty] of Object.entries(story.giftItems ?? {}) as [
        ItemId,
        number,
      ][]) {
        nextInv[id] = (nextInv[id] ?? 0) + qty;
      }
      return {
        ...prev,
        coins: prev.coins + story.giftCoins,
        wood: prev.wood + story.giftWood,
        inventory: nextInv,
        claimedNeighborIds: [...prev.claimedNeighborIds, neighborId],
      };
    });
    pushToast(`Подарок от ${story.name}: +${story.giftCoins}💰`, 'coin');
  };

  const handleChangeSeason = (season: Season) => {
    soundEngine.playClick(game.soundEnabled);
    setGame((prev) => ({ ...prev, season }));
  };

  const handleSetTimeOfDay = (timeOfDay: number) => {
    soundEngine.playClick(game.soundEnabled);
    setGame((prev) => ({ ...prev, timeOfDay }));
  };

  const handleSelectSkin = (skinId: FarmerSkinId) => {
    soundEngine.playClick(game.soundEnabled);
    setGame((prev) => ({ ...prev, skinId }));
    pushToast('Образ персонажа обновлён!', 'info');
  };

  const handleQuickInteract = useCallback(() => {
    const tile = currentPlayerTile;
    if (!tile) return;
    setSelectedLockedZone(null);
    setSelectedCoords({ x: tile.x, y: tile.y });

    if (tile.kind === 'soil') {
      if (tile.plot) {
        const ready = now >= tile.plot.plantedAt + tile.plot.durationMs;
        if (ready) {
          handleHarvestPlot(tile.x, tile.y);
          return;
        }
        if (!tile.plot.watered) {
          handleWaterPlot(tile.x, tile.y);
          return;
        }
      }
      soundEngine.playClick(game.soundEnabled);
      return;
    }

    if (tile.kind === 'building' && tile.building) {
      const b = tile.building;
      if (b === 'coop' || b === 'barn') {
        const grp = game[b];
        if (grp.status === 'hungry') {
          handleFeedAnimals(b);
          return;
        }
        if (grp.status === 'ready') {
          handleCollectAnimals(b);
          return;
        }
      } else if (b === 'kitchen' || b === 'dairy') {
        setActiveWorkshop(b);
        return;
      } else if (b === 'market') {
        setMarketOpen(true);
        return;
      }
    }

    soundEngine.playClick(game.soundEnabled);
  }, [currentPlayerTile, game, now]);

  // Keyboard walking (WASD / Arrow keys) & Space/E interaction for desktop
  useEffect(() => {
    const anyModalOpen =
      marketOpen ||
      activeWorkshop !== null ||
      buildModalOpen ||
      neighborsOpen ||
      mobileQuestsOpen ||
      skinModalOpen;
    if (anyModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
        case 'ц':
        case 'Ц':
          e.preventDefault();
          moveFarmerBy(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
        case 'ы':
        case 'Ы':
          e.preventDefault();
          moveFarmerBy(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
        case 'ф':
        case 'Ф':
          e.preventDefault();
          moveFarmerBy(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
        case 'в':
        case 'В':
          e.preventDefault();
          moveFarmerBy(1, 0);
          break;
        case ' ':
        case 'e':
        case 'E':
        case 'у':
        case 'У':
          e.preventDefault();
          handleQuickInteract();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeWorkshop,
    buildModalOpen,
    handleQuickInteract,
    marketOpen,
    mobileQuestsOpen,
    moveFarmerBy,
    neighborsOpen,
    skinModalOpen,
  ]);

  // Level XP bar calculations
  const currBase = getXpForCurrentLevelBase(game.level);
  const nextReq = getXpForNextLevel(game.level);
  const xpPct = Math.min(
    100,
    Math.max(0, Math.round(((game.xp - currBase) / (nextReq - currBase)) * 100))
  );

  const timeMeta = getTimeLabel(game.timeOfDay);
  const completedQuestsCount = game.activeQuests.filter((q) => q.completed).length;
  const unclaimedNeighborsCount = NEIGHBOR_STORIES.filter(
    (s) => game.level >= s.unlockLevel && !game.claimedNeighborIds.includes(s.id)
  ).length;

  const bgGradient =
    game.timeOfDay >= 0.84 || game.timeOfDay < 0.2
      ? 'linear-gradient(180deg, #e7dfd6 0%, #dcd2c8 100%)'
      : game.timeOfDay >= 0.72
      ? 'linear-gradient(180deg, #fae8d4 0%, #f3dfc8 100%)'
      : 'linear-gradient(180deg, #fbf5e8 0%, #f2e6cf 100%)';

  return (
    <div
      className="min-h-[100dvh] flex flex-col text-stone-900 select-none transition-colors duration-1000"
      style={{ background: bgGradient }}
    >
      <OfflineIndicator />

      {/* Compact PWA-Aware Top HUD */}
      <header className="sticky top-0 z-30 bg-[#fffaf0]/92 backdrop-blur-md border-b border-[#e5d5b7] px-3 sm:px-6 pt-[calc(0.55rem+env(safe-area-inset-top))] pb-2">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand + Day/Season */}
          <div className="flex items-center gap-2.5 min-w-0">
            <h1 className="font-display text-base sm:text-xl font-bold text-stone-900 whitespace-nowrap truncate">
              Солнечная Усадьба
            </h1>
            <div className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-stone-600 whitespace-nowrap">
              {timeMeta.icon === 'sunrise' && <Sunrise className="w-3.5 h-3.5 text-amber-600" />}
              {timeMeta.icon === 'sun' && <Sun className="w-3.5 h-3.5 text-amber-500" />}
              {timeMeta.icon === 'sunset' && <Sunset className="w-3.5 h-3.5 text-orange-600" />}
              {timeMeta.icon === 'moon' && <Moon className="w-3.5 h-3.5 text-indigo-600" />}
              <span>День {game.dayCount}</span>
              <span aria-hidden="true">·</span>
              <span>{timeMeta.label}</span>
              <span aria-hidden="true">·</span>
              <span>{SEASON_LABELS[game.season].name}</span>
            </div>
          </div>

          {/* Resources, Level, Install & Audio */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold tabular-nums">
              <span className="bg-amber-100/90 border border-amber-300/80 px-2 sm:px-2.5 py-1 rounded-xl text-amber-950 whitespace-nowrap">
                {game.coins}💰
              </span>
              <span className="bg-stone-100 border border-stone-300/80 px-2 sm:px-2.5 py-1 rounded-xl text-stone-800 whitespace-nowrap">
                {game.wood}🪵
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs font-bold text-emerald-800 tabular-nums whitespace-nowrap">
                Ур. {game.level}
              </span>
              <div className="w-20 h-2 bg-stone-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>

            <PWAInstallButton />

            {/* Skin & Audio Toggles */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSkinModalOpen(true)}
                className="hidden sm:flex min-h-[38px] px-2.5 items-center gap-1.5 rounded-xl bg-[#f3ead8] text-stone-800 hover:bg-[#eadcc4] text-xs font-bold transition-colors cursor-pointer"
                title="Выбрать скин персонажа"
              >
                <Shirt className="w-4 h-4 text-amber-700" />
                <span>Скин</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setGame((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
                }
                className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl transition-colors cursor-pointer touch-manipulation ${
                  game.soundEnabled
                    ? 'bg-[#f3ead8] text-stone-800 hover:bg-[#eadcc4]'
                    : 'bg-stone-100 text-stone-400'
                }`}
                aria-label={game.soundEnabled ? 'Выключить звуки' : 'Включить звуки'}
                title={game.soundEnabled ? 'Звуки включены' : 'Звуки выключены'}
              >
                {game.soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setGame((p) => ({ ...p, musicEnabled: !p.musicEnabled }))
                }
                className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl transition-colors cursor-pointer touch-manipulation ${
                  game.musicEnabled
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#f3ead8] text-stone-600 hover:bg-[#eadcc4]'
                }`}
                aria-label={game.musicEnabled ? 'Выключить музыку' : 'Включить уютную музыку'}
                title={game.musicEnabled ? 'Музыка играет' : 'Включить тихую музыку'}
              >
                <Music className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Compact Mobile Level & Time Strip */}
        <div className="sm:hidden max-w-[1280px] mx-auto mt-1.5 flex items-center justify-between gap-3 text-[11px] font-bold text-stone-600">
          <div className="flex items-center gap-1.5">
            {timeMeta.icon === 'sunrise' && <Sunrise className="w-3 h-3 text-amber-600" />}
            {timeMeta.icon === 'sun' && <Sun className="w-3 h-3 text-amber-500" />}
            {timeMeta.icon === 'sunset' && <Sunset className="w-3 h-3 text-orange-600" />}
            {timeMeta.icon === 'moon' && <Moon className="w-3 h-3 text-indigo-600" />}
            <span>День {game.dayCount} · {timeMeta.label} · {SEASON_LABELS[game.season].name}</span>
          </div>
          <div className="flex items-center gap-1.5 tabular-nums">
            <span className="text-emerald-800">Ур. {game.level}</span>
            <div className="w-16 h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${xpPct}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Floating Toasts */}
      <div className="fixed top-16 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-float-reward px-4 py-1.5 rounded-full shadow-md text-xs sm:text-sm font-bold bg-[#fffaf0] border border-amber-300 text-stone-900 whitespace-nowrap"
          >
            {t.text}
          </div>
        ))}
      </div>

      {/* Main Play Workspace */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-2 sm:px-6 py-2 sm:py-5 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-3 sm:gap-5 pb-20 sm:pb-24">
        <div className="w-full flex-1 flex flex-col items-center gap-2 sm:gap-3">
          <FarmBoard
            tiles={game.tiles}
            unlockedZones={game.unlockedZones}
            season={game.season}
            timeOfDay={game.timeOfDay}
            now={now}
            coop={game.coop}
            barn={game.barn}
            kitchen={game.kitchen}
            dairy={game.dairy}
            playerPos={game.playerPos}
            playerFacing={game.playerFacing}
            isWalking={isWalking}
            skinId={game.skinId}
            selectedTile={selectedCoords}
            placementMode={placementMode}
            onTileClick={handleTileClick}
            onLockedZoneClick={(zoneId) => {
              setSelectedCoords(null);
              setSelectedLockedZone(zoneId);
            }}
            onOpenSkinPicker={() => setSkinModalOpen(true)}
          />

          <ContextualBar
            selectedTile={selectedTile}
            selectedLockedZone={selectedLockedZone}
            placementMode={placementMode}
            coins={game.coins}
            wood={game.wood}
            level={game.level}
            now={now}
            coop={game.coop}
            barn={game.barn}
            kitchen={game.kitchen}
            dairy={game.dairy}
            onPlantCrop={handlePlantCrop}
            onWaterPlot={handleWaterPlot}
            onHarvestPlot={handleHarvestPlot}
            onFeedAnimals={handleFeedAnimals}
            onCollectAnimals={handleCollectAnimals}
            onUpgradeBuilding={handleUpgradeBuilding}
            onOpenWorkshop={(w) => setActiveWorkshop(w)}
            onOpenMarket={() => setMarketOpen(true)}
            onMoveDecor={handleMoveDecor}
            onStoreDecor={handleStoreDecor}
            onCancelPlacement={() => setPlacementMode(null)}
            onUnlockZone={handleUnlockZone}
            onCloseSelection={() => {
              setSelectedCoords(null);
              setSelectedLockedZone(null);
            }}
          />

          <MobileControls
            currentTile={currentPlayerTile}
            now={now}
            coop={game.coop}
            barn={game.barn}
            kitchen={game.kitchen}
            dairy={game.dairy}
            onMove={moveFarmerBy}
            onQuickInteract={handleQuickInteract}
            onOpenSkins={() => setSkinModalOpen(true)}
          />
        </div>

        {/* Desktop Quests Sidebar */}
        <QuestsPanel
          quests={game.activeQuests}
          onClaimQuest={handleClaimQuest}
        />
      </main>

      {/* Bottom Action Dock with PWA Safe Area */}
      <nav
        aria-label="Основные разделы фермы"
        className="fixed bottom-0 inset-x-0 z-30 bg-[#fffaf0]/95 backdrop-blur-md border-t border-[#e5d5b7] px-2 sm:px-6 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(68,46,20,0.06)]"
      >
        <div className="max-w-[920px] mx-auto flex items-center justify-around sm:justify-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileQuestsOpen(true)}
            className="lg:hidden relative min-h-[44px] px-3 py-2 rounded-xl bg-[#f3ead8] hover:bg-[#eadcc4] text-stone-900 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Compass className="w-4 h-4 text-amber-700" />
            <span>Задания</span>
            {completedQuestsCount > 0 && (
              <span className="ml-0.5 w-4 h-4 rounded-full bg-emerald-700 text-white text-[10px] flex items-center justify-center tabular-nums">
                {completedQuestsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveWorkshop('kitchen')}
            className="min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-[#f3ead8] hover:bg-[#eadcc4] text-stone-900 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ChefHat className="w-4 h-4 text-amber-700" />
            <span>Мастерские</span>
          </button>

          <button
            type="button"
            onClick={() => setMarketOpen(true)}
            className="min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Рынок</span>
          </button>

          <button
            type="button"
            onClick={() => setBuildModalOpen(true)}
            className="min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-[#f3ead8] hover:bg-[#eadcc4] text-stone-900 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Trees className="w-4 h-4 text-emerald-700" />
            <span className="hidden sm:inline">Участок и декор</span>
            <span className="sm:hidden">Декор</span>
          </button>

          <button
            type="button"
            onClick={() => setNeighborsOpen(true)}
            className="relative min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-[#f3ead8] hover:bg-[#eadcc4] text-stone-900 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Users className="w-4 h-4 text-amber-700" />
            <span>Соседи</span>
            {unclaimedNeighborsCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-600" />
            )}
          </button>
        </div>
      </nav>

      {/* Modals */}
      <MarketModal
        isOpen={marketOpen}
        inventory={game.inventory}
        orders={game.orders}
        onClose={() => setMarketOpen(false)}
        onSellItem={handleSellItem}
        onCompleteOrder={handleCompleteOrder}
        onRefreshOrder={handleRefreshOrder}
      />

      <WorkshopModal
        activeWorkshop={activeWorkshop}
        kitchen={game.kitchen}
        dairy={game.dairy}
        inventory={game.inventory}
        level={game.level}
        now={now}
        onClose={() => setActiveWorkshop(null)}
        onSwitchWorkshop={(w) => setActiveWorkshop(w)}
        onStartCraft={handleStartCraft}
        onCollectCraft={handleCollectCraft}
      />

      <BuildDecorModal
        isOpen={buildModalOpen}
        coins={game.coins}
        wood={game.wood}
        level={game.level}
        season={game.season}
        unlockedZones={game.unlockedZones}
        decorInventory={game.decorInventory}
        coop={game.coop}
        barn={game.barn}
        kitchen={game.kitchen}
        dairy={game.dairy}
        onClose={() => setBuildModalOpen(false)}
        onUnlockZone={handleUnlockZone}
        onStartPlaceDecor={handleStartPlaceDecor}
        onUpgradeBuilding={handleUpgradeBuilding}
      />

      <NeighborsModal
        isOpen={neighborsOpen}
        level={game.level}
        season={game.season}
        timeOfDay={game.timeOfDay}
        claimedNeighborIds={game.claimedNeighborIds}
        onClose={() => setNeighborsOpen(false)}
        onClaimNeighborGift={handleClaimNeighborGift}
        onChangeSeason={handleChangeSeason}
        onSetTimeOfDay={handleSetTimeOfDay}
      />

      <SkinModal
        isOpen={skinModalOpen}
        currentSkin={game.skinId}
        onClose={() => setSkinModalOpen(false)}
        onSelectSkin={handleSelectSkin}
      />

      {mobileQuestsOpen && (
        <QuestsPanel
          quests={game.activeQuests}
          onClaimQuest={handleClaimQuest}
          isMobileModal
          onClose={() => setMobileQuestsOpen(false)}
        />
      )}
    </div>
  );
}
