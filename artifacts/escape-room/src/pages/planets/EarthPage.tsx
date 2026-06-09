import { useState, useCallback, useRef } from "react";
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

// Directions: 0=up, 1=right, 2=down, 3=left
const DIRECTIONS = [
  { dx: 0, dy: -1 }, // up
  { dx: 1, dy: 0 },  // right
  { dx: 0, dy: 1 },  // down
  { dx: -1, dy: 0 }, // left
];

const gridSize = 5;
const walls = [
  { x: 1, y: 1 },
  { x: 3, y: 2 },
  { x: 1, y: 3 },
];
const startPos = { x: 0, y: 0 };
const endPos = { x: 4, y: 4 };

export default function EarthPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [code, setCode] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [girlPos, setGirlPos] = useState(startPos);
  const [girlDir, setGirlDir] = useState(2); // starts facing down
  const [errorCell, setErrorCell] = useState<{x:number,y:number}|null>(null);
  const [success, setSuccess] = useState(false);
  const [trail, setTrail] = useState<{x:number,y:number}[]>([startPos]);
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);
  const [stepStatus, setStepStatus] = useState<string>("");

  const abortRef = useRef(false);
  const hints = getGameContent(language).hints.earth;

  const isWall = (x: number, y: number) => walls.some(w => w.x === x && w.y === y);
  const inBounds = (x: number, y: number) => x >= 0 && x < gridSize && y >= 0 && y < gridSize;

  const runCode = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    setSuccess(false);
    setErrorCell(null);
    setTrail([startPos]);
    abortRef.current = false;

    const commands = code.split('\n').map(c => c.trim()).filter(Boolean);
    let pos = { ...startPos };
    let dir = 2; // start facing down
    const currentTrail = [{ ...startPos }];

    setGirlPos(pos);
    setGirlDir(dir);
    setTotalSteps(commands.length);
    setCurrentStep(0);
    setStepStatus("");

    for (let i = 0; i < commands.length; i++) {
      if (abortRef.current) break;
      const cmd = commands[i];
      setCurrentStep(i + 1);
      setStepStatus(cmd);

      if (cmd === 'turn_left()') {
        dir = (dir + 3) % 4;
        setGirlDir(dir);
        await new Promise(r => setTimeout(r, 400));
      } else if (cmd === 'turn_right()') {
        dir = (dir + 1) % 4;
        setGirlDir(dir);
        await new Promise(r => setTimeout(r, 400));
      } else if (cmd === 'move_forward()') {
        const newX = pos.x + DIRECTIONS[dir].dx;
        const newY = pos.y + DIRECTIONS[dir].dy;

        if (!inBounds(newX, newY)) {
          // Hit the boundary
          setErrorCell({ x: pos.x, y: pos.y });
          setStepStatus("❌ " + cmd + " - Out of bounds!");
          await new Promise(r => setTimeout(r, 600));
          setFailedAttempts(prev => prev + 1);
          setGirlPos(startPos);
          setGirlDir(2);
          setTrail([startPos]);
          setIsRunning(false);
          return;
        }

        if (isWall(newX, newY)) {
          // Hit a wall
          setErrorCell({ x: newX, y: newY });
          setStepStatus("❌ " + cmd + " - Wall hit!");
          await new Promise(r => setTimeout(r, 600));
          setFailedAttempts(prev => prev + 1);
          setGirlPos(startPos);
          setGirlDir(2);
          setTrail([startPos]);
          setIsRunning(false);
          return;
        }

        pos = { x: newX, y: newY };
        currentTrail.push({ ...pos });
        setGirlPos(pos);
        setTrail([...currentTrail]);
        await new Promise(r => setTimeout(r, 500));
      } else {
        // Unknown command
        setStepStatus("❌ " + cmd + " - Unknown command");
        await new Promise(r => setTimeout(r, 300));
      }
    }

    // Check if reached the end
    if (pos.x === endPos.x && pos.y === endPos.y) {
      setStepStatus("✅ Success! Goal reached!");
      setSuccess(true);
      setTimeout(() => {
        setIsRunning(false);
        completePlanet("earth");
        setLocation("/solar-system");
      }, 1500);
    } else {
      setStepStatus("❌ Incomplete - Did not reach the goal");
      setFailedAttempts(prev => prev + 1);
      setGirlPos(startPos);
      setGirlDir(2);
      setIsRunning(false);
    }
  }, [code, isRunning, completePlanet, setLocation]);

  const reset = () => {
    abortRef.current = true;
    setIsRunning(false);
    setGirlPos(startPos);
    setGirlDir(2);
    setErrorCell(null);
    setSuccess(false);
    setTrail([startPos]);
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
            disabled={isRunning}
          />
          <div className="flex gap-2">
            <Button
              data-testid="button-run-code"
              size="lg"
              onClick={runCode}
              disabled={isRunning || !code.trim()}
              className="flex-1 text-xl h-14"
            >
              {isRunning ? t("earth_running") : t("earth_run")}
            </Button>
            {isRunning && (
              <Button
                size="lg"
                variant="outline"
                onClick={reset}
                className="h-14 px-6"
              >
                Stop
              </Button>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center bg-card/40 p-8 rounded-2xl border border-border">
          {/* Step progress indicator */}
          {isRunning && (
            <div className="w-full mb-4 bg-card p-3 rounded-xl border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Step {currentStep} of {totalSteps}</span>
                <div className="flex-1 mx-3 h-2 bg-background rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              <div className="text-sm font-mono text-primary truncate">{stepStatus}</div>
            </div>
          )}
          {!isRunning && stepStatus && (
            <div className={`w-full mb-4 p-3 rounded-xl border text-center ${
              stepStatus.includes('✅') 
                ? 'bg-green-500/10 border-green-500/30 text-green-500' 
                : 'bg-red-500/10 border-red-500/30 text-red-500'
            }`}>
              <div className="text-sm font-medium">{stepStatus}</div>
            </div>
          )}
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
              const isStart = x === startPos.x && y === startPos.y;
              const isEnd = x === endPos.x && y === endPos.y;
              const hasGirl = girlPos.x === x && girlPos.y === y;
              const isWallCell = isWall(x, y);
              const isError = errorCell && errorCell.x === x && errorCell.y === y;
              const isOnTrail = trail.some((t) => t.x === x && t.y === y);
              const isCurrentPos = girlPos.x === x && girlPos.y === y;

              return (
                <div
                  key={i}
                  className={`w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-sm relative
                    ${isWallCell ? 'bg-primary/20' : 'bg-background'}
                    ${isError ? 'bg-red-500/30 border border-red-500' : ''}
                    ${isOnTrail && !isCurrentPos ? 'bg-primary/10' : ''}
                  `}
                >
                  {/* Trail dot */}
                  {isOnTrail && !hasGirl && (
                    <div className="w-3 h-3 rounded-full bg-primary/50 absolute" />
                  )}
                  {isStart && !hasGirl && <span className="text-xs text-muted-foreground">S</span>}
                  {isEnd && !hasGirl && <span className="text-xs text-green-500 font-bold">E</span>}
                  {hasGirl && (
                    <motion.div
                      layout
                      className={`w-8 h-8 md:w-10 md:h-10 rounded-full shadow-[0_0_15px_var(--planet-earth)] flex items-center justify-center ${
                        success ? 'bg-green-500' : 'bg-primary'
                      }`}
                    >
                      {/* Direction arrow */}
                      <div
                        className="w-0 h-0"
                        style={{
                          borderLeft: '4px solid transparent',
                          borderRight: '4px solid transparent',
                          borderBottom: '6px solid white',
                          transform: `rotate(${girlDir * 90}deg)`,
                          transition: 'transform 0.3s ease',
                        }}
                      />
                    </motion.div>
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
