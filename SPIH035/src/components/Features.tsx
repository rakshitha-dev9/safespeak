"use client";

import { motion } from "framer-motion";
import { MessageCircleHeart, Languages, ShieldCheck, HeartHandshake } from "lucide-react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: MessageCircleHeart,
    title: "Anonymous Chat",
    description: "Share what's on your mind without ever sharing who you are.",
  },
  {
    icon: Languages,
    title: "Real-Time Translation",
    description: "Speak in your language — messages translate instantly, both ways.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Detection",
    description: "Every message is quietly screened to keep conversations kind and safe.",
  },
  {
    icon: HeartHandshake,
    title: "Concern-Based Matching",
    description: "Get paired with someone who genuinely understands what you're going through.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-4 top-0 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl sm:h-64 sm:w-64"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-4 bottom-0 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl sm:h-72 sm:w-72"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto mb-14 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-emerald-900 sm:text-4xl">
          Built to feel calm, not clinical.
        </h2>
        <p className="mt-3 text-base text-emerald-900/70 sm:text-lg">
          Everything about SafeSpeak is designed to make opening up feel easy.
        </p>
      </motion.div>

      <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <FeatureCard
            key={f.title}
            icon={f.icon}
            title={f.title}
            description={f.description}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
