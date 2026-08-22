"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar({ onGetStarted }: { onGetStarted: () => void }) {
  function handleLogoClick(e: React.MouseEvent) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAboutClick(e: React.MouseEvent) {
    e.preventDefault();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 border-b border-emerald-100 bg-slate-50/85 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          onClick={handleLogoClick}
          className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-emerald-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
            <Sparkles className="h-4 w-4" strokeWidth={2.25} />
          </span>
          SafeSpeak
        </a>

        <nav className="flex items-center gap-3 sm:gap-6">
          <a
            href="#about"
            onClick={handleAboutClick}
            className="hidden text-sm font-semibold text-emerald-900/80 transition-colors hover:text-emerald-900 sm:inline-block"
          >
            About
          </a>
          <motion.button
            onClick={onGetStarted}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-teal-600"
          >
            Get Started
          </motion.button>
        </nav>
      </div>
    </motion.header>
  );
}
