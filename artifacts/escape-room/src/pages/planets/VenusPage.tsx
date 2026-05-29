import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { planetColors } from "../../data/gameData";
import { motion } from "framer-motion";

export default function VenusPage() {
  const { t } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [foundCount, setFoundCount] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  
  // Fake differences tracking for demo
  const [diff1, setDiff1] = useState(false);
  const [diff2, setDiff2] = useState(false);
  const [diff3, setDiff3] = useState(false);

  const handleClickDiff = (diffNum: number) => {
    if (diffNum === 1 && !diff1) { setDiff1(true); setFoundCount(p=>p+1); }
    if (diffNum === 2 && !diff2) { setDiff2(true); setFoundCount(p=>p+1); }
    if (diffNum === 3 && !diff3) { setDiff3(true); setFoundCount(p=>p+1); }

    if (foundCount + 1 === 3) {
      setTimeout(() => {
        completePlanet("venus");
        setLocation("/solar-system");
      }, 1500);
    }
  };

  const handleMiss = () => {
    setFailedAttempts(prev => prev + 1);
  };

  return (
    <PlanetLayout title={t("venus")} color={planetColors.venus} progress={(foundCount / 3) * 100}>
      <p className="text-xl text-muted-foreground mb-4 text-center max-w-2xl">
        {t("instructions_venus")}
      </p>
      
      <div className="mb-4 text-2xl font-bold text-primary">Found: {foundCount} / 3</div>

      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl relative select-none">
        {/* Image 1 (Base) */}
        <div className="flex-1 bg-background border border-border rounded-xl aspect-video relative overflow-hidden flex items-center justify-center text-muted-foreground">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614935151651-0bea6508abb0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale blur-sm" />
          <span className="z-10 bg-black/80 px-4 py-2 rounded">Original Image</span>
        </div>

        {/* Image 2 (Interactive) */}
        <div 
          className="flex-1 bg-background border border-border rounded-xl aspect-video relative overflow-hidden cursor-crosshair flex items-center justify-center"
          onClick={handleMiss}
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614935151651-0bea6508abb0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale blur-sm pointer-events-none" />
          <span className="z-10 bg-black/80 px-4 py-2 rounded pointer-events-none">Altered Image (Click differences here)</span>
          
          {/* Fake difference hotspots */}
          <div 
            className="absolute top-[20%] left-[30%] w-16 h-16 rounded-full border-4 border-transparent hover:bg-white/10"
            onClick={(e) => { e.stopPropagation(); handleClickDiff(1); }}
          >
            {diff1 && <div className="absolute inset-0 border-4 border-red-500 rounded-full scale-150 animate-pulse" />}
          </div>
          
          <div 
            className="absolute top-[60%] left-[70%] w-16 h-16 rounded-full border-4 border-transparent hover:bg-white/10"
            onClick={(e) => { e.stopPropagation(); handleClickDiff(2); }}
          >
            {diff2 && <div className="absolute inset-0 border-4 border-red-500 rounded-full scale-150 animate-pulse" />}
          </div>
          
          <div 
            className="absolute top-[40%] right-[10%] w-16 h-16 rounded-full border-4 border-transparent hover:bg-white/10"
            onClick={(e) => { e.stopPropagation(); handleClickDiff(3); }}
          >
            {diff3 && <div className="absolute inset-0 border-4 border-red-500 rounded-full scale-150 animate-pulse" />}
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl mt-8">
        <HintSystem 
          attempts={failedAttempts} 
          hints={{
            small: "Look at the top left, bottom right, and middle right.",
            big: "Just click randomly on the right image if you have to!",
            answer: "The differences are at (top-left 30%), (bottom-right 70%), and (middle-right 90%)."
          }} 
        />
      </div>
    </PlanetLayout>
  );
}
