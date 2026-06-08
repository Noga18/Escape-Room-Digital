import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { earthSolution, planetColors } from "../../data/gameData";
import { getGameContent } from "../../data/gameTranslations";
import { motion } from "framer-motion";

export default function EarthPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [code, setCode] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [girlPos, setGirlPos] = useState({ x: 0, y: 0 });

  const gridSize = 5;
  const hints = getGameContent(language).hints.earth;

  const runCode = () => {
    setIsRunning(true);
    const commands = code.split('\n').map(c => c.trim()).filter(Boolean);
    const isCorrect = commands.join('') === earthSolution.join('');

    if (isCorrect) {
      setGirlPos({ x: 4, y: 4 });
      setTimeout(() => {
        setIsRunning(false);
        completePlanet("earth");
        setLocation("/solar-system");
      }, 1500);
    } else {
      setFailedAttempts(prev => prev + 1);
      setTimeout(() => {
        setIsRunning(false);
        setGirlPos({ x: 0, y: 0 });
      }, 1000);
    }
  };

  return (
    <PlanetLayout title={t("earth")} color={planetColors.earth}>
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        {t("instructions_earth")}
      </p>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-card p-4 rounded-xl border border-border">
            <h3 className="font-mono text-primary mb-2">{t("earth_commands")}</h3>
            <ul className="font-mono text-sm text-muted-foreground space-y-1">
              <li>move_forward()</li>
              <li>turn_left()</li>
              <li>turn_right()</li>
            </ul>
          </div>
          <Textarea
            data-testid="textarea-code"
            className="flex-1 font-mono text-lg bg-background/50 border-primary/30 min-h-[300px]"
            placeholder={"move_forward()\n..."}
            value={code}
            onChange={e => setCode(e.target.value)}
          />
          <Button
            data-testid="button-run-code"
            size="lg"
            onClick={runCode}
            disabled={isRunning}
            className="w-full text-xl h-14"
          >
            {isRunning ? t("earth_running") : t("earth_run")}
          </Button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center bg-card/40 p-8 rounded-2xl border border-border">
          <div
            className="grid gap-1 bg-border p-1 rounded-lg"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: gridSize * gridSize }).map((_, i) => {
              const x = i % gridSize;
              const y = Math.floor(i / gridSize);
              const isStart = x === 0 && y === 0;
              const isEnd = x === 4 && y === 4;
              const hasGirl = girlPos.x === x && girlPos.y === y;
              const isWall = (x === 1 && y === 1) || (x === 3 && y === 2) || (x === 1 && y === 3);

              return (
                <div
                  key={i}
                  className={`w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-sm relative
                    ${isWall ? 'bg-primary/20' : 'bg-background'}
                  `}
                >
                  {isStart && !hasGirl && <span className="text-xs text-muted-foreground">S</span>}
                  {isEnd && <span className="text-xs text-green-500 font-bold">E</span>}
                  {hasGirl && (
                    <motion.div
                      layout
                      className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full shadow-[0_0_15px_var(--planet-earth)]"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="w-full mt-8">
            <HintSystem
              attempts={failedAttempts}
              hints={{
                small: hints.small,
                big: hints.big,
                answer: `${hints.answer_prefix}\n${earthSolution.join('\n')}`,
              }}
            />
          </div>
        </div>
      </div>
    </PlanetLayout>
  );
}
