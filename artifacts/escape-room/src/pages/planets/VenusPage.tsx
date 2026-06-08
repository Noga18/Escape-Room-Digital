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

  const [selected, setSelected] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [showError, setShowError] = useState(false);

  const content = getGameContent(language);
  const venus = content.venus;
  const hints = content.hints.venus;

  const handleSelect = (animal: string) => {
    setSelected(animal);
    setShowError(false);
  };

  const handleSubmit = () => {
    if (!selected) return;
    if (selected === venus.correct) {
      completePlanet("venus");
      setLocation("/solar-system");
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

      <div className="w-full max-w-2xl flex flex-col items-center gap-2">
        {/* Image - large but fits on screen */}
        <div className="w-full max-w-lg rounded-xl border-2 border-primary/30 overflow-hidden relative">
          <img
            src="/chameleon-camouflage.png"
            alt="Camouflage"
            className="w-full h-auto max-h-[320px] object-contain"
          />
        </div>

        {/* Question */}
        <h2 className="text-lg font-bold text-center">{venus.question}</h2>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {venus.options.map((animal) => (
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
          {t("submit")}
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
