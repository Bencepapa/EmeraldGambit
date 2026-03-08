"use client"

import { DieType } from "@/lib/game-types";
import { Sparkles, Coins, Clover, Skull, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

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

  const getAuraInfo = (type: DieType) => {
    switch (type) {
      case 'GOLD': return { name: 'Gilded Aura', effect: '+5 Gold per node' };
      case 'CLOVER': return { name: 'Lucky Aura', effect: '-2 Corruption per node' };
      case 'CORRUPTION': return { name: 'Cursed Aura', effect: '+3 Corruption per node' };
      case 'WILD': return { name: 'Prismatic Aura', effect: '+3 Gold, -1 Corruption' };
    }
  };

  // Calculate totals
  let totalGold = 0;
  let totalCorruption = 0;
  auraSlots.forEach(type => {
    if (type === 'GOLD') totalGold += 5;
    if (type === 'CLOVER') totalCorruption -= 2;
    if (type === 'CORRUPTION') totalCorruption += 3;
    if (type === 'WILD') { totalGold += 3; totalCorruption -= 1; }
  });

  return (
    <div className="fixed left-6 top-32 hidden lg:flex flex-col gap-4">
      <div className="p-4 bg-card rounded-xl border border-border w-40">
        <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 text-center flex items-center justify-center gap-1">
          Active Aura <Info size={12}/>
        </h3>
        
        <div className="flex flex-col gap-3 mb-4">
          {[0, 1, 2].map((idx) => {
            const type = auraSlots[idx];
            const info = type ? getAuraInfo(type) : null;
            return (
              <Tooltip key={idx}>
                <TooltipTrigger asChild>
                  <div 
                    className={`w-12 h-12 mx-auto rounded-lg border-2 flex items-center justify-center transition-all cursor-help ${
                      type 
                        ? 'bg-secondary border-primary gold-glow' 
                        : 'bg-muted border-dashed border-muted-foreground/30 opacity-50'
                    }`}
                  >
                    {type && renderIcon(type)}
                  </div>
                </TooltipTrigger>
                {info && (
                  <TooltipContent side="right">
                    <p className="font-bold">{info.name}</p>
                    <p className="text-xs">{info.effect}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </div>

        {auraSlots.length > 0 && (
          <div className="pt-3 border-t border-border space-y-1">
            <p className="text-[10px] text-muted-foreground uppercase text-center font-bold">Total Passives</p>
            <div className="flex flex-col text-[11px] font-bold">
              {totalGold !== 0 && <span className="text-accent flex items-center gap-1"><Coins size={10}/> +{totalGold} Gold</span>}
              {totalCorruption !== 0 && (
                <span className={totalCorruption < 0 ? "text-primary flex items-center gap-1" : "text-destructive flex items-center gap-1"}>
                  <Skull size={10}/> {totalCorruption > 0 ? "+" : ""}{totalCorruption} Corrupt.
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
