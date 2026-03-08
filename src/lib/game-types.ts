export type DieType = 'GOLD' | 'CLOVER' | 'CORRUPTION' | 'WILD';

export interface Die {
  id: string;
  type: DieType;
  value: number;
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

export type EventType = 'RISK' | 'FORTUNE' | 'MYSTERY' | 'BOSS' | 'LEGENDARY';

export interface GameEvent {
  id: string;
  type: EventType;
  title: string;
  description: string;
  resolutionText?: string;
}

export interface MetaUpgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  requirementLevel?: number;
}

export interface MetaState {
  level: number; // 1: 200 goal, 2: 500 goal, etc.
  totalGoldVault: number;
  purchasedUpgradeIds: string[];
}

export interface RunState {
  status: 'STARTING' | 'PLAYING' | 'EVENT' | 'BOSS' | 'WON' | 'LOST' | 'SHOP';
  leprechaun: Leprechaun | null;
  corruption: number;
  gold: number;
  nodeIndex: number;
  auraSlots: DieType[];
  currentEvents: GameEvent[];
  activeEvent: GameEvent | null;
  recentRolls: Die[];
}
