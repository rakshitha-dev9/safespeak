"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-8 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-teal-200/40 via-emerald-200/30 to-transparent blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-[-6rem] h-96 w-96 rounded-full bg-teal-200/50 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-16 pb-20 text-center sm:pt-24 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-900"
        >
          <Sparkles className="h-4 w-4" strokeWidth={2.25} />
          SafeSpeak
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          <motion.h1
            variants={item}
            className="max-w-4xl bg-gradient-to-r from-emerald-900 to-teal-600 bg-clip-text text-5xl font-black leading-[1.1] tracking-tight text-transparent sm:text-6xl md:text-7xl"
          >
            A safe space to say what&apos;s really on your mind.
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 flex max-w-xl flex-col gap-1.5 text-base leading-relaxed text-emerald-900/70 sm:text-lg"
          >
            <p>Talk anonymously with someone who&apos;s been there — no names, no judgement.</p>
            <p>Every message translates in real time, so language is never a barrier.</p>
            <p>A gentle safety layer watches over the conversation, so you can just talk.</p>
          </motion.div>

          <motion.div variants={item} className="mt-10">
            <motion.button
              onClick={onGetStarted}
              animate={{
                boxShadow: [
                  "0 10px 30px rgba(20,184,166,0.35)",
                  "0 14px 42px rgba(20,184,166,0.6)",
                  "0 10px 30px rgba(20,184,166,0.35)",
                ],
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-teal-500 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-teal-600"
            >
              Get Started
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
