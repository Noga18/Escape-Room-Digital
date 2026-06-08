import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { PlanetLayout } from "../../components/PlanetLayout";
import { planetColors } from "../../data/gameData";
import { motion, AnimatePresence } from "framer-motion";

// Robot image dimensions: 981 x 1160
const ROBOT_W = 981;
const ROBOT_H = 1160;

// Assembly area dimensions
const ASSEMBLY_W = 288;
const ASSEMBLY_H = 340;

interface RobotPart {
  id: string;
  image: string;
  // Position on the full robot image (percentage)
  left: number;
  top: number;
  width: number;
  height: number;
  // Scattered position (percent of container)
  startX: number;
  startY: number;
  // Display size for the scattered piece
  displayW: number;
  displayH: number;
}

// Order: head → body → left arm → right arm → left leg → right leg
const parts: RobotPart[] = [
  { id: 'head', image: '/robot-parts/robot_head.png', left: 265/ROBOT_W, top: 0, width: 450/ROBOT_W, height: 350/ROBOT_H, startX: 5, startY: 2, displayW: 70, displayH: 55 },
  { id: 'body', image: '/robot-parts/robot_body.png', left: 215/ROBOT_W, top: 350/ROBOT_H, width: 550/ROBOT_W, height: 450/ROBOT_H, startX: 50, startY: 0, displayW: 90, displayH: 75 },
  { id: 'leftArm', image: '/robot-parts/robot_left_arm.png', left: 0, top: 450/ROBOT_H, width: 380/ROBOT_W, height: 550/ROBOT_H, startX: 0, startY: 40, displayW: 55, displayH: 80 },
  { id: 'rightArm', image: '/robot-parts/robot_right_arm.png', left: 600/ROBOT_W, top: 450/ROBOT_H, width: 381/ROBOT_W, height: 550/ROBOT_H, startX: 95, startY: 40, displayW: 55, displayH: 80 },
  { id: 'leftLeg', image: '/robot-parts/robot_left_leg.png', left: 0, top: 750/ROBOT_H, width: 490/ROBOT_W, height: 409/ROBOT_H, startX: 5, startY: 85, displayW: 75, displayH: 65 },
  { id: 'rightLeg', image: '/robot-parts/robot_right_leg.png', left: 490/ROBOT_W, top: 750/ROBOT_H, width: 491/ROBOT_W, height: 409/ROBOT_H, startX: 95, startY: 85, displayW: 75, displayH: 65 },
];

export default function MercuryPage() {
  const { t } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [placedParts, setPlacedParts] = useState<string[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  // Current piece to place (next in sequence)
  const currentPartIndex = placedParts.length;
  const currentPartId = currentPartIndex < parts.length ? parts[currentPartIndex].id : null;

  const isComplete = placedParts.length === parts.length;

  const handleDragStart = useCallback((e: React.DragEvent, partId: string) => {
    // Only allow dragging the current piece in the sequence
    if (partId !== currentPartId) {
      e.preventDefault();
      return;
    }
    setDragging(partId);
    e.dataTransfer.setData('text/plain', partId);
    e.dataTransfer.effectAllowed = 'move';
  }, [currentPartId]);

  const handleDropOnZone = useCallback((e: React.DragEvent, partId: string) => {
    e.preventDefault();
    const draggedPartId = e.dataTransfer.getData('text/plain');
    const part = parts.find(p => p.id === draggedPartId);

    if (part && part.id === partId && part.id === currentPartId && !placedParts.includes(partId)) {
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
    setHoveredPart(null);
  }, [placedParts, currentPartId, completePlanet, setLocation]);

  const handleDragOver = useCallback((e: React.DragEvent, partId: string) => {
    e.preventDefault();
    if (partId === currentPartId) {
      e.dataTransfer.dropEffect = 'move';
      setHoveredPart(partId);
    } else {
      e.dataTransfer.dropEffect = 'none';
    }
  }, [currentPartId]);

  const handleDragLeave = useCallback(() => {
    setHoveredPart(null);
  }, []);

  return (
    <PlanetLayout title={t("mercury")} color={planetColors.mercury} progress={(placedParts.length / parts.length) * 100}>
      <p className="text-sm text-muted-foreground mb-2 text-center max-w-2xl px-2">
        {t("instructions_mercury")}
      </p>

      <div className="relative w-full max-w-2xl h-[480px] mx-auto">
        {/* Assembly area — full robot image as background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-[340px] rounded-lg overflow-hidden">
          {/* Ghosted full robot background — fades to full opacity when complete */}
          <img
            src="/robot-trimmed.png"
            alt=""
            className="absolute inset-0 w-full h-full object-contain transition-opacity duration-700"
            style={{ opacity: isComplete ? 1 : 0.15 }}
          />

          {/* Placed pieces in their exact positions */}
          {parts.map(part => {
            const isPlaced = placedParts.includes(part.id);
            const isCurrent = part.id === currentPartId;
            const isHovered = hoveredPart === part.id && dragging === part.id;

            return (
              <div
                key={part.id}
                className="absolute transition-all"
                style={{
                  left: `${part.left * 100}%`,
                  top: `${part.top * 100}%`,
                  width: `${part.width * 100}%`,
                  height: `${part.height * 100}%`,
                  backgroundColor: isHovered ? 'rgba(255,255,255,0.15)' : 'transparent',
                  border: isCurrent && !isPlaced ? '1px dashed rgba(255,255,255,0.3)' : 'none',
                  borderRadius: '4px',
                }}
                onDragOver={(e) => handleDragOver(e, part.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDropOnZone(e, part.id)}
              >
                {isPlaced ? (
                  <motion.img
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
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

        {/* Draggable pieces scattered around */}
        {!isComplete && parts.map((part) => {
          const isPlaced = placedParts.includes(part.id);
          const isCurrent = part.id === currentPartId;
          if (isPlaced) return null;

          return (
            <motion.div
              key={part.id}
              draggable={isCurrent}
              onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, part.id)}
              onDragEnd={() => { setDragging(null); setHoveredPart(null); }}
              animate={{
                opacity: isCurrent ? (dragging === part.id ? 0.5 : 1) : 0.35,
                scale: isCurrent ? 1 : 0.9,
              }}
              whileHover={isCurrent ? { scale: 1.05, cursor: 'grab' } : {}}
              whileTap={isCurrent ? { scale: 0.9, cursor: 'grabbing' } : {}}
              className="absolute z-10"
              style={{
                left: `${part.startX}%`,
                top: `${part.startY}%`,
                width: `${part.displayW}px`,
                height: `${part.displayH}px`,
                transform: 'translate(-50%, -50%)',
                cursor: isCurrent ? 'grab' : 'not-allowed',
                filter: isCurrent ? 'none' : 'grayscale(60%)',
              }}
            >
              <img
                src={part.image}
                alt=""
                className="w-full h-full object-contain pointer-events-none"
                draggable={false}
              />
            </motion.div>
          );
        })}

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
