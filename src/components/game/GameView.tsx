"use client"

import { useState, useEffect } from "react";
import { RunState, GameEvent, Die, DieType, MetaState, MetaUpgrade, Artifact } from "@/lib/game-types";
import { generateLeprechaun, generateEvents, META_UPGRADES } from "@/lib/game-logic";
import { StatusBar } from "./StatusBar";
import { AuraPanel } from "./AuraPanel";
import { ArtifactsPanel } from "./ArtifactsPanel";
import { EventSystem } from "./EventSystem";
import { GameOver } from "./GameOver";
import { Button } from "@/components/ui/button";
import { Sparkles, Clover, Coins, ArrowRight, ShoppingBag } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

const META_STORAGE_KEY = 'emerald_gambit_meta';
const RUN_STORAGE_KEY = 'emerald_gambit_run_state';

export function GameView() {
  const [meta, setMeta] = useState<MetaState>({ 
    level: 1, 
    totalGoldVault: 0, 
    purchasedUpgradeIds: [] 
  });
  
  const [state, setState] = useState<RunState>({
    status: 'STARTING',
    leprechaun: null,
    corruption: 0,
    gold: 0,
    nodeIndex: 0,
    auraSlots: [],
    artifacts: [],
    currentEvents: [],
    activeEvent: null,
    recentRolls: [],
  });

  const [hasLoaded, setHasLoaded] = useState(false);
  const [activeArtifactTriggers, setActiveArtifactTriggers] = useState<string[]>([]);

  // Initial Load from LocalStorage
  useEffect(() => {
    const savedMeta = localStorage.getItem(META_STORAGE_KEY);
    const savedRun = localStorage.getItem(RUN_STORAGE_KEY);

    if (savedMeta) {
      try {
        setMeta(JSON.parse(savedMeta));
      } catch (e) {
        console.error("Failed to parse meta", e);
      }
    }

    if (savedRun) {
      try {
        const parsedRun = JSON.parse(savedRun);
        // Only restore if the run was actually active
        if (parsedRun.status !== 'STARTING') {
          setState(parsedRun);
        }
      } catch (e) {
        console.error("Failed to parse run state", e);
      }
    }
    
    setHasLoaded(true);
  }, []);

  // Save to LocalStorage whenever state or meta changes
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
      localStorage.setItem(RUN_STORAGE_KEY, JSON.stringify(state));
    }
  }, [meta, state, hasLoaded]);

  const targetGold = meta.level === 1 ? 200 : 500;

  const startRun = () => {
    const leprechaun = generateLeprechaun();
    const initialEvents = generateEvents(1, meta);
    setState({
      status: 'PLAYING',
      leprechaun,
      currentEvents: initialEvents,
      nodeIndex: 1,
      corruption: 0,
      gold: 50,
      auraSlots: [],
      artifacts: [],
      activeEvent: null,
      recentRolls: [],
    });
  };

  const returnToTavern = (goldEarned: number = 0) => {
    if (goldEarned > 0) {
      setMeta(prev => ({ ...prev, totalGoldVault: prev.totalGoldVault + goldEarned }));
    }
    const initialState: RunState = {
      status: 'STARTING',
      leprechaun: null,
      corruption: 0,
      gold: 0,
      nodeIndex: 0,
      auraSlots: [],
      artifacts: [],
      currentEvents: [],
      activeEvent: null,
      recentRolls: [],
    };
    setState(initialState);
    // Explicitly clear run storage on return to tavern
    localStorage.setItem(RUN_STORAGE_KEY, JSON.stringify(initialState));
  };

  const selectEvent = (event: GameEvent) => {
    let bossProps = {};
    if (event.type === 'BOSS') {
      if (event.bossType === 'GOLDEN_GUARDIAN') {
        bossProps = { bossProgress: 0, bossTarget: 50 * meta.level };
      } else {
        bossProps = { bossProgress: 0, bossTarget: 100 };
      }
    }

    setState(prev => ({
      ...prev,
      status: event.type === 'BOSS' ? 'BOSS' : (event.type === 'SHOP' ? 'SHOP' : 'EVENT'),
      activeEvent: event,
      ...bossProps
    }));
  };

  const buyArtifact = (artifact: Artifact) => {
    if (state.gold >= (artifact.cost || 0)) {
      setState(prev => ({
        ...prev,
        gold: prev.gold - (artifact.cost || 0),
        artifacts: [...prev.artifacts, artifact]
      }));
    }
  };

  const resolveEvent = (usedDice: Die[], auraTypes: DieType[], fullRoll: Die[]) => {
    const isBoss = state.status === 'BOSS';
    const bossType = state.activeEvent?.bossType;
    const eventType = state.activeEvent?.type;
    
    let corruptionGain = 0;
    let goldGain = 0;
    let activeTriggers: string[] = [];

    // Base loop gain
    if (!isBoss) {
      corruptionGain = meta.level === 1 ? 8 : 5;
      goldGain = 20;
    } else if (bossType === 'GOLDEN_GUARDIAN') {
      corruptionGain = 5; // Fixed penalty per throw
    }

    // Mystery Multiplier Calculation
    const mysteryMultipliers: Record<DieType, number> = { GOLD: 1, CLOVER: 1, CORRUPTION: 1, WILD: 1 };
    if (eventType === 'MYSTERY') {
      const counts: Record<DieType, number> = { GOLD: 0, CLOVER: 0, CORRUPTION: 0, WILD: 0 };
      fullRoll.forEach(d => counts[d.type]++);
      Object.entries(counts).forEach(([type, count]) => {
        if (count >= 3) {
          mysteryMultipliers[type as DieType] = count === 3 ? 3 : 4;
        }
      });
    }

    let cloverCount = 0;
    let rawDiceCorruption = 0;
    
    usedDice.forEach(die => {
      const mysteryMult = mysteryMultipliers[die.type];
      if (die.type === 'GOLD') goldGain += (die.value * 5) * mysteryMult;
      if (die.type === 'CLOVER') {
        corruptionGain -= die.value * mysteryMult;
        cloverCount++;
      }
      if (die.type === 'CORRUPTION') {
        rawDiceCorruption += (die.value * 2) * mysteryMult;
      }
      if (die.type === 'WILD') { 
        goldGain += 10 * mysteryMult; 
        corruptionGain -= 2 * mysteryMult; 
      }
    });

    // Artifact: Four Leaf Clover
    const hasFourLeaf = state.artifacts.some(a => a.id === 'artifact_four_leaf_clover');
    if (hasFourLeaf && cloverCount >= 2) {
      activeTriggers.push('artifact_four_leaf_clover');
      const multiplier = cloverCount === 2 ? 2 : 3;
      const luckDiceImpact = usedDice
        .filter(d => d.type === 'CLOVER')
        .reduce((sum, d) => sum + d.value, 0);
      
      corruptionGain -= (luckDiceImpact * (multiplier - 1));
    }

    // Aura Processing
    state.auraSlots.forEach(type => {
      // Mystery multipliers only apply to the hand, not the persistent aura.
      if (type === 'GOLD') goldGain += 5;
      if (type === 'CLOVER') corruptionGain -= 2;
      if (type === 'CORRUPTION') rawDiceCorruption += 3;
      if (type === 'WILD') { goldGain += 3; corruptionGain -= 1; }
    });

    // Risk Event Multiplier (Applies to everything including Aura)
    if (eventType === 'RISK') {
      goldGain *= 2;
      corruptionGain *= 2;
      rawDiceCorruption *= 2;
    }

    // Artifact: Golden Pot (Doubles Gold, adds Corruption)
    const hasGoldenPot = state.artifacts.some(a => a.id === 'artifact_cursed_pot');
    if (hasGoldenPot && goldGain > 0) {
      activeTriggers.push('artifact_cursed_pot');
      goldGain *= 2; 
      corruptionGain += Math.floor(goldGain / 10);
    }

    // Boss Specific Logic
    let nextProgress = state.bossProgress || 0;
    let nextGold = state.gold;
    let finalCorruptionChange = corruptionGain + rawDiceCorruption;

    if (isBoss) {
      if (bossType === 'GOLDEN_GUARDIAN') {
        nextProgress += goldGain;
        goldGain = 0; // Boss takes all gold
      } else if (bossType === 'CORRUPTED_LEPRECHAUN') {
        const halfCorrupt = Math.floor(rawDiceCorruption / 2);
        nextProgress += halfCorrupt;
        finalCorruptionChange = corruptionGain + halfCorrupt; // Player takes half, boss half
      }
    }

    const newAura = [...auraTypes, ...state.auraSlots].slice(0, meta.purchasedUpgradeIds.includes('aura_mastery') ? 4 : 3);
    const newGold = nextGold + goldGain;
    const newCorruption = Math.max(0, Math.min(100, state.corruption + finalCorruptionChange));
    
    if (activeTriggers.length > 0) {
      setActiveArtifactTriggers(activeTriggers);
      setTimeout(() => setActiveArtifactTriggers([]), 1500);
    }

    if (newCorruption >= 100) {
      setState(prev => ({ ...prev, status: 'LOST', corruption: 100 }));
      return;
    }

    // Check if Boss is satisfied
    const bossSatisfied = isBoss && nextProgress >= (state.bossTarget || 1);

    if (isBoss && !bossSatisfied) {
      setState(prev => ({
        ...prev,
        bossProgress: nextProgress,
        corruption: newCorruption,
        auraSlots: newAura as DieType[]
      }));
      return;
    }

    if (newGold >= targetGold) {
      setMeta(prev => ({ 
        ...prev, 
        level: Math.max(prev.level, meta.level + 1),
        totalGoldVault: prev.totalGoldVault + newGold
      }));
      setState(prev => ({ ...prev, status: 'WON', gold: newGold }));
      return;
    }

    setState(prev => ({
      ...prev,
      status: 'PLAYING',
      gold: newGold,
      corruption: newCorruption,
      nodeIndex: prev.nodeIndex + 1,
      currentEvents: generateEvents(prev.nodeIndex + 1, meta),
      activeEvent: null,
      auraSlots: newAura as DieType[],
      bossProgress: undefined,
      bossTarget: undefined
    }));
  };

  const buyUpgrade = (upgrade: MetaUpgrade) => {
    if (meta.totalGoldVault >= upgrade.cost && !meta.purchasedUpgradeIds.includes(upgrade.id)) {
      setMeta(prev => ({
        ...prev,
        totalGoldVault: prev.totalGoldVault - upgrade.cost,
        purchasedUpgradeIds: [...prev.purchasedUpgradeIds, upgrade.id]
      }));
    }
  };

  if (!hasLoaded) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-primary font-bold animate-pulse">Entering the Mists...</p>
    </div>;
  }

  if (state.status === 'STARTING') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-8">
          <Clover size={80} className="text-primary mx-auto filter drop-shadow-[0_0_15px_rgba(25,179,87,0.5)]" />
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase italic text-primary">Emerald Gambit</h1>
        
        <div className="bg-card p-4 rounded-xl border border-border mb-12 flex gap-8 items-center">
          <div className="text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Tavern Vault</p>
            <p className="text-2xl font-black text-accent flex items-center gap-2"><Coins/> {meta.totalGoldVault}</p>
          </div>
          <div className="text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Meta Level</p>
            <p className="text-2xl font-black text-primary">{meta.level}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={startRun} size="lg" className="h-16 px-12 text-2xl font-bold emerald-glow">
            <Sparkles className="mr-2" /> Start Run
          </Button>
          <Button variant="outline" size="lg" className="h-16 px-12 text-2xl font-bold border-accent/30 text-accent hover:bg-accent/10" onClick={() => setState(prev => ({...prev, status: 'META_SHOP'}))}>
            <ShoppingBag className="mr-2" /> Tavern Shop
          </Button>
        </div>
      </div>
    );
  }

  if (state.status === 'META_SHOP') {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h1 className="text-4xl font-black uppercase italic text-primary">The Ledger</h1>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Vault Balance</p>
                <p className="text-2xl font-black text-accent flex items-center gap-2 justify-end"><Coins/> {meta.totalGoldVault}</p>
              </div>
              <Button variant="ghost" onClick={() => setState(prev => ({...prev, status: 'STARTING'}))}>Close</Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {META_UPGRADES.map((upgrade) => {
              const purchased = meta.purchasedUpgradeIds.includes(upgrade.id);
              const locked = upgrade.requirementLevel && meta.level < upgrade.requirementLevel;
              const canAfford = meta.totalGoldVault >= upgrade.cost;

              return (
                <Card key={upgrade.id} className={`${purchased ? 'opacity-60 border-primary' : 'hover:border-accent'}`}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle>{upgrade.name}</CardTitle>
                      {purchased && <Badge variant="default">Owned</Badge>}
                      {!purchased && locked && <Badge variant="destructive">Lvl {upgrade.requirementLevel} Req</Badge>}
                    </div>
                    <CardDescription>{upgrade.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {!purchased && (
                      <Button 
                        className="w-full gap-2" 
                        disabled={!canAfford || !!locked}
                        onClick={() => buyUpgrade(upgrade)}
                      >
                        <Coins size={14}/> {upgrade.cost} Gold
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (state.status === 'WON') {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6 text-center">
        <div className="max-w-md w-full">
          <div className="mb-8 relative">
             <div className="w-24 h-24 rounded-full bg-primary/20 border-4 border-primary flex items-center justify-center mx-auto relative z-10">
              <Clover size={48} className="text-primary" />
            </div>
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150"></div>
          </div>
          <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter">Goal Reached!</h1>
          <p className="text-muted-foreground mb-10 text-lg">
            You reached {state.gold} gold! The Tavern celebrates your luck. 
            {meta.level > 1 && " You've unlocked even deeper secrets of the mists."}
          </p>
          <Button onClick={() => returnToTavern(state.gold)} size="lg" className="w-full h-14 font-bold emerald-glow">
            Retire to Tavern <ArrowRight className="ml-2"/>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background selection:bg-primary/30 pb-20">
        <StatusBar state={state} meta={meta} />
        <div className="flex flex-col lg:flex-row max-w-7xl mx-auto gap-4 relative">
          <AuraPanel auraSlots={state.auraSlots} maxSlots={meta.purchasedUpgradeIds.includes('aura_mastery') ? 4 : 3} />
          <ArtifactsPanel artifacts={state.artifacts} activeTriggers={activeArtifactTriggers} />
          <main className="flex-1 max-w-4xl mx-auto w-full">
            <EventSystem 
              state={state} 
              onSelectEvent={selectEvent}
              onResolveEvent={resolveEvent}
              onBuyArtifact={buyArtifact}
              meta={meta}
            />
          </main>
        </div>
        {state.status === 'LOST' && (
          <GameOver onRestart={startRun} onHome={() => returnToTavern(0)} />
        )}
      </div>
    </TooltipProvider>
  );
}

function Badge({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'destructive' }) {
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${variant === 'default' ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-destructive/20 text-destructive border border-destructive/20'}`}>
      {children}
    </span>
  );
}
