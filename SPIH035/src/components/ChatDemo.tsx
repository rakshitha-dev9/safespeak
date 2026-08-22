"use client";

import { motion } from "framer-motion";
import { Languages, ShieldCheck, Send } from "lucide-react";

const bubbleVariant = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export default function ChatDemo() {
  return (
    <section id="chat-demo" className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-emerald-900 sm:text-4xl">
          See a conversation in action.
        </h2>
        <p className="mt-3 text-base text-emerald-900/70 sm:text-lg">
          A preview of what talking on SafeSpeak feels like. (Demo only — not live.)
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-emerald-100 shadow-[0_24px_60px_rgba(6,95,70,0.15)]"
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-emerald-200/70 bg-emerald-100 px-6 py-5">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 text-sm font-bold text-white">
            A
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-emerald-100 bg-teal-400" />
          </span>
          <div>
            <p className="text-sm font-bold text-emerald-900">Matched — Exam Stress</p>
            <p className="text-xs text-emerald-900/60">Anonymous_Owl · online now</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex flex-col gap-5 bg-slate-50 px-5 py-7 sm:px-7">
          {/* Incoming Hindi message */}
          <motion.div
            variants={bubbleVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col items-start gap-1.5"
          >
            <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-emerald-100 px-5 py-3.5">
              <p className="text-[15px] font-semibold text-emerald-900">
                मुझे बहुत exam के stress है
              </p>
              <div className="mt-2 flex items-center gap-1.5 border-t border-emerald-200 pt-2 text-xs text-emerald-900/60">
                <Languages className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                <span>Translated: &quot;I&apos;m feeling a lot of stress about my exams&quot;</span>
              </div>
            </div>
            <span className="ml-1 text-xs text-emerald-900/40">10:42 AM</span>
          </motion.div>

          {/* Outgoing reply */}
          <motion.div
            variants={bubbleVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-col items-end gap-1.5"
          >
            <div className="max-w-[85%] rounded-3xl rounded-br-md bg-teal-500 px-5 py-3.5 text-white">
              <p className="text-[15px] font-semibold">
                I totally get that feeling. Want to talk about what&apos;s stressing you the most?
              </p>
              <div className="mt-2 flex items-center gap-1.5 border-t border-white/25 pt-2 text-xs text-white/80">
                <Languages className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                <span>
                  Translated for them: &quot;मैं उस एहसास को पूरी तरह समझता हूं। क्या आप बताना
                  चाहेंगे कि आपको सबसे ज़्यादा किस बात का stress है?&quot;
                </span>
              </div>
            </div>
            <span className="mr-1 text-xs text-emerald-900/40">10:43 AM</span>
          </motion.div>

          {/* Incoming follow-up */}
          <motion.div
            variants={bubbleVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-start gap-1.5"
          >
            <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-emerald-100 px-5 py-3.5">
              <p className="text-[15px] font-semibold text-emerald-900">हाँ, physics का paper है</p>
              <div className="mt-2 flex items-center gap-1.5 border-t border-emerald-200 pt-2 text-xs text-emerald-900/60">
                <Languages className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                <span>Translated: &quot;Yeah, it&apos;s the physics paper&quot;</span>
              </div>
            </div>
            <span className="ml-1 text-xs text-emerald-900/40">10:44 AM</span>
          </motion.div>
        </div>

        {/* Safety banner + input */}
        <div className="border-t border-emerald-200/70 bg-emerald-100 px-5 py-5 sm:px-7">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-emerald-900">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.25} />
            Message reviewed for safety
          </div>
          <div className="flex items-center gap-3 rounded-full bg-slate-50 px-5 py-3">
            <input
              disabled
              placeholder="Type a message... (demo preview)"
              className="w-full bg-transparent text-sm text-emerald-900/50 outline-none placeholder:text-emerald-900/40"
            />
            <button
              disabled
              aria-label="Send"
              className="flex h-9 w-9 shrink-0 cursor-not-allowed items-center justify-center rounded-full bg-teal-500 text-white opacity-60"
            >
              <Send className="h-4 w-4" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
