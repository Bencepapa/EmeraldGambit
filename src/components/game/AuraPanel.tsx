"use client"

import { DieType } from "@/lib/game-types";
import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface AuraPanelProps {
  auraSlots: DieType[];
  maxSlots?: number;
}

export function AuraPanel({ auraSlots, maxSlots = 3 }: AuraPanelProps) {
  const getDiceImage = (type: DieType) => {
    const mapping: Record<DieType, string> = {
      GOLD: 'dice-gold',
      CLOVER: 'dice-clover',
      CORRUPTION: 'dice-corruption',
      WILD: 'dice-wild'
    };
    return PlaceHolderImages.find(img => img.id === mapping[type])?.imageUrl || null;
  };

  const getAuraInfo = (type: DieType) => {
    switch (type) {
      case 'GOLD': return { name: 'Gilded Aura', effect: '+5 Gold per node' };
      case 'CLOVER': return { name: 'Lucky Aura', effect: '-2 Corruption per node' };
      case 'CORRUPTION': return { name: 'Cursed Aura', effect: '+3 Corruption per node' };
      case 'WILD': return { name: 'Prismatic Aura', effect: '+3 Gold, -1 Corruption' };
    }
  };

  let totalGold = 0;
  let totalCorruption = 0;
  auraSlots.forEach(type => {
    if (type === 'GOLD') totalGold += 5;
    if (type === 'CLOVER') totalCorruption -= 2;
    if (type === 'CORRUPTION') totalCorruption += 3;
    if (type === 'WILD') { totalGold += 3; totalCorruption -= 1; }
  });

  const auraContent = (
    <div className="p-4 bg-card rounded-xl border border-border w-full lg:w-44">
      <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 text-center flex items-center justify-center gap-1">
        Aura Slots ({auraSlots.length}/{maxSlots}) <Info size={12}/>
      </h3>
      
      <div className={`grid grid-cols-2 lg:flex lg:flex-col justify-center gap-3 mb-4`}>
        {Array.from({ length: maxSlots }).map((_, idx) => {
          const type = auraSlots[idx];
          const info = type ? getAuraInfo(type) : null;
          const imageUrl = type ? getDiceImage(type) : null;
          
          return (
            <Popover key={idx}>
              <PopoverTrigger asChild>
                <div 
                  className={`w-12 h-12 mx-auto rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer overflow-hidden ${
                    type 
                      ? 'bg-secondary border-primary gold-glow aura-slot-enter' 
                      : 'bg-muted border-dashed border-muted-foreground/30 opacity-50'
                  } hover:scale-110`}
                >
                  {type && imageUrl && (
                    <Image 
                      src={imageUrl} 
                      alt={type} 
                      width={48} 
                      height={48} 
                      className="object-cover"
                      data-ai-hint={type.toLowerCase() + " dice"}
                    />
                  )}
                </div>
              </PopoverTrigger>
              {info && (
                <PopoverContent side="right" className="w-48">
                  <p className="font-bold text-sm">{info.name}</p>
                  <p className="text-xs text-muted-foreground">{info.effect}</p>
                </PopoverContent>
              )}
            </Popover>
          );
        })}
      </div>

      <div className="pt-3 border-t border-border space-y-1">
        <p className="text-[10px] text-muted-foreground uppercase text-center font-bold">Total Passives</p>
        <div className="flex flex-col text-[11px] font-bold items-center lg:items-start">
          {totalGold === 0 && totalCorruption === 0 && (
            <span className="text-muted-foreground/50 text-center w-full">No active effects</span>
          )}
          {totalGold !== 0 && <span className="text-accent flex items-center gap-1">+{totalGold} Gold</span>}
          {totalCorruption !== 0 && (
            <span className={totalCorruption < 0 ? "text-primary flex items-center gap-1" : "text-destructive flex items-center gap-1"}>
              {totalCorruption > 0 ? "+" : ""}{totalCorruption} Corrupt.
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed left-6 top-32 hidden lg:block">
        {auraContent}
      </div>
      <div className="lg:hidden px-4 pt-4">
        <Card className="bg-card/50 border-border/50">
          {auraContent}
        </Card>
      </div>
    </>
  );
}