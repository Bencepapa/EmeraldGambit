"use client"

import { DieType } from "@/lib/game-types";
import { Sparkles, Coins, Clover, Zap, Skull } from "lucide-react";

interface AuraPanelProps {
  auraSlots: DieType[];
}

export function AuraPanel({ auraSlots }: AuraPanelProps) {
  const renderIcon = (type: DieType) => {
    switch (type) {
      case 'GOLD': return <Coins className="text-accent" />;
      case 'CLOVER': return <Clover className="text-primary" />;
      case 'CORRUPTION': return <Skull className="text-destructive" />;
      case 'WILD': return <Sparkles className="text-primary" />;
    }
  };

  return (
    <div className="fixed left-6 top-32 hidden lg:flex flex-col gap-4">
      <div className="p-2 bg-card rounded-xl border border-border">
        <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 text-center">Active Aura</h3>
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((idx) => (
            <div 
              key={idx} 
              className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-all ${
                auraSlots[idx] 
                  ? 'bg-secondary border-primary gold-glow' 
                  : 'bg-muted border-dashed border-muted-foreground/30 opacity-50'
              }`}
            >
              {auraSlots[idx] && renderIcon(auraSlots[idx])}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}