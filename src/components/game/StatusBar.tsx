"use client"

import { RunState } from "@/lib/game-types";
import { Progress } from "@/components/ui/progress";
import { Coins, Skull } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface StatusBarProps {
  state: RunState;
}

export function StatusBar({ state }: StatusBarProps) {
  const { leprechaun, corruption, gold, nodeIndex } = state;

  if (!leprechaun) return null;

  return (
    <div className="w-full bg-card/80 backdrop-blur-md border-b border-border p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 rounded-full border-2 border-primary overflow-hidden bg-muted">
            <img src={leprechaun.portrait} alt={leprechaun.name} className="object-cover" />
          </div>
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              {leprechaun.name} <span className="text-primary text-sm font-normal italic">{leprechaun.title}</span>
            </h2>
            <div className="flex gap-2 mt-1">
              {leprechaun.traits.map((t, idx) => (
                <Tooltip key={idx}>
                  <TooltipTrigger asChild>
                    <Badge variant={t.type === 'BUFF' ? 'default' : 'destructive'} className="text-[10px] py-0 cursor-help">
                      {t.name}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-xs opacity-80">{t.description}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-md w-full">
          <div className="flex justify-between mb-1 text-sm font-medium">
            <span className="flex items-center gap-1 text-destructive"><Skull size={14}/> Corruption</span>
            <span className={corruption > 75 ? "text-destructive" : "text-muted-foreground"}>{corruption}%</span>
          </div>
          <Progress value={corruption} className="h-2 bg-secondary" indicatorClassName={corruption > 75 ? "bg-destructive" : "bg-primary"} />
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <span className="text-xs text-muted-foreground uppercase tracking-tighter">Gold</span>
            <div className="flex items-center gap-1 text-accent font-bold text-xl">
              <Coins size={20} /> {gold}
            </div>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs text-muted-foreground uppercase tracking-tighter">Node</span>
            <div className="text-primary font-bold text-xl">
              {nodeIndex}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
