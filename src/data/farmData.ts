import {
  CropDef,
  CropId,
  CustomerOrder,
  DecorDef,
  DecorId,
  FarmTile,
  FarmerSkinDef,
  FarmerSkinId,
  GameState,
  ItemDef,
  ItemId,
  NeighborStory,
  QuestDef,
  RecipeDef,
  Season,
  ZoneDef,
  ZoneId,
} from '../types/farm';

export const GRID_COLS = 8;
export const GRID_ROWS = 6;

export const LEVEL_XP_THRESHOLDS = [0, 45, 110, 200, 320, 470, 650, 860, 1100, 1400];

export const ITEMS: Record<ItemId, ItemDef> = {
  carrot: {
    id: 'carrot',
    name: 'Морковь',
    category: 'crop',
    sellPrice: 14,
    description: 'Хрустящая сладкая морковь с грядки.',
    color: '#ea580c',
  },
  wheat: {
    id: 'wheat',
    name: 'Пшеница',
    category: 'crop',
    sellPrice: 10,
    description: 'Золотистые колосья для ароматной выпечки.',
    color: '#d97706',
  },
  strawberry: {
    id: 'strawberry',
    name: 'Клубника',
    category: 'crop',
    sellPrice: 19,
    description: 'Спелая садовая ягода для варенья и пирогов.',
    color: '#e11d48',
  },
  pumpkin: {
    id: 'pumpkin',
    name: 'Тыква',
    category: 'crop',
    sellPrice: 58,
    description: 'Крупная медовая тыква осеннего сбора.',
    color: '#c2410c',
  },
  sunflower: {
    id: 'sunflower',
    name: 'Подсолнух',
    category: 'crop',
    sellPrice: 40,
    description: 'Солнечный цветок, радующий всю деревню.',
    color: '#eab308',
  },
  egg: {
    id: 'egg',
    name: 'Свежее яйцо',
    category: 'animal',
    sellPrice: 16,
    description: 'Тёплое домашнее яйцо из курятника.',
    color: '#f59e0b',
  },
  milk: {
    id: 'milk',
    name: 'Парное молоко',
    category: 'animal',
    sellPrice: 24,
    description: 'Густое и нежное молоко от счастливой коровы.',
    color: '#0284c7',
  },
  bread: {
    id: 'bread',
    name: 'Тёплый хлеб',
    category: 'crafted',
    sellPrice: 46,
    description: 'Румяная буханка с хрустящей корочкой.',
    color: '#b45309',
  },
  strawberry_jam: {
    id: 'strawberry_jam',
    name: 'Клубничное варенье',
    category: 'crafted',
    sellPrice: 92,
    description: 'Густое домашнее варенье в стеклянной баночке.',
    color: '#be123c',
  },
  berry_pie: {
    id: 'berry_pie',
    name: 'Ягодный пирог',
    category: 'crafted',
    sellPrice: 132,
    description: 'Праздничный пирог с сочной клубничной начинкой.',
    color: '#9f1239',
  },
  pumpkin_pie: {
    id: 'pumpkin_pie',
    name: 'Тыквенный пирог',
    category: 'crafted',
    sellPrice: 158,
    description: 'Пряный осенний пирог с корицей.',
    color: '#9a3412',
  },
  butter: {
    id: 'butter',
    name: 'Сливочное масло',
    category: 'crafted',
    sellPrice: 52,
    description: 'Взбитое золотистое масло для тостов и выпечки.',
    color: '#ca8a04',
  },
  cheese: {
    id: 'cheese',
    name: 'Фермерский сыр',
    category: 'crafted',
    sellPrice: 112,
    description: 'Выдержанный мягкий сыр по старинному рецепту.',
    color: '#d97706',
  },
  milk_cake: {
    id: 'milk_cake',
    name: 'Сливочный десерт',
    category: 'crafted',
    sellPrice: 148,
    description: 'Нежный молочный десерт со свежей клубникой.',
    color: '#db2777',
  },
};

