"use client"

import { useState, useEffect } from "react";
import { RunState, MetaState } from "@/lib/game-types";
import { Progress } from "@/components/ui/progress";
import { Coins, Skull, Info, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface StatusBarProps {
  state: RunState;
  meta: MetaState;
}

export function StatusBar({ state, meta }: StatusBarProps) {
  const { leprechaun, corruption, gold, nodeIndex } = state;
  const targetGold = meta.level === 1 ? 200 : 500;
  
  const [pulseGold, setPulseGold] = useState(false);
  const [pulseCorruption, setPulseCorruption] = useState(false);

  useEffect(() => {
    if (gold > 0) {
      setPulseGold(true);
      const timer = setTimeout(() => setPulseGold(false), 400);
      return () => clearTimeout(timer);
    }
  }, [gold]);

  useEffect(() => {
    if (corruption > 0) {
      setPulseCorruption(true);
      const timer = setTimeout(() => setPulseCorruption(false), 400);
      return () => clearTimeout(timer);
    }
  }, [corruption]);

  if (!leprechaun) return null;

  return (
    <div className="w-full bg-card/80 backdrop-blur-md border-b border-border p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 rounded-full border-2 border-primary overflow-hidden bg-muted shrink-0 transition-transform hover:scale-110">
            <img src={leprechaun.portrait} alt={leprechaun.name} className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-bold flex items-center gap-2 truncate">
              {leprechaun.name} <span className="text-primary text-sm font-normal italic hidden sm:inline">{leprechaun.title}</span>
            </h2>
            <div className="flex flex-wrap gap-2 mt-1">
              {leprechaun.traits.map((t, idx) => (
                <Popover key={idx}>
                  <PopoverTrigger asChild>
                    <Badge variant={t.type === 'BUFF' ? 'default' : 'destructive'} className="text-[10px] py-0 cursor-pointer flex items-center gap-1 hover:brightness-110">
                      {t.name} <Info size={8} />
                    </Badge>
                  </PopoverTrigger>
                  <PopoverContent side="bottom" className="w-64 p-3 bg-popover border-primary/20">
                    <p className="font-bold text-sm mb-1">{t.name}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{t.description}</p>
                  </PopoverContent>
                </Popover>
              ))}
            </div>
          </div>
        </div>

        <div className={`flex-1 max-w-md w-full px-2 transition-all ${pulseCorruption ? 'animate-pulse-primary scale-105' : ''}`}>
          <div className="flex justify-between mb-1 text-sm font-medium">
            <span className="flex items-center gap-1 text-destructive"><Skull size={14}/> Corruption</span>
            <span className={corruption > 75 ? "text-destructive font-bold" : "text-muted-foreground"}>{corruption}%</span>
          </div>
          <Progress 
            value={corruption} 
            className="h-2 bg-secondary" 
            indicatorClassName={corruption > 75 ? "bg-destructive shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-primary"} 
          />
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className={`flex flex-col items-center transition-all ${pulseGold ? 'animate-pulse-accent scale-110' : ''}`}>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Goal</span>
            <div className={`flex items-center gap-1 font-bold text-xl ${pulseGold ? 'text-white' : 'text-accent'}`}>
               <Target size={16} /> {gold} / {targetGold}
            </div>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Node</span>
            <div className="text-primary font-bold text-xl">
              {nodeIndex}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}