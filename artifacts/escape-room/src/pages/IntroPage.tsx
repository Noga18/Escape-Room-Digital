import { useLanguage } from "../context/LanguageContext";
import { languages, Language } from "../data/translations";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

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
        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/30 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        </div>
        <span className="text-white font-bold text-lg hidden md:block">Galactica</span>
      </motion.div>

      {/* Language selector - top right on desktop, top left on mobile */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`absolute top-6 z-20 flex flex-wrap gap-2 ${isRtl ? 'left-6 md:left-auto md:right-6' : 'right-6 md:right-6'}`}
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
