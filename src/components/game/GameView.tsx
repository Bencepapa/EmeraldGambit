"use client"

import { useState } from "react";
import { RunState, GameEvent, Die, DieType } from "@/lib/game-types";
import { generateLeprechaun, generateEvents } from "@/lib/game-logic";
import { StatusBar } from "./StatusBar";
import { AuraPanel } from "./AuraPanel";
import { EventSystem } from "./EventSystem";
import { GameOver } from "./GameOver";
import { Button } from "@/components/ui/button";
import { Sparkles, Clover } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";

export function GameView() {
  const [state, setState] = useState<RunState>({
    status: 'STARTING',
    leprechaun: null,
    corruption: 0,
    gold: 0,
    nodeIndex: 0,
    auraSlots: [],
    currentEvents: [],
    activeEvent: null,
    recentRolls: [],
  });

  const startRun = () => {
    const leprechaun = generateLeprechaun();
    const initialEvents = generateEvents(1);
    setState({
      status: 'PLAYING',
      leprechaun,
      currentEvents: initialEvents,
      nodeIndex: 1,
      corruption: 0,
      gold: 50,
      auraSlots: [],
      activeEvent: null,
      recentRolls: [],
    });
  };

  const returnToTavern = () => {
    setState({
      status: 'STARTING',
      leprechaun: null,
      corruption: 0,
      gold: 0,
      nodeIndex: 0,
      auraSlots: [],
      currentEvents: [],
      activeEvent: null,
      recentRolls: [],
    });
  };

  const selectEvent = (event: GameEvent) => {
    setState(prev => ({
      ...prev,
      status: event.type === 'BOSS' ? 'BOSS' : 'EVENT',
      activeEvent: event
    }));
  };

  const resolveEvent = (usedDice: Die[], auraTypes: DieType[]) => {
    // Base Impact
    let corruptionGain = 5;
    let goldGain = 20;

    // Dice Impact (Instant)
    usedDice.forEach(die => {
      if (die.type === 'GOLD') goldGain += die.value * 5;
      if (die.type === 'CLOVER') corruptionGain -= die.value;
      if (die.type === 'CORRUPTION') corruptionGain += die.value * 2;
      if (die.type === 'WILD') { goldGain += 10; corruptionGain -= 2; }
    });

    // Aura Passives (Applied every node)
    state.auraSlots.forEach(type => {
      if (type === 'GOLD') goldGain += 5;
      if (type === 'CLOVER') corruptionGain -= 2;
      if (type === 'CORRUPTION') corruptionGain += 3;
      if (type === 'WILD') { goldGain += 3; corruptionGain -= 1; }
    });

    // Trait Impact
    if (state.leprechaun?.traits.some(t => t.name === 'Gilded Tongue')) {
      goldGain = Math.floor(goldGain * 1.2);
    }
    if (state.leprechaun?.traits.some(t => t.name === 'Soured Stout')) {
      corruptionGain = Math.floor(corruptionGain * 1.15);
    }

    // Handle Aura FIFO (New aura types replace old ones if slots are full)
    // We prepend new ones so they are more visible, and slice to 3
    const newAura = [...auraTypes, ...state.auraSlots].slice(0, 3);

    const nextNode = state.nodeIndex + 1;
    const newCorruption = Math.max(0, Math.min(100, state.corruption + corruptionGain));
    
    if (newCorruption >= 100) {
      setState(prev => ({ ...prev, status: 'LOST', corruption: 100 }));
      return;
    }

    setState(prev => ({
      ...prev,
      status: 'PLAYING',
      gold: prev.gold + goldGain,
      corruption: newCorruption,
      nodeIndex: nextNode,
      currentEvents: generateEvents(nextNode),
      activeEvent: null,
      auraSlots: newAura as DieType[]
    }));
  };

  if (state.status === 'STARTING') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-12 animate-bounce">
          <Clover size={80} className="text-primary mx-auto filter drop-shadow-[0_0_15px_rgba(25,179,87,0.5)]" />
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase italic text-primary">Emerald Gambit</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl">
          A high-stakes roguelite where every roll could lead to fortune or corruption. 
          Manage your Aura, avoid the mist, and claim the gold.
        </p>
        <Button onClick={startRun} size="lg" className="h-16 px-12 text-2xl font-bold emerald-glow">
          <Sparkles className="mr-2" /> Start Run
        </Button>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background selection:bg-primary/30 pb-20">
        <StatusBar state={state} />
        
        <div className="flex flex-col lg:flex-row max-w-7xl mx-auto gap-4 relative">
          <AuraPanel auraSlots={state.auraSlots} />
          
          <main className="flex-1 max-w-4xl mx-auto w-full">
            <EventSystem 
              state={state} 
              onSelectEvent={selectEvent}
              onResolveEvent={resolveEvent}
            />
          </main>
        </div>

        {state.status === 'LOST' && (
          <GameOver onRestart={startRun} onHome={returnToTavern} />
        )}

        <footer className="fixed bottom-0 w-full p-4 border-t border-border bg-card/50 backdrop-blur-sm z-40">
          <div className="max-w-6xl mx-auto flex justify-between items-center text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            <span>St. Patrick's Mysticism Edition</span>
            <span>Meta-Level: 1</span>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
