"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Visual depth strength — higher feels more dramatic. */
  intensity?: number;
  floatClassName?: string;
};

export default function TiltCharacter({
  children,
  className = "",
  intensity = 12,
  floatClassName = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springX = useSpring(x, { stiffness: 150, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 18, mass: 0.5 });

  const rotateX = useTransform(springY, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(springX, [0, 1], [-intensity, intensity]);
  const translateZ = useTransform(springX, [0, 0.5, 1], [0, intensity, 0]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`[perspective:1000px] ${className}`}
    >
      <motion.div
        whileHover={{ scale: 1.05, y: -6 }}
        animate={{
          scaleY: [1, 1.015, 1],
          y: [0, -2.5, 0],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.div
          style={{ rotateX, rotateY, translateZ, transformStyle: "preserve-3d" }}
          className={`will-change-transform transition-shadow ${floatClassName}`}
          animate={{
            x: [0, 0.8, -0.8, 0],
          }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="drop-shadow-2xl hover:drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-300">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
