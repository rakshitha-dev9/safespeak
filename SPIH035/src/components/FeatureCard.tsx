"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [18, -18]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-18, 18]), {
    stiffness: 220,
    damping: 20,
  });
  const scale = useSpring(1, { stiffness: 220, damping: 22 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    scale.set(1);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => scale.set(1.06)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="group relative rounded-3xl bg-emerald-100 p-8 shadow-[0_8px_30px_rgba(6,95,70,0.08)] transition-shadow duration-300 hover:shadow-[0_28px_55px_rgba(6,95,70,0.25)]"
      >
        <div style={{ transform: "translateZ(48px)" }} className="flex flex-col gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500 text-white shadow-md">
            <Icon className="h-6 w-6" strokeWidth={2} />
          </span>
          <h3 className="text-lg font-bold text-emerald-900">{title}</h3>
          <p className="text-sm leading-relaxed text-emerald-900/70">{description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
