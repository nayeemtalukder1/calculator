"use client";

import { useEffect, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface CosmicBackgroundProps {
  children?: ReactNode;
}

export default function CosmicBackground({ children }: CosmicBackgroundProps) {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    // Set dimensions on mount to avoid hydration mismatch
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* BACKGROUND */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-black to-blue-900 overflow-hidden">

        {/* GIANT ORB */}
        <div className="absolute top-0 left-0 w-96 h-96 -translate-x-48 -translate-y-32">
          <div
            className="absolute inset-0 rounded-full blur-3xl animate-pulse"
            style={{
              background: "radial-gradient(circle, #ff00ff 0%, #00ffff 50%, transparent 70%)",
            }}
          />
        </div>

        {/* FLOATING PARTICLES - Constant Ambient Movement */}
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            initial={{
              x: Math.random() * dimensions.width,
              y: dimensions.height + 20
            }}
            animate={{ y: -100 }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear",
            }}
            style={{
              background: i % 3 === 0 ? "#ff006e" : i % 2 === 0 ? "#00ffff" : "#ff00ff",
              boxShadow: "0 0 15px currentColor",
            }}
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="relative z-10">{children}</div>
    </>
  );
}