"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

interface ScrollSvgPathProps {
  className?: string;
}

const ScrollSvgPath: React.FC<ScrollSvgPathProps> = ({ className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden pointer-events-none ${className}`}
      style={{ height: "400vh" }} // Extends through multiple sections
    >
      {/* SVG positioned absolutely to follow scroll */}
      <FoodPathSVG
        className="absolute top-0 left-0 w-full h-full"
        scrollYProgress={scrollYProgress}
      />
    </div>
  );
};

const FoodPathSVG = ({
  className,
  scrollYProgress,
}: {
  className: string;
  scrollYProgress: any;
}) => {
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1200 3000"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="foodGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fec023" />
          <stop offset="50%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      
      {/* Food delivery themed curved path */}
      <motion.path
        d="M200 100 
           Q 400 200, 600 150
           Q 800 100, 1000 200
           Q 900 400, 700 500
           Q 500 600, 300 700
           Q 500 800, 800 900
           Q 1000 1000, 900 1200
           Q 700 1400, 500 1300
           Q 300 1200, 400 1500
           Q 600 1700, 800 1600
           Q 1000 1500, 900 1800
           Q 700 2000, 500 1900
           Q 300 1800, 200 2100
           Q 400 2300, 600 2200
           Q 800 2100, 1000 2300
           Q 900 2500, 700 2600
           Q 500 2700, 600 2900"
        stroke="url(#foodGradient)"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          pathLength,
          strokeDasharray: pathLength,
          strokeDashoffset: useTransform(pathLength, (value) => 1 - value),
        }}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
      />

      {/* Decorative food icons that appear along the path */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {/* Pizza slice at 20% */}
        <motion.circle
          cx="600"
          cy="150"
          r="8"
          fill="#fec023"
          style={{ opacity: useTransform(scrollYProgress, [0.15, 0.25], [0, 1]) }}
        />
        
        {/* Burger at 40% */}
        <motion.circle
          cx="700"
          cy="500"
          r="8"
          fill="#ea580c"
          style={{ opacity: useTransform(scrollYProgress, [0.35, 0.45], [0, 1]) }}
        />
        
        {/* Biryani bowl at 60% */}
        <motion.circle
          cx="900"
          cy="1200"
          r="8"
          fill="#dc2626"
          style={{ opacity: useTransform(scrollYProgress, [0.55, 0.65], [0, 1]) }}
        />
        
        {/* Delivery bike at 80% */}
        <motion.circle
          cx="500"
          cy="1900"
          r="8"
          fill="#fec023"
          style={{ opacity: useTransform(scrollYProgress, [0.75, 0.85], [0, 1]) }}
        />
      </motion.g>
    </svg>
  );
};

export { ScrollSvgPath };