export const CROPS: Record<CropId, CropDef> = {
  carrot: {
    id: 'carrot',
    name: 'Морковь',
    seedPrice: 5,
    growSeconds: 15,
    harvestYield: 1,
    xpReward: 7,
    unlockLevel: 1,
    hint: 'Быстрый первый урожай за 15 сек.',
  },
  wheat: {
    id: 'wheat',
    name: 'Пшеница',
    seedPrice: 6,
    growSeconds: 20,
    harvestYield: 2,
    xpReward: 8,
    unlockLevel: 1,
    hint: 'Даёт 2 снопа. Нужна для хлеба и пирогов.',
  },
  strawberry: {
    id: 'strawberry',
    name: 'Клубника',
    seedPrice: 12,
    growSeconds: 28,
    harvestYield: 2,
    xpReward: 13,
    unlockLevel: 2,
    hint: 'Даёт 2 ягоды. Идёт в варенье и пироги.',
  },
  pumpkin: {
    id: 'pumpkin',
    name: 'Тыква',
    seedPrice: 22,
    growSeconds: 42,
    harvestYield: 1,
    xpReward: 18,
    unlockLevel: 3,
    hint: 'Выгодный урожай и основа тыквенного пирога.',
  },
  sunflower: {
    id: 'sunflower',
    name: 'Подсолнух',
    seedPrice: 30,
    growSeconds: 48,
    harvestYield: 2,
    xpReward: 22,
    unlockLevel: 4,
    hint: 'Высокая цена на рынке и пышный вид на грядке.',
  },
};

export const RECIPES: RecipeDef[] = [
  {
    id: 'bread',
    name: 'Тёплый хлеб',
    workshop: 'kitchen',
    ingredients: { wheat: 2 },
    craftSeconds: 18,
    xpReward: 15,
    unlockLevel: 1,
  },
  {
    id: 'strawberry_jam',
    name: 'Клубничное варенье',
    workshop: 'kitchen',
    ingredients: { strawberry: 3 },
    craftSeconds: 24,
    xpReward: 22,
    unlockLevel: 2,
  },
  {
    id: 'berry_pie',
    name: 'Ягодный пирог',
    workshop: 'kitchen',
    ingredients: { wheat: 2, strawberry: 2, egg: 1 },
    craftSeconds: 30,
    xpReward: 28,
    unlockLevel: 2,
  },
  {
    id: 'pumpkin_pie',
    name: 'Тыквенный пирог',
    workshop: 'kitchen',
    ingredients: { pumpkin: 1, wheat: 2, egg: 1 },
    craftSeconds: 35,
    xpReward: 34,
    unlockLevel: 3,
  },
  {
    id: 'butter',
    name: 'Сливочное масло',
    workshop: 'dairy',
    ingredients: { milk: 1 },
    craftSeconds: 18,
    xpReward: 15,
    unlockLevel: 1,
  },
  {
    id: 'cheese',
    name: 'Фермерский сыр',
    workshop: 'dairy',
    ingredients: { milk: 2 },
    craftSeconds: 28,
    xpReward: 25,
    unlockLevel: 1,
  },
  {
    id: 'milk_cake',
    name: 'Сливочный десерт',
    workshop: 'dairy',
    ingredients: { milk: 1, egg: 1, strawberry: 2 },
    craftSeconds: 30,
    xpReward: 32,
    unlockLevel: 2,
  },
];

