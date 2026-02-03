"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Shield,
  PieChart,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import {
  Sparkline,
  BarChart,
  CircularProgress,
} from "@/components/ui/AnimatedChart";
import { TransactionFeed } from "@/components/ui/TransactionFeed";
import { ProcessingStatus } from "@/components/ui/ProcessingStatus";
import { CountUp } from "@/components/ui/CountUp";

gsap.registerPlugin(ScrollTrigger);

type TabType = "analytics" | "risk" | "portfolio";

const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "risk", label: "Risk", icon: Shield },
  { id: "portfolio", label: "Portfolio", icon: PieChart },
];

// Sample data for charts
const sparklineData = [45, 52, 38, 65, 48, 72, 58, 80, 62, 90, 78, 95];
const barChartData = [65, 80, 45, 90, 70, 85, 55, 75];
const portfolioData = [
  { name: "Equities", value: 45, color: "#D4AF37" },
  { name: "Bonds", value: 25, color: "#1E3A5F" },
  { name: "Cash", value: 15, color: "#10B981" },
  { name: "Alternatives", value: 15, color: "#E5C65E" },
];

export function DashboardPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<TabType>("analytics");
  const [totalAssets, setTotalAssets] = useState(2.4);

  // Slight variations in total assets for realism
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalAssets((prev) => {
        const variation = (Math.random() - 0.5) * 0.02;
        return parseFloat((prev + variation).toFixed(2));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      gsap.from(".dashboard-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      // Dashboard card entrance
      gsap.from(".dashboard-card", {
        scrollTrigger: {
          trigger: ".dashboard-card",
          start: "top 85%",
        },
        opacity: 0,
        y: 80,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        immediateRender: false,
      });

      // Inner elements stagger
      gsap.from(".dashboard-inner-element", {
        scrollTrigger: {
          trigger: ".dashboard-card",
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.3,
        ease: "power3.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="dashboard"
      className="relative py-24 overflow-hidden bg-gradient-to-b from-cream-dark via-cream to-cream-dark"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Gradient Orbs */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-navy/10 via-navy/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-gold/10 via-gold/5 to-transparent rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="dashboard-header text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-navy/5 text-navy text-sm font-semibold mb-6 border border-navy/10">
            Interactive Dashboard
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-6">
            Your Command Center for{" "}
            <span className="text-gradient-gold">Financial Intelligence</span>
          </h2>
          <p className="text-xl text-charcoal-light leading-relaxed">
            Real-time analytics, risk monitoring, and portfolio insights in one
            unified interface.
          </p>
        </div>

        {/* Dashboard Card */}
        <div className="dashboard-card max-w-5xl mx-auto perspective-container">
          <motion.div
            className="relative rounded-3xl glass-navy shadow-2xl shadow-navy/20 overflow-hidden"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            {/* Dashboard Header with Tabs */}
            <div className="dashboard-inner-element p-4 border-b border-white/10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Tabs */}
                <div className="flex rounded-xl bg-white/5 p-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-gold text-navy-dark"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  ))}
                </div>

                {/* Status indicator */}
                <div className="flex items-center gap-2 text-sm">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-emerald"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-white/60">Live Data</span>
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {activeTab === "analytics" && (
                  <motion.div
                    key="analytics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                  >
                    {/* Left Column - Key Metrics */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Top Stats Row */}
                      <div className="grid grid-cols-2 gap-4">
                        {/* Total Assets */}
                        <div className="dashboard-inner-element p-5 rounded-2xl bg-white/5 border border-white/10">
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                              <TrendingUp className="w-5 h-5 text-gold" />
                            </div>
                            <span className="text-emerald text-sm font-medium flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              +12.4%
                            </span>
                          </div>
                          <p className="text-white/60 text-xs mb-1">
                            Total Assets
                          </p>
                          <p className="text-white text-2xl sm:text-3xl font-bold">
                            $
                            <CountUp
                              end={totalAssets}
                              decimals={1}
                              duration={1.5}
                            />
                            B
                          </p>
                        </div>

                        {/* Risk Score */}
                        <div className="dashboard-inner-element p-5 rounded-2xl bg-white/5 border border-white/10">
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
                              <Shield className="w-5 h-5 text-emerald" />
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-emerald/20 text-emerald text-xs font-medium">
                              LOW
                            </span>
                          </div>
                          <p className="text-white/60 text-xs mb-1">
                            Risk Score
                          </p>
                          <p className="text-emerald text-2xl sm:text-3xl font-bold">
                            <CountUp end={12} duration={2} />
                            /100
                          </p>
                        </div>
                      </div>

                      {/* Performance Chart */}
                      <div className="dashboard-inner-element p-5 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-white font-semibold">
                              Portfolio Performance
                            </p>
                            <p className="text-white/40 text-xs">
                              Last 12 months
                            </p>
                          </div>
                          <div className="flex gap-2">
                            {["1M", "3M", "1Y"].map((period, i) => (
                              <button
                                key={period}
                                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                                  i === 2
                                    ? "bg-gold/20 text-gold"
                                    : "text-white/40 hover:text-white/60"
                                }`}
                              >
                                {period}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="h-32">
                          <Sparkline
                            data={sparklineData}
                            width={600}
                            height={120}
                            strokeWidth={2.5}
                            color="#D4AF37"
                            gradientId="dashboardSparkline"
                            className="w-full h-full"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Transaction Feed & Processing */}
                    <div className="space-y-6">
                      <div className="dashboard-inner-element p-4 rounded-2xl bg-white/5 border border-white/10">
                        <TransactionFeed maxItems={4} autoUpdate={true} />
                      </div>
                      <ProcessingStatus className="dashboard-inner-element" />
                    </div>
                  </motion.div>
                )}

                {activeTab === "risk" && (
                  <motion.div
                    key="risk"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                  >
                    {/* Risk Overview */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { label: "Market Risk", value: 15, status: "low" },
                          { label: "Credit Risk", value: 8, status: "low" },
                          {
                            label: "Liquidity Risk",
                            value: 22,
                            status: "medium",
                          },
                        ].map((risk, i) => (
                          <div
                            key={i}
                            className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center"
                          >
                            <CircularProgress
                              value={risk.value}
                              size={70}
                              strokeWidth={5}
                              color={
                                risk.status === "low" ? "#10B981" : "#D4AF37"
                              }
                              className="mx-auto mb-3"
                            >
                              <span className="text-white font-bold text-sm">
                                {risk.value}
                              </span>
                            </CircularProgress>
                            <p className="text-white/60 text-xs">
                              {risk.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Risk Alerts */}
                      <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-white font-semibold">
                            Risk Alerts
                          </p>
                          <span className="px-2 py-1 rounded-full bg-emerald/20 text-emerald text-xs">
                            All Clear
                          </span>
                        </div>
                        <div className="space-y-3">
                          {[
                            {
                              text: "Portfolio volatility within acceptable range",
                              status: "ok",
                            },
                            {
                              text: "Concentration risk monitored",
                              status: "ok",
                            },
                            { text: "Currency exposure hedged", status: "ok" },
                          ].map((alert, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0" />
                              <span className="text-white/70 text-sm">
                                {alert.text}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Risk Score Breakdown */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-white font-semibold mb-4">
                        Risk Score Breakdown
                      </p>
                      <div className="space-y-4">
                        {[
                          { label: "Diversification", score: 95 },
                          { label: "Volatility", score: 82 },
                          { label: "Correlation", score: 78 },
                          { label: "Drawdown", score: 90 },
                        ].map((item, i) => (
                          <div key={i}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-white/60">
                                {item.label}
                              </span>
                              <span className="text-white font-medium">
                                {item.score}
                              </span>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${item.score}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "portfolio" && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                  >
                    {/* Portfolio Allocation */}
                    <div className="lg:col-span-2 p-5 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-white font-semibold mb-6">
                        Asset Allocation
                      </p>
                      <div className="flex flex-col sm:flex-row items-center gap-8">
                        {/* Pie Chart Placeholder */}
                        <div className="relative w-40 h-40 flex-shrink-0">
                          <svg
                            viewBox="0 0 100 100"
                            className="w-full h-full -rotate-90"
                          >
                            {
                              portfolioData.reduce(
                                (acc, item, i) => {
                                  const startAngle = acc.angle;
                                  const angle = (item.value / 100) * 360;
                                  const endAngle = startAngle + angle;
                                  const largeArc = angle > 180 ? 1 : 0;
                                  const x1 =
                                    50 +
                                    40 * Math.cos((startAngle * Math.PI) / 180);
                                  const y1 =
                                    50 +
                                    40 * Math.sin((startAngle * Math.PI) / 180);
                                  const x2 =
                                    50 +
                                    40 * Math.cos((endAngle * Math.PI) / 180);
                                  const y2 =
                                    50 +
                                    40 * Math.sin((endAngle * Math.PI) / 180);

                                  acc.paths.push(
                                    <motion.path
                                      key={i}
                                      d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                      fill={item.color}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{
                                        duration: 0.5,
                                        delay: i * 0.1,
                                      }}
                                    />,
                                  );
                                  acc.angle = endAngle;
                                  return acc;
                                },
                                { paths: [] as React.ReactNode[], angle: 0 },
                              ).paths
                            }
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-navy-dark flex items-center justify-center">
                              <p className="text-white text-xs font-medium">
                                100%
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Legend */}
                        <div className="flex-1 grid grid-cols-2 gap-4">
                          {portfolioData.map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                              />
                              <div>
                                <p className="text-white text-sm font-medium">
                                  {item.name}
                                </p>
                                <p className="text-white/40 text-xs">
                                  {item.value}%
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Top Holdings */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-white font-semibold mb-4">
                        Top Holdings
                      </p>
                      <div className="space-y-3">
                        {[
                          {
                            name: "US Treasury Bonds",
                            allocation: "18%",
                            change: "+0.2%",
                          },
                          {
                            name: "S&P 500 Index",
                            allocation: "15%",
                            change: "+1.4%",
                          },
                          {
                            name: "Corporate Bonds",
                            allocation: "12%",
                            change: "+0.1%",
                          },
                          {
                            name: "International Equity",
                            allocation: "10%",
                            change: "-0.3%",
                          },
                        ].map((holding, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-3 rounded-xl bg-white/5"
                          >
                            <div>
                              <p className="text-white text-sm font-medium">
                                {holding.name}
                              </p>
                              <p className="text-white/40 text-xs">
                                {holding.allocation}
                              </p>
                            </div>
                            <span
                              className={`text-sm font-medium ${
                                holding.change.startsWith("+")
                                  ? "text-emerald"
                                  : "text-red-400"
                              }`}
                            >
                              {holding.change}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Monthly Performance */}
                    <div className="lg:col-span-3 p-5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-white font-semibold">
                          Monthly Performance
                        </p>
                        <span className="text-emerald text-sm font-medium">
                          +8.4% YTD
                        </span>
                      </div>
                      <BarChart
                        data={barChartData}
                        width={800}
                        height={100}
                        barWidth={40}
                        gap={30}
                        color="#D4AF37"
                        className="w-full h-24"
                      />
                      <div className="flex justify-between mt-2 text-white/40 text-xs">
                        {[
                          "Jan",
                          "Feb",
                          "Mar",
                          "Apr",
                          "May",
                          "Jun",
                          "Jul",
                          "Aug",
                        ].map((month) => (
                          <span key={month}>{month}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dashboard Footer */}
            <div className="dashboard-inner-element px-6 py-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-white/40 text-xs">
                Last synced: Just now
              </span>
              <div className="flex items-center gap-4">
                <span className="text-white/40 text-xs">
                  Powered by Prime Ledger
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
