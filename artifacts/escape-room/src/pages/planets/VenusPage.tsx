import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { planetColors } from "../../data/gameData";
import { getGameContent } from "../../data/gameTranslations";
import { motion } from "framer-motion";

export default function VenusPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [currentStage, setCurrentStage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [showError, setShowError] = useState(false);

  const content = getGameContent(language);
  const venusStages = content.venus as Array<{
    question: string;
    image: string;
    options: string[];
    correct: string;
  }>;
  const hints = content.hints.venus;

  const stage = venusStages[currentStage];
  const isLastStage = currentStage === venusStages.length - 1;

  const handleSelect = (animal: string) => {
    setSelected(animal);
    setShowError(false);
  };

  const handleSubmit = () => {
    if (!selected) return;
    if (selected === stage.correct) {
      if (isLastStage) {
        completePlanet("venus");
        setLocation("/solar-system");
      } else {
        setCurrentStage((prev) => prev + 1);
        setSelected(null);
        setFailedAttempts(0);
        setShowError(false);
      }
    } else {
      setFailedAttempts((prev) => prev + 1);
      setShowError(true);
      setSelected(null);
    }
  };

  return (
    <PlanetLayout title={t("venus")} color={planetColors.venus}>
      <p className="text-sm text-muted-foreground mb-2 text-center max-w-2xl">
        {t("instructions_venus")}
      </p>

      {/* Stage indicator */}
      <div className="flex gap-2 mb-2">
        {venusStages.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${
              i <= currentStage ? "bg-primary" : "bg-primary/30"
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-2xl flex flex-col items-center gap-2">
        {/* Image */}
        <div className="w-full max-w-lg rounded-xl border-2 border-primary/30 overflow-hidden relative">
          <img
            src={stage.image}
            alt="Camouflage"
            className="w-full h-auto max-h-[260px] object-contain"
          />
        </div>

        {/* Question */}
        <h2 className="text-lg font-bold text-center">{stage.question}</h2>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {stage.options.map((animal) => (
            <button
              key={animal}
              onClick={() => handleSelect(animal)}
              className={`rounded-xl border-2 p-2 text-sm font-bold transition-all ${
                selected === animal
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-card/40 border-primary/30 hover:border-primary hover:bg-primary/10"
              }`}
            >
              {animal}
            </button>
          ))}
        </div>

        {/* Submit */}
        <Button
          data-testid="button-submit-venus"
          size="lg"
          className="w-full h-9 text-base"
          onClick={handleSubmit}
          disabled={!selected}
        >
          {isLastStage ? t("submit") : t("next")}
        </Button>

        {/* Error message */}
        {showError && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-destructive text-center text-base"
          >
            {t("incorrect")}
          </motion.p>
        )}

        {/* Hint system */}
        <HintSystem
          attempts={failedAttempts}
          hints={{
            small: hints.small,
            big: hints.big,
            answer: hints.answer,
          }}
        />
      </div>
    </PlanetLayout>
  );
}