export const DECORATIONS: Record<DecorId, DecorDef> = {
  flowerbed: {
    id: 'flowerbed',
    name: 'Цветочная клумба',
    price: 25,
    woodCost: 0,
    unlockLevel: 1,
    description: 'Яркие садовые цветы в деревянной рамке.',
  },
  lantern: {
    id: 'lantern',
    name: 'Садовый фонарь',
    price: 35,
    woodCost: 1,
    unlockLevel: 1,
    description: 'Зажигается мягким золотым светом с наступлением вечера.',
  },
  bench: {
    id: 'bench',
    name: 'Уютная скамейка',
    price: 45,
    woodCost: 1,
    unlockLevel: 1,
    description: 'Место для отдыха с видом на грядки.',
  },
  scarecrow: {
    id: 'scarecrow',
    name: 'Доброе пугало',
    price: 60,
    woodCost: 2,
    unlockLevel: 2,
    description: 'Весёлый страж урожая в соломенной шляпе.',
  },
  well: {
    id: 'well',
    name: 'Каменный колодец',
    price: 75,
    woodCost: 2,
    unlockLevel: 2,
    description: 'Старинный колодец с чистой родниковой водой.',
  },
  apple_tree: {
    id: 'apple_tree',
    name: 'Яблоня',
    price: 95,
    woodCost: 0,
    unlockLevel: 3,
    description: 'Раскидистое дерево, цветущее весной и дающее тень летом.',
  },
  spring_wreath: {
    id: 'spring_wreath',
    name: 'Весенняя арка',
    price: 55,
    woodCost: 1,
    unlockLevel: 1,
    seasonTag: 'spring',
    description: 'Сезонное украшение из нежных весенних ветвей.',
  },
  pumpkin_arch: {
    id: 'pumpkin_arch',
    name: 'Тыквенная горка',
    price: 55,
    woodCost: 1,
    unlockLevel: 1,
    seasonTag: 'autumn',
    description: 'Уютная осенняя композиция из тыкв и снопов.',
  },
  snowman: {
    id: 'snowman',
    name: 'Снеговичок в шарфе',
    price: 65,
    woodCost: 1,
    unlockLevel: 1,
    seasonTag: 'winter',
    description: 'Добродушный зимний гость с морковкой вместо носа.',
  },
};

export const ZONES: Record<ZoneId, ZoneDef> = {
  starter: {
    id: 'starter',
    name: 'Родная усадьба',
    description: 'Уютный стартовый двор с постройками и первыми грядками.',
    coinCost: 0,
    woodCost: 0,
    unlockLevel: 1,
    newPlotsCount: 6,
  },
  east_meadow: {
    id: 'east_meadow',
    name: 'Восточный луг',
    description: 'Открывает 4 новые плодородные грядки и место для украшений.',
    coinCost: 85,
    woodCost: 2,
    unlockLevel: 1,
    newPlotsCount: 4,
  },
  south_garden: {
    id: 'south_garden',
    name: 'Южный сад',
    description: 'Просторная поляна: 4 грядки и 8 свободных клеток для декора.',
    coinCost: 165,
    woodCost: 4,
    unlockLevel: 2,
    newPlotsCount: 4,
  },
  sunny_glade: {
    id: 'sunny_glade',
    name: 'Солнечная опушка',
    description: 'Финальное расширение: ещё 2 грядки и уютный уголок у ручья.',
    coinCost: 250,
    woodCost: 6,
    unlockLevel: 3,
    newPlotsCount: 2,
  },
};

export const TUTORIAL_QUESTS: QuestDef[] = [
  {
    id: 'tut_1_plant',
    title: 'Первые семена',
    description: 'Нажмите на пустую грядку и посадите морковь или пшеницу.',
    tutorialTip: 'Нажмите на любую коричневую грядку на поле — появятся доступные семена.',
    actionType: 'plant_any',
    targetCount: 2,
    coinReward: 25,
    xpReward: 15,
    woodReward: 1,
    isTutorial: true,
  },
  {
    id: 'tut_2_water',
    title: 'Живая вода',
    description: 'Полейте посаженную грядку, чтобы ростки быстрее окрепли.',
    tutorialTip: 'Нажмите на грядку с ростками и выберите «Полить». Полив ускоряет рост!',
    actionType: 'water_any',
    targetCount: 1,
    coinReward: 20,
    xpReward: 12,
    woodReward: 1,
    isTutorial: true,
  },
  {
    id: 'tut_3_harvest',
    title: 'Первый урожай',
    description: 'Дождитесь созревания и соберите урожай с 2 грядок.',
    tutorialTip: 'Когда над грядкой запрыгает золотой значок, нажмите на неё для сбора.',
    actionType: 'harvest_crop',
    targetCount: 2,
    coinReward: 30,
    xpReward: 18,
    woodReward: 1,
    isTutorial: true,
  },
  {
    id: 'tut_4_animals',
    title: 'Забота о питомцах',
    description: 'Покормите кур в курятнике и соберите свежие яйца.',
    tutorialTip: 'Нажмите на Курятник (верхний ряд слева), покормите кур и заберите яйца.',
    actionType: 'collect_animal',
    targetCount: 1,
    coinReward: 35,
    xpReward: 20,
    woodReward: 1,
    isTutorial: true,
  },
  {
    id: 'tut_5_craft',
    title: 'Домашняя мастерская',
    description: 'Испеките хлеб на Кухне или сбейте масло в Молочной лавке.',
    tutorialTip: 'Нажмите на Кухню или Молочную лавку на участке, чтобы приготовить товар.',
    actionType: 'craft_any',
    targetCount: 1,
    coinReward: 45,
    xpReward: 25,
    woodReward: 2,
    isTutorial: true,
  },
  {
    id: 'tut_6_sell',
    title: 'Выгодный торг',
    description: 'Продайте товар на Фермерском рынке или выполните заказ соседа.',
    tutorialTip: 'Нажмите на Рыночную лавку или кнопку «Рынок» внизу экрана.',
    actionType: 'sell_market',
    targetCount: 1,
    coinReward: 50,
    xpReward: 25,
    woodReward: 2,
    isTutorial: true,
  },
  {
    id: 'tut_7_grow',
    title: 'Уютная усадьба',
    description: 'Украсьте участок декором, расширьте луг или улучшите постройку.',
    tutorialTip: 'Откройте «Участок и декор» внизу или нажмите на серую табличку расширения.',
    actionType: 'expand_or_upgrade',
    targetCount: 1,
    coinReward: 75,
    xpReward: 35,
    woodReward: 2,
    isTutorial: true,
  },
];

