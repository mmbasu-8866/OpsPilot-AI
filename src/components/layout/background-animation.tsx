"use client";

import React, { useEffect, useState } from "react";

export function BackgroundAnimation() {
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
    // Generate static nodes after hydration to avoid mismatch
    const newNodes = [...Array(15)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${15 + Math.random() * 20}s`,
      rotate: `${Math.random() * 360}deg`,
    }));
    setNodes(newNodes);
  }, []);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--primary)/0.05)_0%,_transparent_70%)]" />

      {/* Neural Grid Pattern */}
      <div className="absolute inset-0 neural-grid opacity-30" />

      {/* Animated Flow Particles */}
      <div className="absolute inset-0">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute h-px w-48 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-neural-flow"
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

      {/* Decorative Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
    </div>
  );
}
