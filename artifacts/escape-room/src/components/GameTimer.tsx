import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { useLocation } from "wouter";
import { Clock } from "lucide-react";

export function GameTimer() {
  const { getRemainingTime, isTimeUp } = useGame();
  const [, setLocation] = useLocation();
  const [display, setDisplay] = useState("40:00");
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const update = () => {
      const remaining = getRemainingTime();
      if (remaining <= 0) {
        setDisplay("00:00");
        setIsUrgent(true);
        if (isTimeUp()) {
          setLocation("/victory");
        }
        return;
      }

      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      setDisplay(`${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`);
      setIsUrgent(minutes < 5);
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [getRemainingTime, isTimeUp, setLocation]);

  return (
    <div
      className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full border shadow-lg backdrop-blur-md ${
        isUrgent
          ? "bg-red-500/20 border-red-500 text-red-400 animate-pulse"
          : "bg-black/60 border-white/20 text-white"
      }`}
    >
      <Clock className="w-4 h-4" />
      <span className="font-mono font-bold text-lg">{display}</span>
    </div>
  );
}