export const NEIGHBOR_STORIES: NeighborStory[] = [
  {
    id: 'marfa',
    name: 'Тётя Марфа',
    role: 'Соседка с мельницы',
    unlockLevel: 1,
    avatarBg: '#fde68a',
    shirtColor: '#b45309',
    hairColor: '#78716c',
    storyTitle: 'Секрет старой усадьбы',
    storyText:
      '«Рада видеть свет в окнах! Прежний хозяин говорил, что земля здесь благодарная: не торопит, не сердится, а любит заботу. Заглядывай на чай, вот тебе немного досок на починку забора.»',
    giftCoins: 30,
    giftWood: 2,
    giftItems: { wheat: 2 },
  },
  {
    id: 'boris',
    name: 'Пекарь Борис',
    role: 'Хозяин деревенской пекарни',
    unlockLevel: 2,
    avatarBg: '#fed7aa',
    shirtColor: '#0369a1',
    hairColor: '#451a03',
    storyTitle: 'Аромат свежего хлеба',
    storyText:
      '«Слышал, твоя кухня уже дымит сладким паром! Когда пшеница только с поля, корочка сама похрустывает. Буду заглядывать с заказами к празднику!»',
    giftCoins: 45,
    giftWood: 2,
    giftItems: { strawberry: 2 },
  },
  {
    id: 'anya',
    name: 'Садовница Аня',
    role: 'Хранительница оранжереи',
    unlockLevel: 3,
    avatarBg: '#bbf7d0',
    shirtColor: '#15803d',
    hairColor: '#9a3412',
    storyTitle: 'Фонари для светлячков',
    storyText:
      '«Вечером у твоих грядок собираются светлячки. Поставь побольше фонарей и цветов — тогда и ульи на опушке проснутся, и гости дорогу сразу найдут!»',
    giftCoins: 65,
    giftWood: 3,
    giftItems: { pumpkin: 1 },
  },
  {
    id: 'leo',
    name: 'Плотник Лев',
    role: 'Мастер из соснового бора',
    unlockLevel: 4,
    avatarBg: '#bae6fd',
    shirtColor: '#3f6212',
    hairColor: '#292524',
    storyTitle: 'Крепкий амбар на века',
    storyText:
      '«Хорошо ты расчистил участки! За хорошим хозяином приятно наблюдать — ни суеты, ни спешки, а дело спорится. Прими подарок для будущих построек.»',
    giftCoins: 90,
    giftWood: 4,
    giftItems: { sunflower: 2 },
  },
];

