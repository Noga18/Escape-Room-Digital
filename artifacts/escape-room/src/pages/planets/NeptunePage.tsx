import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { neptuneSolution, planetColors } from "../../data/gameData";
import { getGameContent, sheepKeys, colorKeys, woolKeys, ageKeys } from "../../data/gameTranslations";
import { motion } from "framer-motion";

export default function NeptunePage() {
  const { t, language } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const content = getGameContent(language);
  const { clues, sheep_names, colors, wools } = content.neptune;
  const hints = content.hints.neptune;

  const [assignments, setAssignments] = useState<Record<string, Record<string, string>>>({
    Fluffy: {}, Curly: {}, Spotty: {}, Woolly: {},
  });
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [error, setError] = useState(false);

  const handleSelect = (sheepKey: string, field: string, value: string) => {
    setAssignments(prev => ({
      ...prev,
      [sheepKey]: { ...prev[sheepKey], [field]: value },
    }));
  };

  const handleSubmit = () => {
    let allCorrect = true;
    sheepKeys.forEach(sheepKey => {
      const sol = (neptuneSolution as Record<string, { color: string; wool: string; age: string }>)[sheepKey];
      const ans = assignments[sheepKey];
      if (ans.color !== sol.color || ans.wool !== sol.wool || ans.age !== sol.age) {
        allCorrect = false;
      }
    });

    if (allCorrect) {
      setError(false);
      completePlanet("neptune");
      setLocation("/solar-system");
    } else {
      setError(true);
      setFailedAttempts(prev => prev + 1);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <PlanetLayout title={t("neptune")} color={planetColors.neptune}>
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        {t("instructions_neptune")}
      </p>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
        <div className="flex-1 bg-card/60 p-8 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold text-primary mb-6">{t("neptune_clues_label")}</h3>
          <ul className="space-y-4 text-lg list-disc list-inside px-4">
            {clues.map((clue, i) => (
              <li key={i}>{clue}</li>
            ))}
          </ul>
        </div>

        <div className="flex-[1.5] bg-card/40 p-8 rounded-2xl border border-border flex flex-col gap-6">
          {sheepKeys.map((sheepKey, idx) => (
            <div key={sheepKey} className="grid grid-cols-4 gap-4 items-center bg-background/50 p-4 rounded-xl border border-primary/20">
              <div className="font-bold text-lg">{sheep_names[idx]}</div>
              <Select
                value={assignments[sheepKey].color}
                onValueChange={(v) => handleSelect(sheepKey, 'color', v)}
              >
                <SelectTrigger data-testid={`select-color-${sheepKey}`}>
                  <SelectValue placeholder={t("neptune_color")} />
                </SelectTrigger>
                <SelectContent>
                  {colorKeys.map(c => (
                    <SelectItem key={c} value={c}>{colors[c]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={assignments[sheepKey].wool}
                onValueChange={(v) => handleSelect(sheepKey, 'wool', v)}
              >
                <SelectTrigger data-testid={`select-wool-${sheepKey}`}>
                  <SelectValue placeholder={t("neptune_wool")} />
                </SelectTrigger>
                <SelectContent>
                  {woolKeys.map(w => (
                    <SelectItem key={w} value={w}>{wools[w]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={assignments[sheepKey].age}
                onValueChange={(v) => handleSelect(sheepKey, 'age', v)}
              >
                <SelectTrigger data-testid={`select-age-${sheepKey}`}>
                  <SelectValue placeholder={t("neptune_age")} />
                </SelectTrigger>
                <SelectContent>
                  {ageKeys.map(a => (
                    <SelectItem key={a} value={a}>{a} {t("neptune_yrs")}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}

          <Button
            data-testid="button-submit-neptune"
            size="lg"
            className="w-full text-xl mt-4 h-14"
            onClick={handleSubmit}
          >
            {t("submit")}
          </Button>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-destructive text-center text-lg"
            >
              {t("incorrect")}
            </motion.p>
          )}

          <HintSystem
            attempts={failedAttempts}
            hints={{
              small: hints.small,
              big: hints.big,
              answer: hints.answer,
            }}
          />
        </div>
      </div>
    </PlanetLayout>
  );
}
