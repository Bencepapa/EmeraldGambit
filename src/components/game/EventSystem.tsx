"use client"

import { GameEvent, RunState, Die, MetaState } from "@/lib/game-types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DiceController } from "./DiceController";
import { Map, ChevronRight } from "lucide-react";
import Image from "next/image";

interface EventSystemProps {
  state: RunState;
  meta: MetaState;
  onSelectEvent: (event: GameEvent) => void;
  onResolveEvent: (usedDice: Die[], auraTypes: string[]) => void;
}

export function EventSystem({ state, meta, onSelectEvent, onResolveEvent }: EventSystemProps) {
  const { status, currentEvents, activeEvent } = state;

  const getImageHint = (type: string) => {
    switch(type) {
      case 'RISK': return 'dark forest';
      case 'FORTUNE': return 'clover field';
      case 'MYSTERY': return 'mysterious bridge';
      case 'LEGENDARY': return 'rainbow gold';
      case 'BOSS': return 'mechanical monster';
      default: return 'magic forest';
    }
  };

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
              className={`overflow-hidden hover:border-primary transition-all cursor-pointer group hover:-translate-y-2 bg-card/50 backdrop-blur-sm ${event.type === 'LEGENDARY' ? 'border-accent gold-glow' : ''}`}
              onClick={() => onSelectEvent(event)}
            >
              <div className="relative h-48 w-full">
                {event.imageUrl ? (
                  <Image 
                    src={event.imageUrl} 
                    alt={event.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint={getImageHint(event.type)}
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">{event.type}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2">
                  <Badge variant={event.type === 'LEGENDARY' ? 'accent' : 'default'}>{event.type}</Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="text-lg">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <CardDescription className="text-xs leading-relaxed">{event.description}</CardDescription>
                <Button variant="ghost" size="sm" className="w-full mt-4 group-hover:text-primary p-0">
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
           <div className={`mx-auto mb-6 w-32 h-48 rounded-xl overflow-hidden border-4 shadow-xl ${status === 'BOSS' || activeEvent?.type === 'LEGENDARY' ? 'border-accent gold-glow' : 'border-primary emerald-glow'}`}>
            {activeEvent?.imageUrl ? (
              <Image 
                src={activeEvent.imageUrl} 
                alt={activeEvent.title || 'Event'} 
                width={128}
                height={192}
                className="object-cover w-full h-full"
                data-ai-hint={getImageHint(activeEvent.type || '')}
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center" />
            )}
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