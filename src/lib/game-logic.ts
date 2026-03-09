import { Leprechaun, Trait, GameEvent, EventType, DieType, Die, MetaState, Artifact, BossType } from './game-types';
import { PlaceHolderImages } from './placeholder-images';

const LEPRECHAUN_NAMES = ['Seamus', 'Finnegan', 'Liam', 'Cillian', 'Padraig', 'Darby', 'Eoin'];
const LEPRECHAUN_TITLES = ['The Bold', 'The Cursed', 'The Greedy', 'The Lucky', 'The Drunkard', 'The Sly'];

const BUFFS: Trait[] = [
  { name: 'Four-Leaf Finder', description: 'Small chance to ignore corruption gains.', type: 'BUFF', impact: 10 },
  { name: 'Gilded Tongue', description: 'Gain 20% more gold from events.', type: 'BUFF', impact: 20 },
  { name: 'Rainbow Walker', description: 'Unlock special Mystery nodes.', type: 'BUFF', impact: 5 },
];

const DEBUFFS: Trait[] = [
  { name: 'Holey Pockets', description: 'Lose gold every 3 nodes.', type: 'DEBUFF', impact: -10 },
  { name: 'Soured Stout', description: 'Corruption increases 15% faster.', type: 'DEBUFF', impact: -15 },
  { name: 'Clumsy Boots', description: 'Riskier dice rolls.', type: 'DEBUFF', impact: -5 },
];

export const ARTIFACT_POOL: Artifact[] = [
  {
    id: 'artifact_four_leaf_clover',
    name: 'Four-Leaf Clover',
    description: 'Throwing 2+ Clovers in one roll grants x2/x3 Luck impact.',
    imageUrl: 'https://picsum.photos/seed/art-clover/200/200',
    cost: 100,
    type: 'TRIGGERED'
  },
  {
    id: 'artifact_cursed_pot',
    name: 'Golden Pot',
    description: 'Doubles all Gold gains, but adds +1 Corruption for every 10 Gold obtained.',
    imageUrl: 'https://picsum.photos/seed/art-pot/200/200',
    cost: 120,
    type: 'TRIGGERED'
  }
];

export const META_UPGRADES = [
  { id: 'extra_event', name: 'Expanded Horizons', description: 'Adds more complex event types to the map.', cost: 150 },
  { id: 'wild_luck', name: 'Pot of Wonders', description: 'Increases the chance of WILD dice appearing.', cost: 300 },
  { id: 'aura_mastery', name: 'Aura Mastery', description: 'Unlocks a 4th Aura slot for permanent runs.', cost: 600, requirementLevel: 2 },
];

export const generateLeprechaun = (): Leprechaun => {
  const name = LEPRECHAUN_NAMES[Math.floor(Math.random() * LEPRECHAUN_NAMES.length)];
  const title = LEPRECHAUN_TITLES[Math.floor(Math.random() * LEPRECHAUN_TITLES.length)];
  const selectedTraits = [
    BUFFS[Math.floor(Math.random() * BUFFS.length)],
    DEBUFFS[Math.floor(Math.random() * DEBUFFS.length)]
  ];

  return {
    name,
    title,
    traits: selectedTraits,
    portrait: `https://picsum.photos/seed/${name}${title}/200/200`
  };
};

const getEventImage = (type: EventType): string => {
  const mapping: Record<EventType, string> = {
    RISK: 'card-risk',
    FORTUNE: 'card-fortune',
    MYSTERY: 'card-mystery',
    BOSS: 'card-boss',
    LEGENDARY: 'card-legendary',
    SHOP: 'card-mystery'
  };
  return PlaceHolderImages.find(img => img.id === mapping[type])?.imageUrl || '';
};

