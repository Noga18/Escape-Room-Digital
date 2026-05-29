import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "../../context/LanguageContext";
import { useGame } from "../../context/GameContext";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlanetLayout } from "../../components/PlanetLayout";
import { HintSystem } from "../../components/HintSystem";
import { neptuneSolution, planetColors } from "../../data/gameData";
import { motion } from "framer-motion";

const sheepNames = ["Fluffy", "Curly", "Spotty", "Woolly"];
const colors = ["white", "black", "gray", "brown"];
const wools = ["soft", "rough", "silky", "thick"];
const ages = ["1", "2", "3", "4"];

export default function NeptunePage() {
  const { t } = useLanguage();
  const { completePlanet } = useGame();
  const [, setLocation] = useLocation();

  const [assignments, setAssignments] = useState<Record<string, any>>({
    Fluffy: {}, Curly: {}, Spotty: {}, Woolly: {}
  });
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [error, setError] = useState(false);

  const handleSelect = (sheep: string, field: string, value: string) => {
    setAssignments(prev => ({
      ...prev,
      [sheep]: { ...prev[sheep], [field]: value }
    }));
  };

  const handleSubmit = () => {
    let allCorrect = true;
    sheepNames.forEach(sheep => {
      const sol = (neptuneSolution as any)[sheep];
      const ans = assignments[sheep];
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
          <h3 className="text-2xl font-bold text-primary mb-6">Clues</h3>
          <ul className="space-y-4 text-lg list-disc list-inside px-4">
            <li>Fluffy is not black.</li>
            <li>Curly is not white and not black.</li>
            <li>Spotty is the youngest (1 year).</li>
            <li>Woolly has rough wool.</li>
            <li>The white sheep has soft wool.</li>
            <li>Fluffy is older than Spotty but younger than Woolly.</li>
          </ul>
        </div>

        <div className="flex-[1.5] bg-card/40 p-8 rounded-2xl border border-border flex flex-col gap-6">
          {sheepNames.map(sheep => (
            <div key={sheep} className="grid grid-cols-4 gap-4 items-center bg-background/50 p-4 rounded-xl border border-primary/20">
              <div className="font-bold text-lg">{sheep}</div>
              <Select value={assignments[sheep].color} onValueChange={(v) => handleSelect(sheep, 'color', v)}>
                <SelectTrigger><SelectValue placeholder="Color" /></SelectTrigger>
                <SelectContent>
                  {colors.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={assignments[sheep].wool} onValueChange={(v) => handleSelect(sheep, 'wool', v)}>
                <SelectTrigger><SelectValue placeholder="Wool" /></SelectTrigger>
                <SelectContent>
                  {wools.map(w => <SelectItem key={w} value={w}>{w}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={assignments[sheep].age} onValueChange={(v) => handleSelect(sheep, 'age', v)}>
                <SelectTrigger><SelectValue placeholder="Age" /></SelectTrigger>
                <SelectContent>
                  {ages.map(a => <SelectItem key={a} value={a}>{a} yrs</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          ))}

          <Button size="lg" className="w-full text-xl mt-4 h-14" onClick={handleSubmit}>
            {t("submit")}
          </Button>

          {error && <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-destructive text-center text-lg">{t("incorrect")}</motion.p>}
          
          <HintSystem 
            attempts={failedAttempts} 
            hints={{
              small: "Use elimination. If Curly isn't white or black, and Fluffy isn't black, who must be black?",
              big: "Spotty is 1. Woolly is 4 (oldest). Fluffy must be 2. So Curly is 3.",
              answer: "Fluffy=White/Soft/2, Curly=Gray/Silky/3, Spotty=Brown/Thick/1, Woolly=Black/Rough/4"
            }} 
          />
        </div>
      </div>
    </PlanetLayout>
  );
}
