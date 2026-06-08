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
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        {t("instructions_mercury")}
      </p>

      <div className="flex flex-col md:flex-row gap-12 w-full max-w-6xl items-center justify-center">
        <div className="flex-1 flex flex-wrap gap-4 justify-center md:justify-start">
          {availableParts.map(partId => (
            <motion.div
              key={partId}
              layoutId={partId}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-card border-2 border-primary/50 text-primary-foreground p-4 rounded-xl cursor-pointer hover:bg-primary/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
              onClick={() => handlePlacePart(partId)}
              data-testid={`part-${partId}`}
            >
              {t(partTranslationKeys[partId])}
            </motion.div>
          ))}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center min-h-[500px] w-full max-w-[400px] border-4 border-dashed border-border rounded-3xl p-8 relative bg-black/20">
          <Bot className="absolute inset-0 w-full h-full text-white/5 pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-4 items-center">
            {placedParts.includes('antenna') && (
              <motion.div layoutId="antenna" className="absolute -top-12 w-2 h-16 bg-red-500 rounded-full animate-pulse" />
            )}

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
          </div>

          {placedParts.length === robotPartIds.length && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <div className="text-4xl font-bold text-green-400 drop-shadow-[0_0_20px_rgba(74,222,128,1)] bg-black/80 px-8 py-4 rounded-full border border-green-500 text-center">
                {t("system_online")}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </PlanetLayout>
  );
}
