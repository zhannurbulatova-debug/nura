export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type ItemId =
  | 'carrot'
  | 'wheat'
  | 'strawberry'
  | 'pumpkin'
  | 'sunflower'
  | 'egg'
  | 'milk'
  | 'bread'
  | 'strawberry_jam'
  | 'berry_pie'
  | 'pumpkin_pie'
  | 'butter'
  | 'cheese'
  | 'milk_cake';

export type CropId = 'carrot' | 'wheat' | 'strawberry' | 'pumpkin' | 'sunflower';

export type WorkshopType = 'kitchen' | 'dairy';

export type BuildingType = 'coop' | 'barn' | 'kitchen' | 'dairy' | 'market';

export type DecorId =
  | 'flowerbed'
  | 'lantern'
  | 'bench'
  | 'well'
  | 'scarecrow'
  | 'apple_tree'
  | 'pumpkin_arch'
  | 'spring_wreath'
  | 'snowman';

export type ZoneId = 'starter' | 'east_meadow' | 'south_garden' | 'sunny_glade';

export interface ItemDef {
  id: ItemId;
  name: string;
  category: 'crop' | 'animal' | 'crafted';
  sellPrice: number;
  description: string;
  color: string;
}

export interface CropDef {
  id: CropId;
  name: string;
  seedPrice: number;
  growSeconds: number;
  harvestYield: number;
  xpReward: number;
  unlockLevel: number;
  hint: string;
}

export interface RecipeDef {
  id: ItemId;
  name: string;
  workshop: WorkshopType;
  ingredients: Partial<Record<ItemId, number>>;
  craftSeconds: number;
  xpReward: number;
  unlockLevel: number;
}

export interface DecorDef {
  id: DecorId;
  name: string;
  price: number;
  woodCost: number;
  unlockLevel: number;
  seasonTag?: Season;
  description: string;
}

export interface ZoneDef {
  id: ZoneId;
  name: string;
  description: string;
  coinCost: number;
  woodCost: number;
  unlockLevel: number;
  newPlotsCount: number;
}

export interface TilePlotState {
  cropId: CropId;
  plantedAt: number;
  durationMs: number;
  watered: boolean;
}

export interface FarmTile {
  x: number;
  y: number;
  zone: ZoneId;
  kind: 'grass' | 'soil' | 'building' | 'decor';
  building?: BuildingType;
  decorId?: DecorId;
  plot?: TilePlotState;
}

export interface AnimalGroupState {
  level: number;
  status: 'hungry' | 'producing' | 'ready';
  startedAt: number;
  durationMs: number;
}

export interface CraftSlot {
  id: string;
  recipeId: ItemId;
  startedAt: number;
  durationMs: number;
}

export interface WorkshopState {
  level: number;
  slots: CraftSlot[];
}

export interface CustomerOrder {
  id: string;
  neighborId: string;
  neighborName: string;
  greeting: string;
  items: Partial<Record<ItemId, number>>;
  coinReward: number;
  xpReward: number;
  woodReward: number;
  createdAt: number;
}

export type QuestActionType =
  | 'plant_any'
  | 'water_any'
  | 'harvest_crop'
  | 'feed_animals'
  | 'collect_animal'
  | 'craft_any'
  | 'sell_market'
  | 'complete_order'
  | 'place_decor'
  | 'expand_or_upgrade';

export interface QuestDef {
  id: string;
  title: string;
  description: string;
  tutorialTip?: string;
  actionType: QuestActionType;
  targetItem?: ItemId;
  targetCount: number;
  coinReward: number;
  xpReward: number;
  woodReward: number;
  isTutorial?: boolean;
}

export interface ActiveQuest {
  def: QuestDef;
  progress: number;
  completed: boolean;
}

export interface NeighborStory {
  id: string;
  name: string;
  role: string;
  unlockLevel: number;
  avatarBg: string;
  shirtColor: string;
  hairColor: string;
  storyTitle: string;
  storyText: string;
  giftCoins: number;
  giftWood: number;
  giftItems?: Partial<Record<ItemId, number>>;
}

export interface FloatingToast {
  id: string;
  text: string;
  x?: number;
  y?: number;
  tone?: 'coin' | 'xp' | 'harvest' | 'info';
}

export interface PlacementMode {
  mode: 'buy_decor' | 'move_decor';
  decorId: DecorId;
  fromTile?: { x: number; y: number };
}

export type FarmerSkinId =
  | 'classic'
  | 'gardener'
  | 'baker'
  | 'autumn'
  | 'beekeeper'
  | 'stargazer';

export interface FarmerSkinDef {
  id: FarmerSkinId;
  name: string;
  subtitle: string;
  hatType: 'straw' | 'sunhat' | 'chef' | 'beanie' | 'cap' | 'hood';
  hatColor: string;
  hatAccent: string;
  hairColor: string;
  skinTone: string;
  shirtColor: string;
  overallsColor: string;
  scarfColor?: string;
}

export interface GameState {
  coins: number;
  wood: number;
  xp: number;
  level: number;
  dayCount: number;
  timeOfDay: number; // 0..1 (0.25 morning, 0.5 noon, 0.78 sunset, 0.92 night)
  season: Season;
  unlockedZones: ZoneId[];
  tiles: FarmTile[];
  playerPos: { x: number; y: number };
  playerFacing: 'left' | 'right';
  skinId: FarmerSkinId;
  inventory: Record<ItemId, number>;
  decorInventory: Record<DecorId, number>;
  coop: AnimalGroupState;
  barn: AnimalGroupState;
  kitchen: WorkshopState;
  dairy: WorkshopState;
  orders: CustomerOrder[];
  activeQuests: ActiveQuest[];
  completedTutorialIds: string[];
  questCounter: number;
  claimedNeighborIds: string[];
  soundEnabled: boolean;
  musicEnabled: boolean;
  stats: {
    cropsHarvested: number;
    goodsCrafted: number;
    ordersCompleted: number;
    coinsEarned: number;
  };
}
