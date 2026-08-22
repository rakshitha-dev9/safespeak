"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const CONCERNS = ["Exam Stress", "Anxiety", "Body Image", "Addiction", "Other"];
const LANGUAGES = ["Hindi", "Tamil", "Telugu", "English"];
const MOOD_LABELS = ["Struggling", "Low", "Okay", "Good", "Great"];

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function OnboardingModal({ open, onClose, onComplete }: OnboardingModalProps) {
  const [concern, setConcern] = useState<string | null>(null);
  const [mood, setMood] = useState(3);
  const [language, setLanguage] = useState<string | null>(null);

  const canContinue = Boolean(concern && language);
  const sliderFill = `${((mood - 1) / 4) * 100}%`;

  function handleStart() {
    if (!canContinue) return;
    onComplete();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-emerald-950/40 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-slate-50 p-8 shadow-2xl sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 transition-colors hover:bg-emerald-200"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>

            <h3 className="text-2xl font-extrabold tracking-tight text-emerald-900">
              Let&apos;s find your match
            </h3>
            <p className="mt-1.5 text-sm text-emerald-900/70">
              A few quick picks — nothing here is saved or shared.
            </p>

            {/* Concern */}
            <div className="mt-7">
              <p className="text-sm font-bold text-emerald-900">What&apos;s on your mind?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CONCERNS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setConcern(c)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      concern === c
                        ? "bg-teal-500 text-white"
                        : "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-emerald-900">How are you feeling right now?</p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                  {MOOD_LABELS[mood - 1]}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
                className="mood-slider mt-4 w-full cursor-pointer"
                style={{ "--fill": sliderFill } as CSSProperties}
              />
              <div className="mt-1.5 flex justify-between text-xs text-emerald-900/50">
                {MOOD_LABELS.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="mt-7">
              <p className="text-sm font-bold text-emerald-900">Preferred language</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLanguage(l)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      language === l
                        ? "bg-teal-500 text-white"
                        : "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <motion.button
              onClick={handleStart}
              disabled={!canContinue}
              whileHover={canContinue ? { scale: 1.03 } : undefined}
              whileTap={canContinue ? { scale: 0.97 } : undefined}
              className="mt-9 w-full rounded-full bg-teal-500 px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_30px_rgba(20,184,166,0.35)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              Start Matching
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
