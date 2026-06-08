import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { PlanetLayout } from "../../components/PlanetLayout";
import { planetColors } from "../../data/gameData";
import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const robotPartIds = ['head', 'torso', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg', 'antenna'] as const;
type RobotPartId = typeof robotPartIds[number];
type TranslationKey = 'robot_head' | 'robot_torso' | 'robot_left_arm' | 'robot_right_arm' | 'robot_left_leg' | 'robot_right_leg' | 'robot_antenna';

const partTranslationKeys: Record<RobotPartId, TranslationKey> = {
  head: 'robot_head',
  torso: 'robot_torso',
  leftArm: 'robot_left_arm',
  rightArm: 'robot_right_arm',
  leftLeg: 'robot_left_leg',
  rightLeg: 'robot_right_leg',
  antenna: 'robot_antenna',
};

export default function MercuryPage() {
  const { t } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [placedParts, setPlacedParts] = useState<RobotPartId[]>([]);
  const availableParts = robotPartIds.filter(id => !placedParts.includes(id));

  const handlePlacePart = (partId: RobotPartId) => {
    const newPlaced = [...placedParts, partId];
    setPlacedParts(newPlaced);

    if (newPlaced.length === robotPartIds.length) {
      setTimeout(() => {
        completePlanet("mercury");
        setLocation("/victory");
      }, 2000);
    }
  };

  return (
    <PlanetLayout title={t("mercury")} color={planetColors.mercury} progress={(placedParts.length / robotPartIds.length) * 100}>
      <p className="text-sm text-muted-foreground mb-2 text-center max-w-2xl">
        {t("instructions_mercury")}
      </p>

      <div className="flex flex-col gap-3 w-full max-w-2xl items-center">
        {/* Available parts */}
        <div className="flex flex-wrap gap-2 justify-center">
          {availableParts.map(partId => (
            <motion.div
              key={partId}
              layoutId={partId}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-card border-2 border-primary/50 text-primary-foreground px-3 py-1.5 rounded-lg cursor-pointer hover:bg-primary/20 text-sm font-bold"
              onClick={() => handlePlacePart(partId)}
              data-testid={`part-${partId}`}
            >
              {t(partTranslationKeys[partId])}
            </motion.div>
          ))}
        </div>

        {/* Assembly area - smaller */}
        <div className="flex flex-col items-center justify-center min-h-[300px] w-full max-w-[280px] border-2 border-dashed border-border rounded-2xl p-4 relative bg-black/20">
          <Bot className="absolute inset-0 w-full h-full text-white/5 pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-1 items-center">
            {/* Antenna */}
            {placedParts.includes('antenna') && (
              <motion.div layoutId="antenna" className="absolute -top-8 w-1.5 h-10 bg-red-500 rounded-full animate-pulse" />
            )}

            {/* Head */}
            {placedParts.includes('head') && (
              <motion.div layoutId="head" className="w-16 h-16 bg-gray-400 rounded-md border-2 border-gray-600" />
            )}

            {/* Arms + Torso */}
            <div className="flex gap-2 items-center">
              {placedParts.includes('leftArm') ? (
                <motion.div layoutId="leftArm" className="w-8 h-20 bg-gray-400 rounded-full border-2 border-gray-600" />
              ) : <div className="w-8 h-20" />}

              {placedParts.includes('torso') ? (
                <motion.div layoutId="torso" className="w-20 h-24 bg-gray-300 rounded-xl border-2 border-gray-600" />
              ) : <div className="w-20 h-24" />}

              {placedParts.includes('rightArm') ? (
                <motion.div layoutId="rightArm" className="w-8 h-20 bg-gray-400 rounded-full border-2 border-gray-600" />
              ) : <div className="w-8 h-20" />}
            </div>

            {/* Legs */}
            <div className="flex gap-6">
              {placedParts.includes('leftLeg') ? (
                <motion.div layoutId="leftLeg" className="w-8 h-20 bg-gray-500 rounded-b-lg border-2 border-gray-700" />
              ) : <div className="w-8 h-20" />}

              {placedParts.includes('rightLeg') ? (
                <motion.div layoutId="rightLeg" className="w-8 h-20 bg-gray-500 rounded-b-lg border-2 border-gray-700" />
              ) : <div className="w-8 h-20" />}
            </div>
          </div>

          {/* Completion overlay */}
          {placedParts.length === robotPartIds.length && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <div className="text-2xl font-bold text-green-400 drop-shadow-[0_0_20px_rgba(74,222,128,1)] bg-black/80 px-4 py-2 rounded-full border border-green-500 text-center">
                {t("system_online")}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </PlanetLayout>
  );
}
