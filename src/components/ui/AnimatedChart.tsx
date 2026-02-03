"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  strokeWidth?: number;
  color?: string;
  gradientId?: string;
  animate?: boolean;
  className?: string;
}

export function Sparkline({
  data,
  width = 120,
  height = 40,
  strokeWidth = 2,
  color = "#D4AF37",
  gradientId = "sparklineGradient",
  animate = true,
  className = "",
}: SparklineProps) {
  const ref = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [pathLength, setPathLength] = useState(0);
  const [isAnimated, setIsAnimated] = useState(!animate);

  // Normalize data to fit within SVG viewport
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / range) * (height - 10) - 5;
    return { x, y };
  });

  // Create smooth curve path
  const pathD = points.reduce((acc, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const prev = points[index - 1];
    const cp1x = prev.x + (point.x - prev.x) / 3;
    const cp2x = prev.x + (2 * (point.x - prev.x)) / 3;
    return `${acc} C ${cp1x} ${prev.y} ${cp2x} ${point.y} ${point.x} ${point.y}`;
  }, "");

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [data]);

  useEffect(() => {
    if (isInView && animate && !isAnimated) {
      const timer = setTimeout(() => setIsAnimated(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, animate, isAnimated]);

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Area fill */}
      <path
        d={`${pathD} L ${width} ${height} L 0 ${height} Z`}
        fill={`url(#${gradientId})`}
        style={{
          opacity: isAnimated ? 1 : 0,
          transition: "opacity 0.5s ease-out 0.5s",
        }}
      />

      {/* Line */}
      <path
        ref={pathRef}
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: pathLength,
          strokeDashoffset: isAnimated ? 0 : pathLength,
          transition: animate ? "stroke-dashoffset 1s ease-out" : "none",
        }}
      />

      {/* End dot */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r={3}
          fill={color}
          style={{
            opacity: isAnimated ? 1 : 0,
            transition: "opacity 0.3s ease-out 0.8s",
          }}
        />
      )}
    </svg>
  );
}

interface BarChartProps {
  data: number[];
  width?: number;
  height?: number;
  barWidth?: number;
  gap?: number;
  color?: string;
  animate?: boolean;
  className?: string;
}

export function BarChart({
  data,
  width = 120,
  height = 40,
  barWidth = 8,
  gap = 4,
  color = "#D4AF37",
  animate = true,
  className = "",
}: BarChartProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isAnimated, setIsAnimated] = useState(!animate);

  const max = Math.max(...data);
  const totalWidth = data.length * barWidth + (data.length - 1) * gap;
  const startX = (width - totalWidth) / 2;

  useEffect(() => {
    if (isInView && animate && !isAnimated) {
      const timer = setTimeout(() => setIsAnimated(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, animate, isAnimated]);

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
    >
      <defs>
        <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {data.map((value, index) => {
        const barHeight = (value / max) * (height - 4);
        const x = startX + index * (barWidth + gap);
        const y = height - barHeight;

        return (
          <rect
            key={index}
            x={x}
            y={isAnimated ? y : height}
            width={barWidth}
            height={isAnimated ? barHeight : 0}
            rx={barWidth / 2}
            fill="url(#barGradient)"
            style={{
              transition: animate
                ? `all 0.5s ease-out ${index * 0.1}s`
                : "none",
            }}
          />
        );
      })}
    </svg>
  );
}

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  animate?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function CircularProgress({
  value,
  max = 100,
  size = 80,
  strokeWidth = 6,
  color = "#D4AF37",
  bgColor = "rgba(255,255,255,0.1)",
  animate = true,
  className = "",
  children,
}: CircularProgressProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isAnimated, setIsAnimated] = useState(!animate);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(value / max, 1);
  const offset = circumference - percentage * circumference;

  useEffect(() => {
    if (isInView && animate && !isAnimated) {
      const timer = setTimeout(() => setIsAnimated(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, animate, isAnimated]);

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={isAnimated ? offset : circumference}
          style={{
            transition: animate ? "stroke-dashoffset 1s ease-out" : "none",
          }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}