export const generateEvents = (nodeIndex: number, meta: MetaState): GameEvent[] => {
  if (nodeIndex % 5 === 0 && nodeIndex !== 0) {
    const isGuardian = nodeIndex % 10 === 5;
    const bossType: BossType = isGuardian ? 'GOLDEN_GUARDIAN' : 'CORRUPTED_LEPRECHAUN';
    
    return [{
      id: Math.random().toString(),
      type: 'BOSS',
      bossType,
      title: isGuardian ? 'The Golden Guardian' : 'The Corrupted Leprechaun',
      description: isGuardian 
        ? `A massive mechanical pot of gold blocks your path. It demands ${50 * meta.level} Gold. Every throw increases corruption by +5.`
        : 'A shadowy reflection of a leprechaun looms. It hungers for corruption. It will consume half of what you roll until its thirst of 100 is quenched.',
      imageUrl: getEventImage('BOSS')
    }];
  }

  const pool: EventType[] = ['RISK', 'FORTUNE', 'MYSTERY', 'SHOP'];
  if (meta.purchasedUpgradeIds.includes('extra_event')) {
    pool.push('LEGENDARY');
  }

  const count = meta.level >= 2 ? 4 : 3;

  return Array.from({ length: count }).map((_, i) => {
    const type = pool[Math.floor(Math.random() * pool.length)];
    const event: GameEvent = {
      id: Math.random().toString(),
      type,
      title: getEventTitle(type, nodeIndex, i),
      description: getEventDescription(type),
      imageUrl: getEventImage(type)
    };

    if (type === 'SHOP') {
      event.shopItems = [
        ARTIFACT_POOL[Math.floor(Math.random() * ARTIFACT_POOL.length)],
        ARTIFACT_POOL[Math.floor(Math.random() * ARTIFACT_POOL.length)]
      ];
    }

    return event;
  });
};

const getEventTitle = (type: EventType, node: number, index: number) => {
  if (type === 'LEGENDARY') return 'The Gilded Mist';
  if (type === 'SHOP') return 'Paddy\'s Trading Post';
  return `${type} Node ${node}-${index+1}`;
}

const getEventDescription = (type: EventType): string => {
  switch(type) {
    case 'RISK': return 'Riches or Ruin. High Gold/Corruption chance. All gains are doubled.';
    case 'FORTUNE': return 'Safe passage. High Luck/Wild chance.';
    case 'MYSTERY': return 'Riddles of Sets. Rolling matching types grants massive multipliers.';
    case 'LEGENDARY': return 'A blinding light breaks through the fog. This path leads to forbidden wealth.';
    case 'SHOP': return 'A humble leprechaun merchant offers curiosities for your gold.';
    default: return 'Something unknown beckons.';
  }
};

const getDiceImage = (type: DieType): string => {
  const mapping: Record<DieType, string> = {
    GOLD: 'dice-gold',
    CLOVER: 'dice-clover',
    CORRUPTION: 'dice-corruption',
    WILD: 'dice-wild'
  };
  return PlaceHolderImages.find(img => img.id === mapping[type])?.imageUrl || '';
};

export const rollDice = (count: number, meta: MetaState, eventType?: EventType): Die[] => {
  const wildUpgrade = meta.purchasedUpgradeIds.includes('wild_luck');
  
  return Array.from({ length: count }).map(() => {
    let type: DieType;
    const rand = Math.random();

    if (eventType === 'RISK') {
      // High gold/corruption
      if (rand < 0.35) type = 'GOLD';
      else if (rand < 0.70) type = 'CORRUPTION';
      else if (rand < 0.85) type = 'CLOVER';
      else type = 'WILD';
    } else if (eventType === 'FORTUNE') {
      // High clover/wild
      const wildThresh = wildUpgrade ? 0.35 : 0.20;
      if (rand < wildThresh) type = 'WILD';
      else if (rand < 0.7) type = 'CLOVER';
      else if (rand < 0.9) type = 'GOLD';
      else type = 'CORRUPTION';
    } else {
      // Default
      const wildThresh = wildUpgrade ? 0.25 : 0.1;
      if (rand < wildThresh) type = 'WILD';
      else {
        const remaining = ['GOLD', 'CLOVER', 'CORRUPTION'] as DieType[];
        type = remaining[Math.floor(Math.random() * remaining.length)];
      }
    }

    return {
      id: Math.random().toString(),
      type,
      value: Math.floor(Math.random() * 6) + 1,
      imageUrl: getDiceImage(type)
    };
  });
};
