"use client"

import { useState } from "react";
import { Die, DieType } from "@/lib/game-types";
import { rollDice } from "@/lib/game-logic";
import { Button } from "@/components/ui/button";
import { Sparkles, Dices, Clover, Coins, Skull, ArrowRight } from "lucide-react";

interface DiceControllerProps {
  onRollComplete: (used: Die[], aura: DieType[]) => void;
}

export function DiceController({ onRollComplete }: DiceControllerProps) {
  const [isRolling, setIsRolling] = useState(false);
  const [currentRoll, setCurrentRoll] = useState<Die[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleRoll = () => {
    setIsRolling(true);
    setTimeout(() => {
      const newRoll = rollDice(4, ['GOLD', 'CLOVER', 'CORRUPTION', 'WILD']);
      setCurrentRoll(newRoll);
      setIsRolling(false);
      setSelectedIds([]);
    }, 600);
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(i => i !== id));
    } else {
      if (selectedIds.length < 2) {
        setSelectedIds(prev => [...prev, id]);
      }
    }
  };

  const confirm = () => {
    const used = currentRoll.filter(d => selectedIds.includes(d.id));
    const aura = currentRoll.filter(d => !selectedIds.includes(d.id)).map(d => d.type);
    onRollComplete(used, aura);
    setCurrentRoll([]);
  };

  const renderDieIcon = (type: DieType) => {
    switch (type) {
      case 'GOLD': return <Coins />;
      case 'CLOVER': return <Clover />;
      case 'CORRUPTION': return <Skull />;
      case 'WILD': return <Sparkles />;
    }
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

  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-2xl max-w-md mx-auto w-full">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-primary mb-1">Roll Your Luck</h3>
        <p className="text-sm text-muted-foreground italic">
          Select 2 dice for <span className="text-primary font-bold">Instant Impact</span>.
          <br />
          Others become <span className="text-accent font-bold">Aura</span> (Passive Bonuses).
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {currentRoll.length === 0 ? (
          <div className="col-span-2 h-32 flex items-center justify-center bg-muted/30 rounded-lg border-2 border-dashed border-border">
             <Button onClick={handleRoll} disabled={isRolling} className="gap-2 h-14 px-8 text-lg emerald-glow">
              <Dices /> {isRolling ? 'Rolling...' : 'Throw Dice'}
            </Button>
          </div>
        ) : (
          currentRoll.map((die) => {
            const isSelected = selectedIds.includes(die.id);
            return (
              <button
                key={die.id}
                onClick={() => toggleSelect(die.id)}
                className={`group relative h-32 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                  isSelected 
                    ? 'bg-primary border-accent scale-105 shadow-lg' 
                    : 'bg-secondary border-border hover:border-primary/50'
                }`}
              >
                <div className="text-3xl mb-1">{renderDieIcon(die.type)}</div>
                <span className="text-xs font-black uppercase tracking-widest">{die.type}</span>
                <div className={`mt-2 px-2 py-0.5 rounded text-[10px] font-bold ${isSelected ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {isSelected ? getImpactText(die) : "Aura Slot"}
                </div>
                {!isSelected && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-xl transition-opacity">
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
            disabled={selectedIds.length !== 2}
            className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 gold-glow font-bold"
          >
            {selectedIds.length === 2 ? "Confirm Selections" : `Select ${2 - selectedIds.length} More`}
          </Button>
        </div>
      )}
    </div>
  );
}
