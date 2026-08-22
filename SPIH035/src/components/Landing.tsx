"use client";

import { useState } from "react";
import ScrollProgress from "./ScrollProgress";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Features from "./Features";
import About from "./About";
import ChatDemo from "./ChatDemo";
import OnboardingModal from "./OnboardingModal";

export default function Landing() {
  const [modalOpen, setModalOpen] = useState(false);

  function handleComplete() {
    setModalOpen(false);
    requestAnimationFrame(() => {
      document.getElementById("chat-demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div id="top" className="flex flex-1 flex-col bg-slate-50">
      <ScrollProgress />
      <Navbar onGetStarted={() => setModalOpen(true)} />
      <Hero onGetStarted={() => setModalOpen(true)} />
      <Features />
      <About />
      <ChatDemo />
      <footer className="border-t border-emerald-100 py-8 text-center text-sm text-emerald-900/50">
        SafeSpeak is a design demo — no messages are real or stored.
      </footer>
      <OnboardingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onComplete={handleComplete}
      />
    </div>
  );
}
