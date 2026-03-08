import { Leprechaun, Trait, GameEvent, EventType, DieType, Die } from './game-types';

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

export const generateLeprechaun = (): Leprechaun => {
  const name = LEPRECHAUN_NAMES[Math.floor(Math.random() * LEPRECHAUN_NAMES.length)];
  const title = LEPRECHAUN_TITLES[Math.floor(Math.random() * LEPRECHAUN_TITLES.length)];
  const traitPool = [...BUFFS, ...DEBUFFS];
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

export const generateEvents = (nodeIndex: number): GameEvent[] => {
  if (nodeIndex % 5 === 0 && nodeIndex !== 0) {
    return [{
      id: Math.random().toString(),
      type: 'BOSS',
      title: 'The Golden Guardian',
      description: 'A massive mechanical pot of gold blocks your path. It demands a sacrifice of luck or corruption.'
    }];
  }

  const pool: EventType[] = ['RISK', 'FORTUNE', 'MYSTERY'];
  return Array.from({ length: 3 }).map((_, i) => {
    const type = pool[Math.floor(Math.random() * pool.length)];
    return {
      id: Math.random().toString(),
      type,
      title: `${type} Node ${nodeIndex}-${i+1}`,
      description: getEventDescription(type)
    };
  });
};

const getEventDescription = (type: EventType): string => {
  switch(type) {
    case 'RISK': return 'A dark thicket lies ahead. Great riches or deep corruption await.';
    case 'FORTUNE': return 'A patch of clovers shimmers in the light. A safe place to rest.';
    case 'MYSTERY': return 'An old stone bridge with a riddle carved into the side.';
    default: return 'Something unknown beckons.';
  }
};

export const rollDice = (count: number, types: DieType[]): Die[] => {
  return Array.from({ length: count }).map(() => {
    const type = types[Math.floor(Math.random() * types.length)];
    return {
      id: Math.random().toString(),
      type,
      value: Math.floor(Math.random() * 6) + 1
    };
  });
};