export const ORDER_NEIGHBORS = [
  {
    id: 'marfa',
    name: 'Тётя Марфа',
    greetings: [
      'Собралась варить суп к ужину, выручи свежими продуктами!',
      'К нам внуки едут в гости — хочу накрыть тёплый стол.',
    ],
  },
  {
    id: 'boris',
    name: 'Пекарь Борис',
    greetings: [
      'Печь уже растоплена, не хватает пары продуктов с твоей фермы!',
      'На ярмарке ждут твои вкусности — заберу с удовольствием.',
    ],
  },
  {
    id: 'anya',
    name: 'Садовница Аня',
    greetings: [
      'Готовлю корзину угощений для соседей, поможешь собрать?',
      'Какая у тебя чудесная ферма! Возьму немного свежего урожая.',
    ],
  },
  {
    id: 'leo',
    name: 'Плотник Лев',
    greetings: [
      'После работы в мастерской всегда хочется домашней еды.',
      'С удовольствием куплю для семьи, а взамен принесу крепких досок!',
    ],
  },
];

export const SEASON_LABELS: Record<Season, { name: string; badge: string }> = {
  spring: { name: 'Весна', badge: 'Цветение' },
  summer: { name: 'Лето', badge: 'Тепло' },
  autumn: { name: 'Осень', badge: 'Урожай' },
  winter: { name: 'Зима', badge: 'Уют' },
};

function getTileZone(x: number, y: number): ZoneId {
  if (x >= 6 && y <= 3) return 'east_meadow';
  if (x <= 5 && y >= 4) return 'south_garden';
  if (x >= 6 && y >= 4) return 'sunny_glade';
  return 'starter';
}

export function createInitialTiles(): FarmTile[] {
  const tiles: FarmTile[] = [];
  const soilCoords = new Set([
    // starter 6 plots
    '0,2', '1,2', '2,2',
    '0,3', '1,3', '2,3',
    // east_meadow 4 plots
    '6,1', '7,1', '6,2', '7,2',
    // south_garden 4 plots
    '1,4', '2,4', '1,5', '2,5',
    // sunny_glade 2 plots
    '6,4', '7,4',
  ]);

  const buildings: Record<string, FarmTile['building']> = {
    '0,0': 'barn',
    '1,0': 'coop',
    '3,0': 'kitchen',
    '4,0': 'dairy',
    '5,0': 'market',
  };

  const starterDecor: Record<string, DecorId> = {
    '4,2': 'lantern',
    '3,3': 'flowerbed',
  };

  for (let y = 0; y < GRID_ROWS; y++) {
    for (let x = 0; x < GRID_COLS; x++) {
      const key = `${x},${y}`;
      const zone = getTileZone(x, y);
      if (buildings[key]) {
        tiles.push({
          x,
          y,
          zone,
          kind: 'building',
          building: buildings[key],
        });
      } else if (soilCoords.has(key)) {
        tiles.push({
          x,
          y,
          zone,
          kind: 'soil',
        });
      } else if (starterDecor[key]) {
        tiles.push({
          x,
          y,
          zone,
          kind: 'decor',
          decorId: starterDecor[key],
        });
      } else {
        tiles.push({
          x,
          y,
          zone,
          kind: 'grass',
        });
      }
    }
  }
  return tiles;
}

export function generateCustomerOrder(level: number, indexSeed: number): CustomerOrder {
  const person = ORDER_NEIGHBORS[indexSeed % ORDER_NEIGHBORS.length];
  const greeting = person.greetings[indexSeed % person.greetings.length];

  const availableIds: ItemId[] = ['carrot', 'wheat', 'egg', 'milk', 'bread', 'butter'];
  if (level >= 2) {
    availableIds.push('strawberry', 'cheese', 'strawberry_jam', 'berry_pie');
  }
  if (level >= 3) {
    availableIds.push('pumpkin', 'pumpkin_pie', 'milk_cake');
  }
  if (level >= 4) {
    availableIds.push('sunflower');
  }

  // Pick 2 distinct friendly items
  const pick1 = availableIds[(indexSeed * 3 + 1) % availableIds.length];
  let pick2 = availableIds[(indexSeed * 5 + 2) % availableIds.length];
  if (pick2 === pick1) {
    pick2 = availableIds[(availableIds.indexOf(pick1) + 1) % availableIds.length];
  }

  const qty1 = ITEMS[pick1].category === 'crafted' ? 1 : 2 + (indexSeed % 2);
  const qty2 = ITEMS[pick2].category === 'crafted' ? 1 : 1 + (indexSeed % 2);

  const items: Partial<Record<ItemId, number>> = {
    [pick1]: qty1,
    [pick2]: qty2,
  };

  const baseValue =
    ITEMS[pick1].sellPrice * qty1 + ITEMS[pick2].sellPrice * qty2;
  const coinReward = Math.round(baseValue * 1.28) + 12;
  const xpReward = 18 + level * 6;
  const woodReward = 1 + (indexSeed % 2);

  return {
    id: `order_${Date.now()}_${indexSeed}`,
    neighborId: person.id,
    neighborName: person.name,
    greeting,
    items,
    coinReward,
    xpReward,
    woodReward,
    createdAt: Date.now(),
  };
}

