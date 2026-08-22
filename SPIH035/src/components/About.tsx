"use client";

import { motion } from "framer-motion";
import {
  Languages,
  RefreshCw,
  ShieldAlert,
  Stethoscope,
  LifeBuoy,
  Lock,
  Mic,
  Wifi,
  MessageCircleHeart,
} from "lucide-react";
import AboutFeatureCard from "./AboutFeatureCard";

const solutions = [
  {
    icon: Languages,
    title: "Meaning-aware translation",
    description: 'Understands idioms like "dil mein ghabrahat," not just the words.',
  },
  {
    icon: RefreshCw,
    title: "Evolving, concern-based matching",
    description: "Matched by what you're facing — update it anytime for a new match.",
  },
  {
    icon: ShieldAlert,
    title: "Bullying protection",
    description: "Flagged messages let you block the sender or continue, your call.",
  },
  {
    icon: Stethoscope,
    title: "Medical safety check",
    description: "Flags unverified medical advice — always see a real doctor.",
  },
  {
    icon: LifeBuoy,
    title: "Crisis support",
    description: "Spots serious distress and surfaces verified helplines instantly.",
  },
  {
    icon: Lock,
    title: "Privacy-first by design",
    description: "Auto-masks names, handles, and passwords shared by accident.",
  },
];

const bonus = [
  { icon: Mic, text: "Voice-to-text & text-to-voice input" },
  { icon: Wifi, text: "Works on low connectivity" },
  { icon: MessageCircleHeart, text: "Optional Empathy Copilot for kind reply suggestions" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-emerald-900 sm:text-4xl">
          Why SafeSpeak exists.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-emerald-900/70 sm:text-lg">
          People stay quiet about stress, anxiety, body image, and addiction — fear of judgement
          and language barriers make it worse. Here&apos;s how we fix that.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, i) => (
          <AboutFeatureCard
            key={s.title}
            icon={s.icon}
            title={s.title}
            description={s.description}
            index={i}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-emerald-100/60 px-6 py-5 text-center"
      >
        {bonus.map(({ icon: Icon, text }) => (
          <span
            key={text}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-900/80 sm:text-sm"
          >
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
            {text}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
