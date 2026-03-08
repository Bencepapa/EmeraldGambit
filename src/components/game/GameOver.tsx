"use client"

import { Button } from "@/components/ui/button";
import { Skull, RefreshCcw, Home } from "lucide-react";

interface GameOverProps {
  onRestart: () => void;
  onHome: () => void;
}

export function GameOver({ onRestart, onHome }: GameOverProps) {
  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full animate-in fade-in zoom-in duration-500">
        <div className="mb-8 relative">
          <div className="w-24 h-24 rounded-full bg-destructive/20 border-4 border-destructive flex items-center justify-center mx-auto relative z-10">
            <Skull size={48} className="text-destructive" />
          </div>
          <div className="absolute inset-0 bg-destructive/20 blur-3xl rounded-full scale-150"></div>
        </div>
        
        <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter">Luck Ran Out</h1>
        <p className="text-muted-foreground mb-10 text-lg">
          The corruption was too deep. Your leprechaun has lost their way in the mists.
        </p>

        <div className="flex flex-col gap-4">
          <Button onClick={onRestart} className="h-14 text-lg font-bold gap-3 emerald-glow">
            <RefreshCcw size={20}/> Try Your Fortune Again
          </Button>
          <Button 
            variant="outline" 
            onClick={onHome}
            className="h-12 border-muted-foreground/30 hover:bg-muted/10"
          >
            <Home size={18} className="mr-2"/> Return to Tavern
          </Button>
        </div>
      </div>
    </div>
  );
}
