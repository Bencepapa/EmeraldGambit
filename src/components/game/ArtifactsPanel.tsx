"use client"

import { Artifact } from "@/lib/game-types";
import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card } from "@/components/ui/card";
import Image from "next/image";

interface ArtifactsPanelProps {
  artifacts: Artifact[];
  activeTriggers?: string[];
}

export function ArtifactsPanel({ artifacts, activeTriggers = [] }: ArtifactsPanelProps) {
  const artifactContent = (
    <div className="p-4 bg-card rounded-xl border border-border w-full lg:w-44">
      <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 text-center flex items-center justify-center gap-1">
        Artifacts ({artifacts.length}) <Info size={12}/>
      </h3>
      
      <div className={`grid grid-cols-2 lg:flex lg:flex-col justify-center gap-3`}>
        {artifacts.length === 0 && (
          <div className="text-[10px] text-muted-foreground italic text-center py-4">
            No artifacts found
          </div>
        )}
        {artifacts.map((artifact) => {
          const isActive = activeTriggers.includes(artifact.id);
          
          return (
            <Popover key={artifact.id}>
              <PopoverTrigger asChild>
                <div 
                  className={`w-12 h-12 mx-auto rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer overflow-hidden ${
                    isActive 
                      ? 'border-accent bg-accent/20 dice-shake scale-110' 
                      : 'bg-secondary border-border hover:border-primary/50'
                  }`}
                >
                  <Image 
                    src={artifact.imageUrl} 
                    alt={artifact.name} 
                    width={48} 
                    height={48} 
                    className="object-cover"
                    data-ai-hint="magic artifact"
                  />
                </div>
              </PopoverTrigger>
              <PopoverContent side="right" className="w-48">
                <p className="font-bold text-sm text-accent">{artifact.name}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{artifact.description}</p>
              </PopoverContent>
            </Popover>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed left-6 top-[400px] hidden lg:block">
        {artifactContent}
      </div>
      <div className="lg:hidden px-4 pt-2">
        <Card className="bg-card/50 border-border/50">
          {artifactContent}
        </Card>
      </div>
    </>
  );
}
