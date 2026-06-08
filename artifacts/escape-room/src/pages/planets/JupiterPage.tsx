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

export default function JupiterPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [currentQ, setCurrentQ] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);

  const content = getGameContent(language);
  const questions = content.jupiter_questions;
  const question = questions[currentQ];
  const progress = (currentQ / questions.length) * 100;
  const hints = content.hints.jupiter;

  const handleAnswer = (answer: string) => {
    if (answer === question.a) {
      setFeedback("correct");
      setFailedAttempts(0);
      setTimeout(() => {
        setFeedback(null);
        if (currentQ + 1 < questions.length) {
          setCurrentQ(prev => prev + 1);
        } else {
          completePlanet("jupiter");
          setLocation("/solar-system");
        }
      }, 1000);
    } else {
      setFeedback("incorrect");
      setFailedAttempts(prev => prev + 1);
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <PlanetLayout title={t("jupiter")} color={planetColors.jupiter} progress={progress}>
      <p className="text-xl text-muted-foreground mb-8 text-center">{t("instructions_jupiter")}</p>
      <p className="text-sm text-muted-foreground mb-4">{currentQ + 1} / {questions.length}</p>

      <div className="w-full max-w-2xl bg-card border border-border rounded-xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-6 min-h-[4rem] flex items-center justify-center text-center">
          {question.q}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {question.options.map((opt) => (
              <motion.div
                key={opt}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  data-testid={`button-answer-${opt}`}
                  variant="outline"
                  className="w-full h-16 text-lg border-primary/20 hover:border-primary hover:bg-primary/10 transition-all"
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
            className={`mt-6 text-center text-xl font-bold ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}
          >
            {feedback === 'correct' ? t('correct') : t('incorrect')}
          </motion.div>
        )}
      </div>

      <HintSystem
        attempts={failedAttempts}
        hints={{
          small: hints.small,
          big: hints.big,
          answer: `${hints.answer_prefix} ${question.a}`,
        }}
      />
    </PlanetLayout>
  );
}
