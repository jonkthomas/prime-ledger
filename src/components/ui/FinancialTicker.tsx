"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  symbol: string;
  value: string;
  change: number;
}

const initialTickerData: TickerItem[] = [
  { symbol: "USD/EUR", value: "1.0842", change: 0.12 },
  { symbol: "S&P 500", value: "4,783.45", change: 0.34 },
  { symbol: "10Y Treasury", value: "4.12%", change: -0.02 },
  { symbol: "BTC/USD", value: "43,250", change: 1.24 },
  { symbol: "Gold", value: "2,048.30", change: 0.18 },
  { symbol: "Dow Jones", value: "37,545.23", change: 0.21 },
  { symbol: "NASDAQ", value: "14,972.76", change: 0.47 },
  { symbol: "EUR/GBP", value: "0.8612", change: -0.08 },
];

interface FinancialTickerProps {
  speed?: number;
  className?: string;
}

export function FinancialTicker({
  speed = 30,
  className = "",
}: FinancialTickerProps) {
  const [tickerData, setTickerData] = useState<TickerItem[]>(initialTickerData);
  const [isPaused, setIsPaused] = useState(false);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData((prev) =>
        prev.map((item) => {
          const changeVariation = (Math.random() - 0.5) * 0.1;
          const newChange = parseFloat(
            (item.change + changeVariation).toFixed(2),
          );
          return {
            ...item,
            change: newChange,
          };
        }),
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const renderTickerItem = (item: TickerItem, index: number) => (
    <div
      key={`${item.symbol}-${index}`}
      className="flex items-center gap-2 px-6 whitespace-nowrap"
    >
      <span className="text-white/60 font-medium">{item.symbol}</span>
      <span className="text-white font-semibold">{item.value}</span>
      <span
        className={`flex items-center gap-0.5 text-sm font-medium ${
          item.change >= 0 ? "text-emerald" : "text-red-400"
        }`}
      >
        {item.change >= 0 ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )}
        {item.change >= 0 ? "+" : ""}
        {item.change.toFixed(2)}%
      </span>
    </div>
  );

  return (
    <div
      className={`relative overflow-hidden bg-navy-dark/80 backdrop-blur-sm border-b border-white/5 py-2 ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <motion.div
        className="flex"
        animate={{
          x: isPaused ? 0 : [0, "-50%"],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          },
        }}
        style={{ width: "fit-content" }}
      >
        {/* Render twice for seamless loop */}
        <div className="flex">
          {tickerData.map((item, index) => renderTickerItem(item, index))}
        </div>
        <div className="flex">
          {tickerData.map((item, index) =>
            renderTickerItem(item, index + tickerData.length),
          )}
        </div>
      </motion.div>

      {/* Gradient fade edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-navy-dark to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-navy-dark to-transparent pointer-events-none" />
    </div>
  );
}
