export type DieType = 'GOLD' | 'CLOVER' | 'CORRUPTION' | 'WILD';

export interface Die {
  id: string;
  type: DieType;
  value: number;
  imageUrl: string;
}

export interface Trait {
  name: string;
  description: string;
  type: 'BUFF' | 'DEBUFF' | 'META';
  impact: number;
}

export interface Leprechaun {
  name: string;
  title: string;
  traits: Trait[];
  portrait: string;
}

export type EventType = 'RISK' | 'FORTUNE' | 'MYSTERY' | 'BOSS' | 'LEGENDARY' | 'SHOP';
export type BossType = 'GOLDEN_GUARDIAN' | 'CORRUPTED_LEPRECHAUN';

export interface GameEvent {
  id: string;
  type: EventType;
  bossType?: BossType;
  title: string;
  description: string;
  imageUrl: string;
  resolutionText?: string;
  shopItems?: Artifact[];
}

export interface Artifact {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  cost?: number;
  type: 'PASSIVE' | 'TRIGGERED';
}

export interface MetaUpgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  requirementLevel?: number;
}

export interface MetaState {
  level: number;
  totalGoldVault: number;
  purchasedUpgradeIds: string[];
}

export interface RunState {
  status: 'STARTING' | 'PLAYING' | 'EVENT' | 'BOSS' | 'WON' | 'LOST' | 'SHOP' | 'META_SHOP';
  leprechaun: Leprechaun | null;
  corruption: number;
  gold: number;
  nodeIndex: number;
  auraSlots: DieType[];
  artifacts: Artifact[];
  currentEvents: GameEvent[];
  activeEvent: GameEvent | null;
  recentRolls: Die[];
  bossProgress?: number;
  bossTarget?: number;
}
