import React from "react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

interface PlanetLayoutProps {
  title: string;
  color: string;
  progress?: number;
  children: React.ReactNode;
}

export function PlanetLayout({ title, color, progress, children }: PlanetLayoutProps) {
  return (
    <div className="min-h-[100dvh] p-4 md:p-8 max-w-5xl mx-auto flex flex-col">
      <div className="mb-4 md:mb-6">
        <h1
          className="text-3xl md:text-5xl font-bold mb-2 uppercase tracking-widest text-center w-full"
          style={{ 
            color, 
            textShadow: `0 0 20px ${color}80, 0 0 40px ${color}40` 
          }}
        >
          {title}
        </h1>
        {progress !== undefined && (
          <div className="space-y-2">
            <Progress value={progress} className="h-3" style={{ '--progress-background': color } as any} />
          </div>
        )}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="flex-1 flex flex-col items-center w-full bg-card/40 backdrop-blur-xl p-3 md:p-6 rounded-3xl border shadow-2xl relative overflow-hidden"
        style={{ borderColor: `${color}40` }}
      >
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ background: `radial-gradient(circle at center, ${color}, transparent 70%)` }}
        />
        <div className="relative z-10 w-full flex flex-col items-center overflow-y-auto">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
