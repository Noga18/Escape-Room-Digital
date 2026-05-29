import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { PlanetLayout } from "../../components/PlanetLayout";
import { robotParts, planetColors } from "../../data/gameData";
import { motion, Reorder } from "framer-motion";
import { Bot } from "lucide-react";

export default function MercuryPage() {
  const { t } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [placedParts, setPlacedParts] = useState<string[]>([]);
  const [availableParts, setAvailableParts] = useState(robotParts);

  const handlePlacePart = (partId: string) => {
    setPlacedParts(prev => [...prev, partId]);
    setAvailableParts(prev => prev.filter(p => p.id !== partId));

    if (placedParts.length + 1 === robotParts.length) {
      setTimeout(() => {
        completePlanet("mercury");
        setLocation("/victory");
      }, 2000);
    }
  };

  return (
    <PlanetLayout title={t("mercury")} color={planetColors.mercury} progress={(placedParts.length / robotParts.length) * 100}>
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        {t("instructions_mercury")}
      </p>

      <div className="flex flex-col md:flex-row gap-12 w-full max-w-6xl items-center justify-center">
        
        {/* Available Parts */}
        <div className="flex-1 flex flex-wrap gap-4 justify-center md:justify-start">
          {availableParts.map(part => (
            <motion.div 
              key={part.id}
              layoutId={part.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-card border-2 border-primary/50 text-primary-foreground p-4 rounded-xl cursor-pointer hover:bg-primary/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
              onClick={() => handlePlacePart(part.id)}
            >
              {part.label}
            </motion.div>
          ))}
        </div>

        {/* Robot Silhouette */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-[500px] w-full max-w-[400px] border-4 border-dashed border-border rounded-3xl p-8 relative bg-black/20">
          <Bot className="absolute inset-0 w-full h-full text-white/5 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-4 items-center">
            {placedParts.includes('head') && (
              <motion.div layoutId="head" className="w-24 h-24 bg-gray-400 rounded-lg border-4 border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
            )}
            
            <div className="flex gap-4 items-center">
              {placedParts.includes('leftArm') ? (
                <motion.div layoutId="leftArm" className="w-12 h-32 bg-gray-400 rounded-full border-4 border-gray-600" />
              ) : <div className="w-12 h-32" />}
              
              {placedParts.includes('torso') ? (
                <motion.div layoutId="torso" className="w-32 h-40 bg-gray-300 rounded-2xl border-4 border-gray-600" />
              ) : <div className="w-32 h-40" />}
              
              {placedParts.includes('rightArm') ? (
                <motion.div layoutId="rightArm" className="w-12 h-32 bg-gray-400 rounded-full border-4 border-gray-600" />
              ) : <div className="w-12 h-32" />}
            </div>

            <div className="flex gap-4">
              {placedParts.includes('leftLeg') ? (
                <motion.div layoutId="leftLeg" className="w-12 h-32 bg-gray-500 rounded-b-xl border-4 border-gray-700" />
              ) : <div className="w-12 h-32" />}
              
              {placedParts.includes('rightLeg') ? (
                <motion.div layoutId="rightLeg" className="w-12 h-32 bg-gray-500 rounded-b-xl border-4 border-gray-700" />
              ) : <div className="w-12 h-32" />}
            </div>
            
            {placedParts.includes('antenna') && (
              <motion.div layoutId="antenna" className="absolute -top-12 w-2 h-16 bg-red-500 rounded-full animate-pulse" />
            )}
          </div>

          {placedParts.length === robotParts.length && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <div className="text-4xl font-bold text-green-400 drop-shadow-[0_0_20px_rgba(74,222,128,1)] bg-black/80 px-8 py-4 rounded-full border border-green-500">
                SYSTEM ONLINE
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </PlanetLayout>
  );
}
