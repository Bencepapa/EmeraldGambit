"use client"

import { useState } from "react";
import { Die, DieType, MetaState, EventType } from "@/lib/game-types";
import { rollDice } from "@/lib/game-logic";
import { Button } from "@/components/ui/button";
import { Dices, ArrowRight } from "lucide-react";
import Image from "next/image";

interface DiceControllerProps {
  meta: MetaState;
  eventType?: EventType;
  onRollComplete: (used: Die[], aura: DieType[], fullRoll: Die[]) => void;
}

export function DiceController({ meta, eventType, onRollComplete }: DiceControllerProps) {
  const [isRolling, setIsRolling] = useState(false);
  const [isResolving, setIsResolving] = useState(false);
  const [currentRoll, setCurrentRoll] = useState<Die[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleRoll = () => {
    setIsRolling(true);
    setTimeout(() => {
      const newRoll = rollDice(4, meta, eventType);
      setCurrentRoll(newRoll);
      setIsRolling(false);
      setSelectedIds([]);
    }, 600);
  };

  const toggleSelect = (id: string) => {
    if (isResolving) return;
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(i => i !== id));
    } else {
      if (selectedIds.length < 2) {
        setSelectedIds(prev => [...prev, id]);
      }
    }
  };

  const confirm = () => {
    setIsResolving(true);
    // Allow animation to play before triggering state update in parent
    setTimeout(() => {
      const used = currentRoll.filter(d => selectedIds.includes(d.id));
      const aura = currentRoll.filter(d => !selectedIds.includes(d.id)).map(d => d.type);
      onRollComplete(used, aura, currentRoll);
      setCurrentRoll([]);
      setIsResolving(false);
    }, 600);
  };

  const getImpactText = (die: Die) => {
    switch (die.type) {
      case 'GOLD': return `+${die.value * 5} Gold`;
      case 'CLOVER': return `-${die.value} Corrupt.`;
      case 'CORRUPTION': return `+${die.value * 2} Corrupt.`;
      case 'WILD': return `+10G / -2C`;
    }
  };

  const getAuraImpactText = (type: DieType) => {
    switch (type) {
      case 'GOLD': return `+5G per node`;
      case 'CLOVER': return `-2C per node`;
      case 'CORRUPTION': return `+3C per node`;
      case 'WILD': return `+3G / -1C per node`;
    }
  };

  const getImageHint = (type: DieType) => {
    switch (type) {
      case 'GOLD': return 'gold dice';
      case 'CLOVER': return 'clover dice';
      case 'CORRUPTION': return 'skull dice';
      case 'WILD': return 'magic dice';
    }
  };

  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-2xl max-w-md mx-auto w-full relative overflow-hidden">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-primary mb-1">Roll Your Luck</h3>
        <p className="text-sm text-muted-foreground italic">
          Select 2 dice for <span className="text-primary font-bold">Instant Impact</span>.
          <br />
          Others become <span className="text-accent font-bold">Aura</span>.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {currentRoll.length === 0 ? (
          <div className="col-span-2 h-32 flex items-center justify-center bg-muted/30 rounded-lg border-2 border-dashed border-border">
             <Button onClick={handleRoll} disabled={isRolling} className="gap-2 h-14 px-8 text-lg emerald-glow transition-all hover:scale-105">
              <Dices /> {isRolling ? 'Rolling...' : 'Throw Dice'}
            </Button>
          </div>
        ) : (
          currentRoll.map((die) => {
            const isSelected = selectedIds.includes(die.id);
            const animationClass = isResolving 
              ? (isSelected ? "animate-fly-status" : "animate-fly-aura") 
              : "";

            return (
              <button
                key={die.id}
                onClick={() => toggleSelect(die.id)}
                disabled={isResolving}
                className={`group relative h-40 rounded-xl border-2 overflow-hidden transition-all ${animationClass} ${
                  isSelected 
                    ? 'border-accent scale-105 shadow-lg' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="absolute inset-0">
                  {die.imageUrl ? (
                    <Image 
                      src={die.imageUrl} 
                      alt={die.type} 
                      fill 
                      className={`object-cover transition-opacity ${isSelected ? 'opacity-100' : 'opacity-60 group-hover:opacity-80'}`}
                      data-ai-hint={getImageHint(die.type)}
                    />
                  ) : (
                    <div className="w-full h-full bg-muted" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-2 flex flex-col items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">{die.type}</span>
                  <div className={`mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${isSelected ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                    {isSelected ? getImpactText(die) : "Aura Slot"}
                  </div>
                </div>

                {!isSelected && !isResolving && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="text-[10px] text-white font-bold text-center px-2">
                      Will grant:<br/>{getAuraImpactText(die.type)}
                    </span>
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>

      {currentRoll.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            <span>{selectedIds.length} Kept</span>
            <ArrowRight size={14}/>
            <span>{currentRoll.length - selectedIds.length} To Aura</span>
          </div>
          <Button 
            onClick={confirm} 
            disabled={selectedIds.length !== 2 || isResolving}
            className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 gold-glow font-bold transition-all disabled:opacity-50"
          >
            {isResolving ? "Resolving Luck..." : (selectedIds.length === 2 ? "Confirm Selections" : `Select ${2 - selectedIds.length} More`)}
          </Button>
        </div>
      )}
    </div>
  );
}
