"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface AboutFeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function AboutFeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: AboutFeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.1, ease: "easeOut" }}
      className="flex items-start gap-4 rounded-3xl bg-emerald-100 p-6"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-500 text-white shadow-md">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <div>
        <h3 className="text-sm font-bold text-emerald-900">{title}</h3>
        <p className="mt-1 text-sm leading-snug text-emerald-900/70">{description}</p>
      </div>
    </motion.div>
  );
}
