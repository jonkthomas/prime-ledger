"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

interface ProcessingStatusProps {
  avgLatency?: number;
  progress?: number;
  className?: string;
}

export function ProcessingStatus({
  avgLatency = 150,
  progress = 89,
  className = "",
}: ProcessingStatusProps) {
  const [lastUpdate, setLastUpdate] = useState(2);
  const [currentProgress, setCurrentProgress] = useState(progress);
  const [currentLatency, setCurrentLatency] = useState(avgLatency);

  // Simulate live updates
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setLastUpdate((prev) => (prev >= 10 ? 1 : prev + 1));
      // Slight variations in progress and latency for realism
      setCurrentProgress(progress + Math.floor(Math.random() * 6) - 3);
      setCurrentLatency(avgLatency + Math.floor(Math.random() * 30) - 15);
    }, 1000);

    return () => clearInterval(updateInterval);
  }, [progress, avgLatency]);

  return (
    <div
      className={`p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 ${className}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          className="w-8 h-8 rounded-lg bg-gold/20 flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Zap className="w-4 h-4 text-gold" />
        </motion.div>
        <div>
          <p className="text-white/60 text-xs">Processing</p>
          <p className="text-white font-semibold">{currentLatency}ms avg</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(100, Math.max(0, currentProgress))}%`,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-white/40 text-xs">Throughput</span>
          <span className="text-white/60 text-xs">{currentProgress}%</span>
        </div>
      </div>

      {/* Last update */}
      <div className="flex items-center gap-2">
        <motion.div
          className="w-2 h-2 rounded-full bg-emerald"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-white/40 text-xs">
          Last update: {lastUpdate}s ago
        </span>
      </div>
    </div>
  );
}
