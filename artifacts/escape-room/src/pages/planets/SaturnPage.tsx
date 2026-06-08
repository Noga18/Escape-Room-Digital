import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { saturnChallenges, morseCodeTable, planetColors } from "../../data/gameData";
import { getGameContent } from "../../data/gameTranslations";
import { motion } from "framer-motion";

export default function SaturnPage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [currentW, setCurrentW] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [error, setError] = useState(false);

  const challenge = saturnChallenges[currentW];
  const progress = (currentW / saturnChallenges.length) * 100;
  const hints = getGameContent(language).hints.saturn;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.toUpperCase().trim() === challenge.word) {
      setError(false);
      setInputVal("");
      setFailedAttempts(0);
      if (currentW + 1 < saturnChallenges.length) {
        setCurrentW(prev => prev + 1);
      } else {
        completePlanet("saturn");
        setLocation("/solar-system");
      }
    } else {
      setError(true);
      setFailedAttempts(prev => prev + 1);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <PlanetLayout title={t("saturn")} color={planetColors.saturn} progress={progress}>
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        {t("instructions_saturn")}
      </p>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">
        <div className="flex-1 bg-card/60 p-6 rounded-2xl border border-border grid grid-cols-4 md:grid-cols-6 gap-2 text-sm text-center font-mono">
          {Object.entries(morseCodeTable).map(([letter, code]) => (
            <div key={letter} className="bg-background/50 p-2 rounded flex flex-col items-center justify-center">
              <span className="text-primary font-bold text-lg">{letter}</span>
              <span className="text-muted-foreground tracking-widest">{code}</span>
            </div>
          ))}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center bg-card/60 p-8 rounded-2xl border border-border">
          <div className="text-5xl tracking-widest text-primary-foreground font-mono mb-8 py-6 px-12 bg-black/40 rounded-xl w-full text-center overflow-x-auto whitespace-nowrap">
            {challenge.morse}
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <Input
              data-testid="input-morse-translation"
              autoFocus
              className={`h-16 text-center text-2xl uppercase tracking-widest bg-background/50 ${error ? 'border-destructive' : 'border-primary/50'}`}
              placeholder={t("saturn_placeholder")}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <Button data-testid="button-submit-saturn" type="submit" size="lg" className="h-14 text-xl mt-4">
              {t("submit")}
            </Button>
          </form>

          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive mt-4">
              {t("incorrect")}
            </motion.p>
          )}

          <div className="w-full">
            <HintSystem
              attempts={failedAttempts}
              hints={{
                small: hints.small,
                big: `${hints.big_prefix} '${challenge.word[0]}'`,
                answer: `${hints.answer_prefix} ${challenge.word}`,
              }}
            />
          </div>
        </div>
      </div>
    </PlanetLayout>
  );
}
