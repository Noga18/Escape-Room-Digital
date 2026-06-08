import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { planetColors } from "../../data/gameData";
import { getGameContent } from "../../data/gameTranslations";
import { motion, AnimatePresence } from "framer-motion";

export default function UranusPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [currentS, setCurrentS] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);

  const content = getGameContent(language);
  const scenarios = content.uranus_scenarios;
  const scenario = scenarios[currentS];
  const progress = (currentS / scenarios.length) * 100;
  const hints = content.hints.uranus;

  const handleAnswer = (answer: string) => {
    if (answer === scenario.answer) {
      setFeedback("correct");
      setFailedAttempts(0);
      setTimeout(() => {
        setFeedback(null);
        if (currentS + 1 < scenarios.length) {
          setCurrentS(prev => prev + 1);
        } else {
          completePlanet("uranus");
          setLocation("/solar-system");
        }
      }, 1500);
    } else {
      setFeedback("incorrect");
      setFailedAttempts(prev => prev + 1);
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <PlanetLayout title={t("uranus")} color={planetColors.uranus} progress={progress}>
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        {t("instructions_uranus")}
      </p>
      <p className="text-sm text-muted-foreground mb-4">{currentS + 1} / {scenarios.length}</p>

      <div className="w-full max-w-3xl flex flex-col items-center">
        <div className="bg-card/80 p-8 rounded-2xl border border-primary/30 text-center w-full mb-8 shadow-lg">
          <h2 className="text-2xl font-medium leading-relaxed">
            {scenario.desc}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
          <AnimatePresence mode="popLayout">
            {scenario.options.map((opt) => (
              <motion.div key={opt} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  data-testid={`button-answer-${opt}`}
                  variant="outline"
                  className="w-full h-20 text-lg border-primary/20 hover:border-primary hover:bg-primary/10"
                  onClick={() => handleAnswer(opt)}
                >
                  {opt}
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-8 text-2xl font-bold ${feedback === 'correct' ? 'text-green-500' : 'text-destructive'}`}
          >
            {feedback === 'correct' ? t('correct') : t('incorrect')}
          </motion.div>
        )}

        <div className="w-full max-w-2xl mt-4">
          <HintSystem
            attempts={failedAttempts}
            hints={{
              small: hints.small,
              big: hints.big,
              answer: `${hints.answer_prefix} ${scenario.answer}`,
            }}
          />
        </div>
      </div>
    </PlanetLayout>
  );
}
