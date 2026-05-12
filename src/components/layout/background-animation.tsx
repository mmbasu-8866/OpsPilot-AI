"use client";

import React, { useEffect, useState, memo } from "react";

const BackgroundAnimationComponent = () => {
  const [nodes, setNodes] = useState<
    {
      id: number;
      top: string;
      left: string;
      delay: string;
      duration: string;
      rotate: string;
    }[]
  >([]);

  useEffect(() => {
    // Fewer nodes (10 instead of 15) for better performance
    const newNodes = [...Array(10)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${20 + Math.random() * 30}s`, // Slower, more subtle movement
      rotate: `${Math.random() * 360}deg`,
    }));
    setNodes(newNodes);
  }, []);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none select-none">
      {/* Deep Background Layer */}
      <div className="absolute inset-0 bg-background" />

      {/* Subtle Base Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_hsl(var(--primary)/0.08)_0%,_transparent_50%),_radial-gradient(circle_at_50%_120%,_hsl(var(--accent)/0.05)_0%,_transparent_50%)]" />

      {/* Neural Grid Pattern - CSS Optimized */}
      <div className="absolute inset-0 neural-grid opacity-[0.15]" />

      {/* Animated Flow Particles */}
      <div className="absolute inset-0">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute h-px w-64 bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-neural-flow will-change-transform"
            style={{
              top: node.top,
              left: node.left,
              animationDelay: node.delay,
              animationDuration: node.duration,
              transform: `rotate(${node.rotate})`,
            }}
          />
        ))}
      </div>

      {/* Large Decorative Glows - Pure CSS, No JS */}
      <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full animate-pulse-glow" />
      <div className="absolute -bottom-[10%] -left-[10%] w-[50%] h-[50%] bg-accent/5 blur-[120px] rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }} />
    </div>
  );
};

export const BackgroundAnimation = memo(BackgroundAnimationComponent);
