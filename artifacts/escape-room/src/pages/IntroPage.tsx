import { useLanguage } from "../context/LanguageContext";
import { languages, Language } from "../data/translations";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function IntroPage() {
  const { language, setLanguage, t, isRtl } = useLanguage();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-2xl w-full flex flex-col items-center gap-8 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground tracking-tight glow-effect">
          Space Escape Room
        </h1>
        
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {languages.map((lang) => (
            <Button
              key={lang}
              variant={language === lang ? "default" : "outline"}
              onClick={() => setLanguage(lang)}
              className="min-w-24 uppercase"
            >
              {lang}
            </Button>
          ))}
        </div>

        <motion.div 
          className="bg-card/50 backdrop-blur-sm border border-border p-6 rounded-2xl shadow-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="text-xl md:text-2xl text-card-foreground leading-relaxed">
            {t("mission")}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            size="lg" 
            className="text-xl px-12 py-8 rounded-full shadow-lg shadow-primary/50 font-bold"
            onClick={() => setLocation("/solar-system")}
          >
            {t("start")}
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
