import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { PlanetLayout } from "../../components/PlanetLayout";
import { planetColors } from "../../data/gameData";
import { motion, AnimatePresence } from "framer-motion";

interface RobotPart {
  id: string;
  labelKey: 'robot_head' | 'robot_torso' | 'robot_left_arm' | 'robot_right_arm' | 'robot_left_leg' | 'robot_right_leg';
  image: string;
  slot: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const parts: RobotPart[] = [
  { id: 'head', labelKey: 'robot_head', image: '/robot-parts/robot_head.png', slot: 'head', x: 5, y: 0, width: 80, height: 60 },
  { id: 'torso', labelKey: 'robot_torso', image: '/robot-parts/robot_body.png', slot: 'torso', x: 50, y: 0, width: 100, height: 70 },
  { id: 'leftArm', labelKey: 'robot_left_arm', image: '/robot-parts/robot_left_arm.png', slot: 'leftArm', x: 0, y: 40, width: 60, height: 80 },
  { id: 'rightArm', labelKey: 'robot_right_arm', image: '/robot-parts/robot_right_arm.png', slot: 'rightArm', x: 95, y: 40, width: 60, height: 80 },
  { id: 'leftLeg', labelKey: 'robot_left_leg', image: '/robot-parts/robot_left_leg.png', slot: 'leftLeg', x: 5, y: 85, width: 80, height: 80 },
  { id: 'rightLeg', labelKey: 'robot_right_leg', image: '/robot-parts/robot_right_leg.png', slot: 'rightLeg', x: 95, y: 85, width: 80, height: 80 },
];

// 3 columns x 2 rows grid for robot assembly
const gridSlots = [
  { id: 'head', row: 0, col: 1, hint: '1' },
  { id: 'torso', row: 0, col: 2, hint: '2' },
  { id: 'leftArm', row: 0, col: 0, hint: '3' },
  { id: 'rightArm', row: 1, col: 0, hint: '4' },
  { id: 'leftLeg', row: 1, col: 1, hint: '5' },
  { id: 'rightLeg', row: 1, col: 2, hint: '6' },
];

export default function MercuryPage() {
  const { t } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [placedParts, setPlacedParts] = useState<string[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);

  const availableParts = parts.filter(p => !placedParts.includes(p.id));

  const handleDragStart = useCallback((e: React.DragEvent, partId: string) => {
    setDragging(partId);
    e.dataTransfer.setData('text/plain', partId);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, slotId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setHoveredSlot(slotId);
  }, []);

  const handleDragLeave = useCallback(() => {
    setHoveredSlot(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, slotId: string) => {
    e.preventDefault();
    const partId = e.dataTransfer.getData('text/plain');
    const part = parts.find(p => p.id === partId);

    if (part && part.slot === slotId && !placedParts.includes(partId)) {
      const newPlaced = [...placedParts, partId];
      setPlacedParts(newPlaced);

      if (newPlaced.length === parts.length) {
        setTimeout(() => {
          completePlanet("mercury");
          setLocation("/victory");
        }, 2000);
      }
    }

    setDragging(null);
    setHoveredSlot(null);
  }, [placedParts, completePlanet, setLocation]);

  const isComplete = placedParts.length === parts.length;

  return (
    <PlanetLayout title={t("mercury")} color={planetColors.mercury} progress={(placedParts.length / parts.length) * 100}>
      <p className="text-sm text-muted-foreground mb-2 text-center max-w-2xl px-2">
        {t("instructions_mercury")}
      </p>

      <div className="relative w-full max-w-2xl h-[480px] mx-auto">
        {/* 3x2 Grid assembly area */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-48 border-2 border-dashed border-purple-400/60 rounded-2xl bg-black/20 p-3">
          <div className="grid grid-cols-3 grid-rows-2 gap-3 w-full h-full">
            {gridSlots.map(slot => {
              const isFilled = placedParts.includes(slot.id);
              const isHover = hoveredSlot === slot.id && dragging === slot.id;
              const part = parts.find(p => p.id === slot.id);

              return (
                <div
                  key={slot.id}
                  className={`relative rounded-xl border-2 border-dashed flex items-center justify-center transition-all overflow-hidden ${
                    isFilled
                      ? 'border-green-500/60 bg-green-500/10'
                      : isHover
                      ? 'border-primary bg-primary/20'
                      : 'border-primary/30 bg-primary/5'
                  }`}
                  onDragOver={(e) => handleDragOver(e, slot.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, slot.id)}
                >
                  {isFilled && part ? (
                    <motion.img
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      src={part.image}
                      alt={t(part.labelKey)}
                      className="w-full h-full object-contain p-1"
                      draggable={false}
                    />
                  ) : (
                    <span className="text-lg font-bold text-primary/30">{slot.hint}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Draggable parts scattered around */}
        {availableParts.map((part) => (
          <motion.div
            key={part.id}
            draggable
            onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, part.id)}
            onDragEnd={() => { setDragging(null); setHoveredSlot(null); }}
            animate={{ opacity: dragging === part.id ? 0.5 : 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9, cursor: 'grabbing' }}
            className="absolute cursor-grab z-10 rounded-lg overflow-hidden shadow-lg border-2 border-white/20 hover:border-white/50 bg-black/40"
            style={{
              left: `${part.x}%`,
              top: `${part.y}%`,
              width: `${part.width}px`,
              height: `${part.height}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <img
              src={part.image}
              alt={t(part.labelKey)}
              className="w-full h-full object-contain pointer-events-none"
              draggable={false}
            />
            <span className="absolute bottom-0 left-0 right-0 text-center text-xs font-bold text-white bg-black/50 py-0.5">
              {t(part.labelKey)}
            </span>
          </motion.div>
        ))}

        {/* Completion overlay */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="text-xl font-bold text-green-400 drop-shadow-[0_0_20px_rgba(74,222,128,1)] bg-black/80 px-6 py-3 rounded-full border border-green-500 text-center whitespace-nowrap">
                {t("system_online")}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PlanetLayout>
  );
}
