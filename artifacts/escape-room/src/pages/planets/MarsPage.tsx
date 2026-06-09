import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { marsRounds, planetColors } from "../../data/gameData";
import { getGameContent } from "../../data/gameTranslations";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface ElementItem {
  s: string;
  n: string;
  a: number;
}

export default function MarsPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [currentR, setCurrentR] = useState(0);
  const [phase, setPhase] = useState<"memorize" | "play">("memorize");
  const [timeLeft, setTimeLeft] = useState(0);
  const [grid, setGrid] = useState<(ElementItem | null)[]>([]);
  const [pool, setPool] = useState<ElementItem[]>([]);
  const [draggedItem, setDraggedItem] = useState<ElementItem | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [slotStatus, setSlotStatus] = useState<("correct" | "wrong" | null)[]>([]);

  const round = marsRounds[currentR];
  const progress = (currentR / marsRounds.length) * 100;
  const hints = getGameContent(language).hints.mars;

  const totalSlots = round.elements.length;
  const gridCols = round.cols;

  useEffect(() => {
    setPhase("memorize");
    setTimeLeft(round.time);
    setGrid(new Array(totalSlots).fill(null));
    setSlotStatus(new Array(totalSlots).fill(null));
    setPool([...round.elements].sort(() => Math.random() - 0.5));
    setFailedAttempts(0);
    setDraggedItem(null);
    setHoveredSlot(null);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setPhase("play");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentR, round, totalSlots]);

  const handleDragStart = (item: ElementItem) => {
    setDraggedItem(item);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setHoveredSlot(null);
  };

  const handleSlotDrop = (slotIndex: number) => {
    if (!draggedItem) return;
    const newGrid = [...grid];
    const newSlotStatus = [...slotStatus];
    // If slot already has an item, return it to pool
    if (newGrid[slotIndex]) {
      setPool((prev) => [...prev, newGrid[slotIndex]!]);
    }
    newGrid[slotIndex] = draggedItem;
    newSlotStatus[slotIndex] = null; // reset status on new drop
    setGrid(newGrid);
    setSlotStatus(newSlotStatus);
    setPool((prev) => prev.filter((p) => p.s !== draggedItem.s));
    setDraggedItem(null);
    setHoveredSlot(null);
  };

  const handleSlotClick = (slotIndex: number) => {
    const item = grid[slotIndex];
    if (item) {
      setPool((prev) => [...prev, item]);
      const newGrid = [...grid];
      const newSlotStatus = [...slotStatus];
      newGrid[slotIndex] = null;
      newSlotStatus[slotIndex] = null;
      setGrid(newGrid);
      setSlotStatus(newSlotStatus);
    }
  };

  const handlePoolItemClick = (item: ElementItem) => {
    // No auto-place — clicking pool items does nothing
    // User must drag to place
  };

  const checkOrder = () => {
    const newSlotStatus = grid.map((item, i) => {
      if (!item) return null;
      return item.s === round.elements[i].s ? "correct" : "wrong";
    });
    setSlotStatus(newSlotStatus);

    const isCorrect = grid.every((item, i) => item && item.s === round.elements[i].s);
    if (isCorrect) {
      setFailedAttempts(0);
      if (currentR + 1 < marsRounds.length) {
        setCurrentR((prev) => prev + 1);
      } else {
        completePlanet("mars");
        setLocation("/solar-system");
      }
    } else {
      setFailedAttempts((prev) => prev + 1);
    }
  };

  return (
    <PlanetLayout title={t("mars")} color={planetColors.mars} progress={progress}>
      <p className="text-sm text-muted-foreground mb-2 text-center max-w-2xl">
        {t("instructions_mars")}
      </p>

      <div className="w-full max-w-4xl flex flex-col items-center gap-2">
        {/* Phase indicator */}
        {phase === "memorize" ? (
          <div className="text-center mb-1">
            <h2 className="text-lg font-bold text-primary mb-0">{t("mars_memorize")}</h2>
            <div className="text-3xl font-mono text-primary-foreground">{timeLeft}s</div>
          </div>
        ) : (
          <div className="text-center mb-1">
            <h2 className="text-base font-bold mb-0">{t("mars_drag")}</h2>
          </div>
        )}

        {/* Reference grid — only during memorize phase */}
        {phase === "memorize" && (
          <div className="w-full max-w-xl mx-auto">
            <div
              className="grid gap-1 w-full"
              style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
            >
              {round.elements.map((el) => (
                <div
                  key={el.s}
                  className="bg-primary/20 border-2 border-primary rounded-lg p-1 flex flex-col items-center justify-center"
                >
                  <span className="text-lg font-bold">{el.s}</span>
                  <span className="text-[10px] text-muted-foreground">{el.n}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Target grid + Options pool — only during play phase */}
        {phase === "play" && (
          <div className="w-full flex flex-col md:flex-row gap-2 md:gap-3">
            {/* Target grid — drop slots */}
            <div className="flex-1">
              <p className="text-center text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                {t("mars_target")}
              </p>
              <div
                className="grid gap-2 w-full"
                style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
              >
                {grid.map((slot, i) => (
                  <div
                    key={i}
                    className={`rounded-xl border-2 border-dashed p-2 flex flex-col items-center justify-center transition-all relative ${
                      slotStatus[i] === "correct"
                        ? "bg-green-500/20 border-green-500"
                        : slotStatus[i] === "wrong"
                          ? "bg-red-500/20 border-red-500"
                          : slot
                            ? "bg-primary/30 border-primary cursor-pointer hover:bg-primary/40"
                            : hoveredSlot === i
                              ? "bg-primary/10 border-primary"
                              : "bg-card/30 border-primary/30"
                    }`}
                    onClick={() => slot && handleSlotClick(i)}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setHoveredSlot(i);
                    }}
                    onDragLeave={() => setHoveredSlot(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleSlotDrop(i);
                    }}
                  >
                    {slot ? (
                      <>
                        <span className="text-xl font-bold">{slot.s}</span>
                        <span className="text-xs text-muted-foreground">{slot.n}</span>
                        {slotStatus[i] === "correct" && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-1 right-1"
                          >
                            <Check className="w-5 h-5 text-green-500" />
                          </motion.div>
                        )}
                        {slotStatus[i] === "wrong" && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-1 right-1"
                          >
                            <X className="w-5 h-5 text-red-500" />
                          </motion.div>
                        )}
                      </>
                    ) : (
                      <span className="text-xl text-muted-foreground/50">+</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Options pool */}
            <div className="flex-1">
              <p className="text-center text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                {t("mars_pool")}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {pool.map((el) => (
                  <div
                    key={el.s}
                    draggable
                    onDragStart={() => handleDragStart(el)}
                    onDragEnd={handleDragEnd}
                    className="cursor-grab active:cursor-grabbing bg-card border-2 border-dashed border-primary/50 hover:border-primary rounded-xl p-2 w-16 h-16 flex flex-col items-center justify-center hover:bg-primary/5 transition-colors"
                  >
                    <span className="text-xl font-bold">{el.s}</span>
                    <span className="text-xs text-muted-foreground">{el.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Check button */}
        {phase === "play" && (
          <div className="mt-2 flex flex-col items-center w-full">
            <Button
              data-testid="button-check-order"
              size="lg"
              className="w-48 h-10 text-lg"
              onClick={checkOrder}
              disabled={grid.some((slot) => slot === null)}
            >
              {t("mars_check")}
            </Button>
            <HintSystem
              attempts={failedAttempts}
              hints={{
                small: hints.small,
                big: `${hints.big_prefix} ${round.elements[0].n} (${round.elements[0].s})`,
                answer: `${hints.answer_prefix} ${round.elements.map((e) => e.s).join(", ")}`,
              }}
            />
          </div>
        )}
      </div>
    </PlanetLayout>
  );
}
