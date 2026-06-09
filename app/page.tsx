"use client";

import { useState } from "react";
import ChatView from "./components/ChatView";
import PdfView from "./components/PdfView";

type Tab = "chat" | "pdf";

export default function Home() {
  const [tab, setTab] = useState<Tab>("chat");

  return (
    <main className="relative flex h-[100dvh] flex-col overflow-hidden bg-[#0a0a0f] text-white">

      {/* Ambient gradient glows (Gemini-style) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute top-1/4 right-1/4 h-[28rem] w-[28rem] translate-x-1/2 rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-pink-600/10 blur-[140px]" />
      </div>

      {/* Header + Tab switcher */}
      <header className="relative z-10 shrink-0 px-4 pt-6 pb-4">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4">
          <h1 className="text-lg font-semibold tracking-tight text-white/90">
            AI Assistant
          </h1>

          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setTab("chat")}
              className={`cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-all ${
                tab === "chat"
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-purple-500/25"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Chat
            </button>
            <button
              type="button"
              onClick={() => setTab("pdf")}
              className={`cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-all ${
                tab === "pdf"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-pink-500/25"
                  : "text-white/60 hover:text-white"
              }`}
            >
              PDF Chat
            </button>
          </div>
        </div>
      </header>

      {/* Active view */}
      <div className="relative z-10 min-h-0 flex-1">
        {tab === "chat" ? <ChatView /> : <PdfView />}
      </div>

    </main>
  );
}
