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

  const round = marsRounds[currentR];
  const progress = (currentR / marsRounds.length) * 100;
  const hints = getGameContent(language).hints.mars;

  const totalSlots = round.elements.length;
  const gridCols = round.cols;

  useEffect(() => {
    setPhase("memorize");
    setTimeLeft(round.time);
    setGrid(new Array(totalSlots).fill(null));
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
    // If slot already has an item, return it to pool
    if (newGrid[slotIndex]) {
      setPool((prev) => [...prev, newGrid[slotIndex]!]);
    }
    newGrid[slotIndex] = draggedItem;
    setGrid(newGrid);
    setPool((prev) => prev.filter((p) => p.s !== draggedItem.s));
    setDraggedItem(null);
    setHoveredSlot(null);
  };

  const handleSlotClick = (slotIndex: number) => {
    const item = grid[slotIndex];
    if (item) {
      setPool((prev) => [...prev, item]);
      const newGrid = [...grid];
      newGrid[slotIndex] = null;
      setGrid(newGrid);
    }
  };

  const handlePoolItemClick = (item: ElementItem) => {
    // Find first empty slot
    const emptySlot = grid.findIndex((slot) => slot === null);
    if (emptySlot !== -1) {
      const newGrid = [...grid];
      newGrid[emptySlot] = item;
      setGrid(newGrid);
      setPool((prev) => prev.filter((p) => p.s !== item.s));
    }
  };

  const checkOrder = () => {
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
      <p className="text-xl text-muted-foreground mb-4 text-center max-w-2xl">
        {t("instructions_mars")}
      </p>

      <div className="w-full max-w-4xl flex flex-col items-center gap-6">
        {/* Phase indicator */}
        {phase === "memorize" ? (
          <div className="text-center mb-2">
            <h2 className="text-3xl font-bold text-primary mb-4">{t("mars_memorize")}</h2>
            <div className="text-6xl font-mono text-primary-foreground">{timeLeft}s</div>
          </div>
        ) : (
          <div className="text-center mb-2">
            <h2 className="text-2xl font-bold mb-4">{t("mars_drag")}</h2>
            <p className="text-muted-foreground">{t("mars_restore")}</p>
          </div>
        )}

        {/* Reference + Target side by side */}
        <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6">
          {/* Reference grid */}
          <div className="flex-1">
            <p className="text-center text-sm text-muted-foreground mb-2 uppercase tracking-wider">
              {t("mars_reference")}
            </p>
            <div
              className="grid gap-3 w-full"
              style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
            >
              {round.elements.map((el) => (
                <div
                  key={el.s}
                  className="bg-primary/20 border-2 border-primary rounded-xl p-3 flex flex-col items-center justify-center aspect-square"
                >
                  <span className="text-3xl font-bold">{el.s}</span>
                  <span className="text-xs mt-1 text-muted-foreground">{el.n}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target grid — drop slots */}
          {phase === "play" && (
            <div className="flex-1">
              <p className="text-center text-sm text-muted-foreground mb-2 uppercase tracking-wider">
                {t("mars_target")}
              </p>
              <div
                className="grid gap-3 w-full"
                style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
              >
                {grid.map((slot, i) => (
                  <div
                    key={i}
                    className={`rounded-xl border-2 border-dashed p-3 flex flex-col items-center justify-center aspect-square transition-all ${
                      slot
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
                        <span className="text-3xl font-bold">{slot.s}</span>
                        <span className="text-xs mt-1 text-muted-foreground">{slot.n}</span>
                      </>
                    ) : (
                      <span className="text-3xl text-muted-foreground/50">+</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Options pool */}
        {phase === "play" && (
          <div className="w-full">
            <p className="text-center text-sm text-muted-foreground mb-2 uppercase tracking-wider">
              {t("mars_pool")}
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {pool.map((el) => (
                <div
                  key={el.s}
                  draggable
                  onDragStart={() => handleDragStart(el)}
                  onDragEnd={handleDragEnd}
                  onClick={() => handlePoolItemClick(el)}
                  className="cursor-grab active:cursor-grabbing bg-card border-2 border-dashed border-primary/50 hover:border-primary rounded-xl p-3 w-24 h-24 flex flex-col items-center justify-center hover:bg-primary/5 transition-colors"
                >
                  <span className="text-3xl font-bold">{el.s}</span>
                  <span className="text-xs text-muted-foreground">{el.n}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Check button */}
        {phase === "play" && (
          <div className="mt-4 flex flex-col items-center w-full">
            <Button
              data-testid="button-check-order"
              size="lg"
              className="w-64 h-14 text-xl"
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
