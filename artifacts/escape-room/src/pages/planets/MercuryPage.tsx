import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { PlanetLayout } from "../../components/PlanetLayout";
import { planetColors } from "../../data/gameData";
import { motion, AnimatePresence } from "framer-motion";

interface RobotPart {
  id: string;
  image: string;
  slot: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const parts: RobotPart[] = [
  { id: 'head', image: '/robot-parts/robot_head.png', slot: 'head', x: 5, y: 0, width: 80, height: 60 },
  { id: 'torso', image: '/robot-parts/robot_body.png', slot: 'torso', x: 50, y: 0, width: 100, height: 70 },
  { id: 'leftArm', image: '/robot-parts/robot_left_arm.png', slot: 'leftArm', x: 0, y: 40, width: 60, height: 80 },
  { id: 'rightArm', image: '/robot-parts/robot_right_arm.png', slot: 'rightArm', x: 95, y: 40, width: 60, height: 80 },
  { id: 'leftLeg', image: '/robot-parts/robot_left_leg.png', slot: 'leftLeg', x: 5, y: 85, width: 80, height: 80 },
  { id: 'rightLeg', image: '/robot-parts/robot_right_leg.png', slot: 'rightLeg', x: 95, y: 85, width: 80, height: 80 },
];

// 3 columns x 2 rows grid for robot assembly
const gridSlots = [
  { id: 'head', row: 0, col: 1 },
  { id: 'torso', row: 0, col: 2 },
  { id: 'leftArm', row: 0, col: 0 },
  { id: 'rightArm', row: 1, col: 0 },
  { id: 'leftLeg', row: 1, col: 1 },
  { id: 'rightLeg', row: 1, col: 2 },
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
        {/* Assembly area — invisible grid when not complete, or shows full robot when complete */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-48">
          {!isComplete ? (
            <div className="grid grid-cols-3 grid-rows-2 gap-1 w-full h-full">
              {gridSlots.map(slot => {
                const isFilled = placedParts.includes(slot.id);
                const isHover = hoveredSlot === slot.id && dragging === slot.id;
                const part = parts.find(p => p.id === slot.id);

                return (
                  <div
                    key={slot.id}
                    className={`relative flex items-center justify-center transition-all ${
                      isFilled ? '' : isHover ? 'bg-primary/10' : 'bg-primary/5'
                    }`}
                    style={{ gridColumn: slot.col + 1, gridRow: slot.row + 1 }}
                    onDragOver={(e) => handleDragOver(e, slot.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, slot.id)}
                  >
                    {isFilled && part ? (
                      <img
                        src={part.image}
                        alt=""
                        className="w-full h-full object-contain"
                        draggable={false}
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : (
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              src="/robot-trimmed.png"
              alt="robot"
              className="w-full h-full object-contain"
            />
          )}
        </div>

        {/* Draggable parts scattered around — no borders, no names */}
        {!isComplete && availableParts.map((part) => (
          <motion.div
            key={part.id}
            draggable
            onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, part.id)}
            onDragEnd={() => { setDragging(null); setHoveredSlot(null); }}
            animate={{ opacity: dragging === part.id ? 0.5 : 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9, cursor: 'grabbing' }}
            className="absolute cursor-grab z-10"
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
              alt=""
              className="w-full h-full object-contain pointer-events-none"
              draggable={false}
            />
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
