import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { marsRounds, planetColors } from "../../data/gameData";
import { getGameContent } from "../../data/gameTranslations";
import { motion, Reorder } from "framer-motion";

export default function MarsPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [currentR, setCurrentR] = useState(0);
  const [phase, setPhase] = useState<"memorize" | "play">("memorize");
  const [timeLeft, setTimeLeft] = useState(0);
  const [items, setItems] = useState<typeof marsRounds[0]["elements"]>([]);
  const [failedAttempts, setFailedAttempts] = useState(0);

  const round = marsRounds[currentR];
  const progress = (currentR / marsRounds.length) * 100;
  const hints = getGameContent(language).hints.mars;

  useEffect(() => {
    setPhase("memorize");
    setTimeLeft(round.time);
    setItems([...round.elements]);

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setPhase("play");
          setItems([...round.elements].sort(() => Math.random() - 0.5));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentR, round]);

  const checkOrder = () => {
    const isCorrect = items.every((item, i) => item.s === round.elements[i].s);
    if (isCorrect) {
      setFailedAttempts(0);
      if (currentR + 1 < marsRounds.length) {
        setCurrentR(prev => prev + 1);
      } else {
        completePlanet("mars");
        setLocation("/solar-system");
      }
    } else {
      setFailedAttempts(prev => prev + 1);
    }
  };

  return (
    <PlanetLayout title={t("mars")} color={planetColors.mars} progress={progress}>
      <p className="text-xl text-muted-foreground mb-4 text-center max-w-2xl">
        {t("instructions_mars")}
      </p>

      <div className="w-full max-w-3xl flex flex-col items-center">
        {phase === "memorize" ? (
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-primary mb-4">{t("mars_memorize")}</h2>
            <div className="text-6xl font-mono text-primary-foreground">{timeLeft}s</div>
          </div>
        ) : (
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">{t("mars_drag")}</h2>
            <p className="text-muted-foreground">{t("mars_restore")}</p>
          </div>
        )}

        <div className="w-full p-8 bg-card/50 rounded-2xl border border-border">
          {phase === "memorize" ? (
            <div
              className="grid gap-4 w-full"
              style={{ gridTemplateColumns: `repeat(${round.cols}, minmax(0, 1fr))` }}
            >
              {round.elements.map(el => (
                <div key={el.s} className="bg-primary/20 border-2 border-primary rounded-xl p-4 flex flex-col items-center justify-center aspect-square">
                  <span className="text-sm text-muted-foreground">{el.a}</span>
                  <span className="text-4xl font-bold">{el.s}</span>
                  <span className="text-sm mt-2">{el.n}</span>
                </div>
              ))}
            </div>
          ) : (
            <Reorder.Group
              axis="y"
              values={items}
              onReorder={setItems}
              className="flex flex-wrap gap-4 justify-center"
            >
              {items.map(el => (
                <Reorder.Item key={el.s} value={el} className="cursor-grab active:cursor-grabbing w-32 h-32">
                  <div className="w-full h-full bg-card border-2 border-dashed border-primary/50 hover:border-primary rounded-xl p-4 flex flex-col items-center justify-center hover:bg-primary/5 transition-colors">
                    <span className="text-sm text-muted-foreground">{el.a}</span>
                    <span className="text-4xl font-bold">{el.s}</span>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          )}
        </div>

        {phase === "play" && (
          <div className="mt-8 flex flex-col items-center w-full">
            <Button
              data-testid="button-check-order"
              size="lg"
              className="w-64 h-14 text-xl"
              onClick={checkOrder}
            >
              {t("mars_check")}
            </Button>
            <HintSystem
              attempts={failedAttempts}
              hints={{
                small: hints.small,
                big: `${hints.big_prefix} ${round.elements[0].n} (${round.elements[0].s})`,
                answer: `${hints.answer_prefix} ${round.elements.map(e => e.s).join(", ")}`,
              }}
            />
          </div>
        )}
      </div>
    </PlanetLayout>
  );
}
