import { useLanguage } from "../context/LanguageContext";
import { languages, Language } from "../data/translations";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import galaxiaLogo from "@assets/Screenshot_2025-09-24_110636_1781006257474.png";

const languageLabels: Record<Language, string> = {
  he: "עברית",
  en: "English",
  ar: "العربية",
  fr: "Français",
  sv: "Svenska",
  ja: "日本語",
  it: "Italiano",
  ru: "Русский",
};

export default function IntroPage() {
  const { language, setLanguage, t, isRtl } = useLanguage();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0 z-0" />

      {/* Logo area - top left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-6 left-6 z-20 flex items-center gap-3"
      >
        <img 
          src={galaxiaLogo} 
          alt="Galaxia" 
          className="h-20 w-auto"
          style={{ filter: 'invert(1) brightness(1.5) drop-shadow(0 0 12px rgba(255,255,255,0.4))' }}
        />
      </motion.div>

      {/* Language selector - top center below logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`absolute top-20 z-20 flex flex-wrap gap-2 justify-center left-0 right-0 px-4`}
      >
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
              language === lang
                ? "bg-white/20 text-white border-white/50"
                : "bg-black/30 text-white/60 border-white/20 hover:text-white hover:border-white/40"
            }`}
          >
            {languageLabels[lang]}
          </button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`z-10 max-w-3xl w-full flex flex-col items-center gap-8 text-center ${
          isRtl ? "rtl" : ""
        }`}
      >
        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-5xl md:text-7xl font-black text-white tracking-tight"
          style={{ textShadow: '0 0 60px rgba(255,255,255,0.4), 0 0 120px rgba(255,255,255,0.2)' }}
        >
          {t("game_title")}
        </motion.h1>

        {/* Mission description box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-black/40 backdrop-blur-md border border-white/30 rounded-2xl px-8 py-6 max-w-2xl"
        >
          <p className="text-lg md:text-xl text-white leading-relaxed" style={{ textShadow: '0 0 20px rgba(0,0,0,0.8)' }}>
            {t("mission")}
          </p>
        </motion.div>

        {/* Start button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <Button
            size="lg"
            className="bg-white text-black hover:bg-white/90 text-xl px-10 py-6 rounded-full shadow-lg font-bold flex items-center gap-3"
            onClick={() => setLocation("/solar-system")}
          >
            <Play className="w-5 h-5 fill-black" />
            {t("start")}
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
