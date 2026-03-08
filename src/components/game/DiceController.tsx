"use client"

import { useState } from "react";
import { Die, DieType } from "@/lib/game-types";
import { rollDice } from "@/lib/game-logic";
import { Button } from "@/components/ui/button";
import { Sparkles, Dices, Clover, Coins, Skull } from "lucide-react";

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

  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-2xl max-w-md mx-auto w-full">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-primary mb-1">Roll Your Luck</h3>
        <p className="text-sm text-muted-foreground">Select 2 dice to keep, others become Aura.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {currentRoll.length === 0 ? (
          <div className="col-span-2 h-32 flex items-center justify-center bg-muted/30 rounded-lg border-2 border-dashed border-border">
             <Button onClick={handleRoll} disabled={isRolling} className="gap-2 h-14 px-8 text-lg emerald-glow">
              <Dices /> {isRolling ? 'Rolling...' : 'Throw Dice'}
            </Button>
          </div>
        ) : (
          currentRoll.map((die) => (
            <button
              key={die.id}
              onClick={() => toggleSelect(die.id)}
              className={`h-24 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                selectedIds.includes(die.id) 
                  ? 'bg-primary border-accent scale-105 shadow-lg' 
                  : 'bg-secondary border-border hover:border-primary/50'
              }`}
            >
              <div className="text-3xl mb-1">{renderDieIcon(die.type)}</div>
              <span className="text-xs font-bold uppercase tracking-widest">{die.type}</span>
            </button>
          ))
        )}
      </div>

      {currentRoll.length > 0 && (
        <Button 
          onClick={confirm} 
          disabled={selectedIds.length === 0}
          className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 gold-glow font-bold"
        >
          Confirm Selections ({selectedIds.length}/2)
        </Button>
      )}
    </div>
  );
}