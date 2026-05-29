import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, KeyRound, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface HintSystemProps {
  attempts: number;
  hints: {
    small: string;
    big: string;
    answer: string;
  };
}

export function HintSystem({ attempts, hints }: HintSystemProps) {
  const { t } = useLanguage();

  if (attempts < 3) return null;

  return (
    <div className="w-full flex flex-col gap-4 mt-6">
      {attempts >= 3 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Alert className="bg-yellow-500/10 border-yellow-500/50 text-yellow-500">
            <Lightbulb className="h-5 w-5 !text-yellow-500" />
            <AlertTitle>{t('hint')}</AlertTitle>
            <AlertDescription className="text-yellow-500/90">{hints.small}</AlertDescription>
          </Alert>
        </motion.div>
      )}

      {attempts >= 4 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Alert className="bg-orange-500/10 border-orange-500/50 text-orange-500">
            <KeyRound className="h-5 w-5 !text-orange-500" />
            <AlertTitle>{t('big_hint')}</AlertTitle>
            <AlertDescription className="text-orange-500/90">{hints.big}</AlertDescription>
          </Alert>
        </motion.div>
      )}

      {attempts >= 5 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Alert className="bg-green-500/10 border-green-500/50 text-green-500">
            <CheckCircle2 className="h-5 w-5 !text-green-500" />
            <AlertTitle>{t('show_answer')}</AlertTitle>
            <AlertDescription className="text-green-500/90">{hints.answer}</AlertDescription>
          </Alert>
        </motion.div>
      )}
    </div>
  );
}
