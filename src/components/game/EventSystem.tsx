"use client"

import { GameEvent, RunState, Die, MetaState } from "@/lib/game-types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DiceController } from "./DiceController";
import { AlertTriangle, Sparkles, Map, ChevronRight, Trophy } from "lucide-react";

interface EventSystemProps {
  state: RunState;
  meta: MetaState;
  onSelectEvent: (event: GameEvent) => void;
  onResolveEvent: (usedDice: Die[], auraTypes: string[]) => void;
}

export function EventSystem({ state, meta, onSelectEvent, onResolveEvent }: EventSystemProps) {
  const { status, currentEvents, activeEvent } = state;

  if (status === 'PLAYING') {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-3">
          <Map className="text-primary" /> Choose Your Path
        </h2>
        <div className={`grid gap-6 ${currentEvents.length > 3 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
          {currentEvents.map((event) => (
            <Card 
              key={event.id} 
              className={`hover:border-primary transition-all cursor-pointer group hover:-translate-y-2 bg-card/50 backdrop-blur-sm ${event.type === 'LEGENDARY' ? 'border-accent gold-glow' : ''}`}
              onClick={() => onSelectEvent(event)}
            >
              <CardHeader className="text-center">
                <div className={`mx-auto mb-4 w-12 h-12 rounded-full bg-secondary flex items-center justify-center transition-transform group-hover:scale-110 ${event.type === 'LEGENDARY' ? 'text-accent' : 'text-primary'}`}>
                  {event.type === 'RISK' && <AlertTriangle />}
                  {(event.type === 'FORTUNE' || event.type === 'MYSTERY') && <Sparkles />}
                  {event.type === 'LEGENDARY' && <Trophy />}
                </div>
                <Badge className="w-fit mx-auto mb-2" variant={event.type === 'LEGENDARY' ? 'accent' : 'default'}>{event.type}</Badge>
                <CardTitle className="text-lg">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">{event.description}</CardDescription>
                <Button variant="ghost" className="w-full mt-4 group-hover:text-primary">
                  Venture Forth <ChevronRight size={14}/>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (status === 'EVENT' || status === 'BOSS') {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="mb-8 text-center">
           <div className={`mx-auto mb-6 w-20 h-20 rounded-full flex items-center justify-center border-4 ${status === 'BOSS' || activeEvent?.type === 'LEGENDARY' ? 'border-accent gold-glow' : 'border-primary emerald-glow'}`}>
            {status === 'BOSS' ? <AlertTriangle size={40} className="text-accent"/> : <Sparkles size={40} className="text-primary"/>}
          </div>
          <h2 className="text-3xl font-bold mb-4">{activeEvent?.title}</h2>
          <p className="text-lg text-muted-foreground italic mb-10 leading-relaxed">
            "{activeEvent?.description}"
          </p>
        </div>

        <DiceController 
          meta={meta}
          onRollComplete={(used, aura) => onResolveEvent(used, aura)} 
        />
      </div>
    );
  }

  return null;
}

function Badge({ children, className, variant = 'default' }: { children: React.ReactNode, className?: string, variant?: 'default' | 'accent' }) {
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border ${variant === 'accent' ? 'bg-accent/20 text-accent border-accent/20' : 'bg-secondary text-primary border-primary/20'} ${className}`}>
      {children}
    </span>
  );
}
