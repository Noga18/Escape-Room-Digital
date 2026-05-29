import { useLanguage } from "../context/LanguageContext";
import { useGame } from "../context/GameContext";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function VictoryPage() {
  const { t } = useLanguage();
  const { state, resetGame } = useGame();
  const [, setLocation] = useLocation();

  const timeTaken = state.endTime ? Math.floor((state.endTime - state.startTime) / 1000) : 0;
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="max-w-2xl w-full text-center space-y-8 bg-card/80 p-12 rounded-3xl border border-primary glow-effect relative z-10"
      >
        <h1 className="text-5xl font-bold text-primary-foreground">
          {t("victory")}
        </h1>
        
        <div className="text-2xl text-muted-foreground">
          {t("time_taken")}: {minutes}m {seconds}s
        </div>

        <Button
          size="lg"
          onClick={() => {
            resetGame();
            setLocation("/");
          }}
          className="mt-8 text-xl px-12 py-6 rounded-full"
        >
          {t("play_again")}
        </Button>
      </motion.div>
    </div>
  );
}
