"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  Clock,
  RefreshCw,
} from "lucide-react";

interface Transaction {
  id: string;
  type: "deposit" | "transfer" | "analysis" | "withdrawal" | "payment";
  amount?: number;
  description: string;
  timestamp: number;
  status: "complete" | "pending" | "processing";
}

// Use relative offsets instead of Date.now() to avoid hydration mismatch
// Actual timestamps are calculated on client-side in useEffect
const initialTransactionData: Omit<Transaction, "timestamp">[] = [
  {
    id: "1",
    type: "deposit",
    amount: 45000,
    description: "Deposit",
    status: "complete",
  },
  {
    id: "2",
    type: "transfer",
    amount: -12500,
    description: "Transfer",
    status: "complete",
  },
  {
    id: "3",
    type: "analysis",
    description: "Analysis Complete",
    status: "complete",
  },
  {
    id: "4",
    type: "payment",
    amount: -8750,
    description: "Payment",
    status: "complete",
  },
];

// Fixed relative time offsets in milliseconds for SSR/client consistency
const timestampOffsets = [3000, 45000, 120000, 180000];

const newTransactionTypes: Omit<Transaction, "id" | "timestamp">[] = [
  {
    type: "deposit",
    amount: 125000,
    description: "Deposit",
    status: "complete",
  },
  {
    type: "transfer",
    amount: -45000,
    description: "Wire Transfer",
    status: "complete",
  },
  { type: "analysis", description: "Risk Analysis", status: "complete" },
  {
    type: "deposit",
    amount: 78500,
    description: "ACH Deposit",
    status: "complete",
  },
  {
    type: "payment",
    amount: -15000,
    description: "Vendor Payment",
    status: "complete",
  },
  {
    type: "withdrawal",
    amount: -25000,
    description: "Withdrawal",
    status: "processing",
  },
];

function formatTimestamp(timestamp: number, isClient: boolean): string {
  // During SSR, show placeholder text to avoid hydration mismatch
  if (!isClient || timestamp === 0) return "Just now";

  const diff = Math.floor((Date.now() - timestamp) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

function formatAmount(amount: number): string {
  const absAmount = Math.abs(amount);
  if (absAmount >= 1000000) {
    return `$${(absAmount / 1000000).toFixed(1)}M`;
  }
  if (absAmount >= 1000) {
    return `$${(absAmount / 1000).toFixed(0)}K`;
  }
  return `$${absAmount.toLocaleString()}`;
}

interface TransactionFeedProps {
  maxItems?: number;
  autoUpdate?: boolean;
  className?: string;
}

export function TransactionFeed({
  maxItems = 4,
  autoUpdate = true,
  className = "",
}: TransactionFeedProps) {
  // Initialize with placeholder timestamps for SSR (will be updated on client)
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    initialTransactionData.map((t, i) => ({
      ...t,
      timestamp: 0, // Placeholder for SSR
    }))
  );
  const [, setTick] = useState(0);
  const [isClient, setIsClient] = useState(false);

  // Initialize timestamps on client to avoid hydration mismatch
  useEffect(() => {
    setIsClient(true);
    const now = Date.now();
    setTransactions(
      initialTransactionData.map((t, i) => ({
        ...t,
        timestamp: now - timestampOffsets[i],
      }))
    );
  }, []);

  // Update timestamps periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Add new transactions periodically
  const addTransaction = useCallback(() => {
    const randomType =
      newTransactionTypes[
        Math.floor(Math.random() * newTransactionTypes.length)
      ];
    const newTransaction: Transaction = {
      ...randomType,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };

    setTransactions((prev) => [newTransaction, ...prev.slice(0, maxItems - 1)]);
  }, [maxItems]);

  useEffect(() => {
    if (!autoUpdate) return;
    const interval = setInterval(addTransaction, 5000);
    return () => clearInterval(interval);
  }, [autoUpdate, addTransaction]);

  const getIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="w-3.5 h-3.5" />;
      case "transfer":
      case "withdrawal":
      case "payment":
        return <ArrowUpRight className="w-3.5 h-3.5" />;
      case "analysis":
        return <RefreshCw className="w-3.5 h-3.5" />;
    }
  };

  const getStatusIcon = (status: Transaction["status"]) => {
    switch (status) {
      case "complete":
        return <CheckCircle2 className="w-3 h-3 text-emerald" />;
      case "pending":
        return <Clock className="w-3 h-3 text-gold" />;
      case "processing":
        return (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <RefreshCw className="w-3 h-3 text-gold" />
          </motion.div>
        );
    }
  };

  const getAmountColor = (amount?: number) => {
    if (!amount) return "text-white/60";
    return amount > 0 ? "text-emerald" : "text-white";
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-white/60 text-xs font-medium uppercase tracking-wider">
          Recent Transactions
        </span>
        <motion.div
          className="w-2 h-2 rounded-full bg-emerald"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        {transactions.slice(0, maxItems).map((transaction) => (
          <motion.div
            key={transaction.id}
            layout
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{
              duration: 0.3,
              layout: { duration: 0.2 },
            }}
            className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                  transaction.amount && transaction.amount > 0
                    ? "bg-emerald/20 text-emerald"
                    : "bg-white/10 text-white/60"
                }`}
              >
                {getIcon(transaction.type)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-medium">
                    {transaction.description}
                  </span>
                  {getStatusIcon(transaction.status)}
                </div>
                <span className="text-white/40 text-xs">
                  {formatTimestamp(transaction.timestamp, isClient)}
                </span>
              </div>
            </div>
            {transaction.amount !== undefined && (
              <span
                className={`text-sm font-semibold ${getAmountColor(transaction.amount)}`}
              >
                {transaction.amount > 0 ? "+" : ""}
                {formatAmount(transaction.amount)}
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