export function generateDynamicQuest(level: number, counter: number): QuestDef {
  const pool: QuestDef[] = [
    {
      id: `dyn_${counter}_carrot`,
      title: 'Сладкая морковь',
      description: 'Соберите 3 моркови с грядок для ужина.',
      actionType: 'harvest_crop',
      targetItem: 'carrot',
      targetCount: 3,
      coinReward: 38,
      xpReward: 20,
      woodReward: 1,
    },
    {
      id: `dyn_${counter}_wheat`,
      title: 'Золотой колос',
      description: 'Соберите урожай пшеницы с 2 грядок.',
      actionType: 'harvest_crop',
      targetItem: 'wheat',
      targetCount: 2,
      coinReward: 42,
      xpReward: 22,
      woodReward: 1,
    },
    {
      id: `dyn_${counter}_animals`,
      title: 'Утренняя забота',
      description: 'Соберите яйца или молоко 2 раза.',
      actionType: 'collect_animal',
      targetCount: 2,
      coinReward: 48,
      xpReward: 24,
      woodReward: 2,
    },
    {
      id: `dyn_${counter}_craft`,
      title: 'Тепло домашней печи',
      description: 'Приготовьте 2 любых товара в мастерских.',
      actionType: 'craft_any',
      targetCount: 2,
      coinReward: 60,
      xpReward: 28,
      woodReward: 2,
    },
    {
      id: `dyn_${counter}_order`,
      title: 'Помощь соседям',
      description: 'Выполните 1 заказ покупателя на доске заказов.',
      actionType: 'complete_order',
      targetCount: 1,
      coinReward: 65,
      xpReward: 30,
      woodReward: 2,
    },
  ];

  if (level >= 2) {
    pool.push({
      id: `dyn_${counter}_berry`,
      title: 'Ягодная пора',
      description: 'Посадите и соберите клубнику с 2 грядок.',
      actionType: 'harvest_crop',
      targetItem: 'strawberry',
      targetCount: 2,
      coinReward: 55,
      xpReward: 26,
      woodReward: 2,
    });
  }

  return pool[counter % pool.length];
}

