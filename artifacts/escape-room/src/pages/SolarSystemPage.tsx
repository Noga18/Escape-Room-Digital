import { useLanguage } from "../context/LanguageContext";
import { useGame } from "../context/GameContext";
import { planetOrder } from "../context/GameContext";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { planetColors } from "../data/gameData";

const planetImages: Record<string, string> = {
  mercury: "/planet-mercury.png",
  venus: "/planet-venus.png",
  earth: "/planet-earth.png",
  mars: "/planet-mars.png",
  jupiter: "/planet-jupiter.png",
  saturn: "/planet-saturn.png",
  uranus: "/planet-uranus.png",
  neptune: "/planet-neptune.png",
};

export default function SolarSystemPage() {
  const { t } = useLanguage();
  const { state, getPlanetStatus } = useGame();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-[100dvh] p-8 flex flex-col items-center">
      <div className="text-center mb-12 relative z-10">
        <h1 className="text-4xl font-bold text-primary-foreground mb-4">{t("planets")}</h1>
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-card/50 border border-border">
          <span className="text-xl font-medium">{state.completedPlanets.length}/8</span>
          <span className="text-muted-foreground">{t("parts_found")}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full max-w-6xl relative z-10">
        {planetOrder.map((planetId, index) => {
          const status = getPlanetStatus(planetId);
          const color = planetColors[planetId];
          const isCompleted = status === "completed";
          const isLocked = status === "locked";

          return (
            <motion.div
              key={planetId}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col items-center gap-4 ${isLocked ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
              onClick={() => !isLocked && setLocation(`/planet/${planetId}`)}
            >
              <motion.div
                whileHover={!isLocked ? { scale: 1.1 } : {}}
                className="relative w-32 h-32 rounded-full flex items-center justify-center planet-card overflow-hidden"
                style={{
                  background: planetImages[planetId] ? "transparent" : `radial-gradient(circle at 30% 30%, ${color}, #000)`,
                  boxShadow: isLocked ? "none" : `0 0 30px ${color}80`
                }}
              >
                {planetImages[planetId] && (
                  <img 
                    src={planetImages[planetId]} 
                    alt={planetId}
                    className="w-full h-full object-cover"
                  />
                )}
                {isCompleted && (
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
                    <Check className="w-16 h-16 text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,1)]" />
                  </div>
                )}
                {isLocked && (
                  <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
                    <Lock className="w-12 h-12 text-muted-foreground" />
                  </div>
                )}
              </motion.div>
              <span className="text-xl font-bold uppercase tracking-wider text-card-foreground">
                {t(planetId as any)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