export const FARMER_SKINS: Record<FarmerSkinId, FarmerSkinDef> = {
  classic: {
    id: 'classic',
    name: 'Солнечный фермер',
    subtitle: 'Соломенная шляпа и джинсовый комбинезон',
    hatType: 'straw',
    hatColor: '#facc15',
    hatAccent: '#dc2626',
    hairColor: '#78350f',
    skinTone: '#fde68a',
    shirtColor: '#f97316',
    overallsColor: '#2563eb',
  },
  gardener: {
    id: 'gardener',
    name: 'Садовница',
    subtitle: 'Широкая панама и зелёный фартук',
    hatType: 'sunhat',
    hatColor: '#fef08a',
    hatAccent: '#16a34a',
    hairColor: '#9a3412',
    skinTone: '#fed7aa',
    shirtColor: '#ffffff',
    overallsColor: '#15803d',
    scarfColor: '#f43f5e',
  },
  baker: {
    id: 'baker',
    name: 'Домашний пекарь',
    subtitle: 'Белый колпак и тёплый жилет',
    hatType: 'chef',
    hatColor: '#ffffff',
    hatAccent: '#cbd5e1',
    hairColor: '#451a03',
    skinTone: '#fde68a',
    shirtColor: '#fffbeb',
    overallsColor: '#b45309',
    scarfColor: '#d97706',
  },
  autumn: {
    id: 'autumn',
    name: 'Осенний хранитель',
    subtitle: 'Уютная шапка и тёплый шарф',
    hatType: 'beanie',
    hatColor: '#c2410c',
    hatAccent: '#fed7aa',
    hairColor: '#292524',
    skinTone: '#fef3c7',
    shirtColor: '#fef3c7',
    overallsColor: '#78350f',
    scarfColor: '#ea580c',
  },
  beekeeper: {
    id: 'beekeeper',
    name: 'Медовый пасечник',
    subtitle: 'Медовая кепка и светлый костюм',
    hatType: 'cap',
    hatColor: '#f59e0b',
    hatAccent: '#78350f',
    hairColor: '#ca8a04',
    skinTone: '#fed7aa',
    shirtColor: '#fef08a',
    overallsColor: '#a16207',
  },
  stargazer: {
    id: 'stargazer',
    name: 'Звёздный мечтатель',
    subtitle: 'Тёмно-синий капюшон для ночных прогулок',
    hatType: 'hood',
    hatColor: '#312e81',
    hatAccent: '#facc15',
    hairColor: '#1e293b',
    skinTone: '#fde68a',
    shirtColor: '#4338ca',
    overallsColor: '#1e1b4b',
    scarfColor: '#facc15',
  },
};

export function createInitialGameState(): GameState {
  const emptyInventory: Record<ItemId, number> = {
    carrot: 2,
    wheat: 2,
    strawberry: 0,
    pumpkin: 0,
    sunflower: 0,
    egg: 1,
    milk: 0,
    bread: 0,
    strawberry_jam: 0,
    berry_pie: 0,
    pumpkin_pie: 0,
    butter: 0,
    cheese: 0,
    milk_cake: 0,
  };

  const emptyDecor: Record<DecorId, number> = {
    flowerbed: 0,
    lantern: 0,
    bench: 0,
    well: 0,
    scarecrow: 0,
    apple_tree: 0,
    pumpkin_arch: 0,
    spring_wreath: 0,
    snowman: 0,
  };

  return {
    coins: 75,
    wood: 2,
    xp: 0,
    level: 1,
    dayCount: 1,
    timeOfDay: 0.34, // cozy bright morning
    season: 'spring',
    unlockedZones: ['starter'],
    tiles: createInitialTiles(),
    playerPos: { x: 3, y: 2 },
    playerFacing: 'right',
    skinId: 'classic',
    inventory: emptyInventory,
    decorInventory: emptyDecor,
    coop: {
      level: 1,
      status: 'hungry',
      startedAt: 0,
      durationMs: 20000,
    },
    barn: {
      level: 1,
      status: 'hungry',
      startedAt: 0,
      durationMs: 28000,
    },
    kitchen: {
      level: 1,
      slots: [],
    },
    dairy: {
      level: 1,
      slots: [],
    },
    orders: [
      generateCustomerOrder(1, 0),
      generateCustomerOrder(1, 1),
    ],
    activeQuests: [
      {
        def: TUTORIAL_QUESTS[0],
        progress: 0,
        completed: false,
      },
      {
        def: generateDynamicQuest(1, 0),
        progress: 0,
        completed: false,
      },
    ],
    completedTutorialIds: [],
    questCounter: 1,
    claimedNeighborIds: [],
    soundEnabled: true,
    musicEnabled: false,
    stats: {
      cropsHarvested: 0,
      goodsCrafted: 0,
      ordersCompleted: 0,
      coinsEarned: 0,
    },
  };
}

export function getXpForNextLevel(level: number): number {
  if (level < LEVEL_XP_THRESHOLDS.length) {
    return LEVEL_XP_THRESHOLDS[level];
  }
  return 1400 + (level - 9) * 350;
}

export function getXpForCurrentLevelBase(level: number): number {
  if (level <= 1) return 0;
  if (level - 1 < LEVEL_XP_THRESHOLDS.length) {
    return LEVEL_XP_THRESHOLDS[level - 1];
  }
  return 1400 + (level - 10) * 350;
}
