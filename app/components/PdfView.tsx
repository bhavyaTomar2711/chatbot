"use client";

import { useEffect, useRef, useState } from "react";
import ChatMessage, { Message, TypingIndicator } from "./ChatMessage";
import ChatInput from "./ChatInput";

type Status = "idle" | "uploading" | "ready" | "error";

export default function PdfView() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [chunks, setChunks] = useState(0);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const upload = async () => {
    if (!file) return;
    setStatus("uploading");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setChunks(data.totalChunks ?? 0);
      setStatus("ready");
      setMessages([]);
    } catch {
      setStatus("error");
    }
  };

  const ask = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      setMessages([
        ...next,
        { role: "assistant", content: data.answer ?? data.error ?? "No response." },
      ]);
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        {status !== "ready" ? (
          // ---------- Upload screen ----------
          <div className="flex h-full flex-col items-center justify-center px-4">
            <div className="w-full max-w-md text-center">
              <h2 className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-semibold text-transparent">
                Chat with your PDF
              </h2>
              <p className="mt-2 text-white/50">
                Upload a document to start asking questions.
              </p>

              <label className="mt-8 flex h-40 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-white/15 bg-white/[0.04] transition-colors hover:border-purple-400/50 hover:bg-white/[0.06]">
                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setFile(f);
                      setStatus("idle");
                    }
                  }}
                />
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/40">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0L8 8m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
                {file ? (
                  <p className="mt-3 max-w-xs truncate px-4 text-sm font-medium text-white">
                    {file.name}
                  </p>
                ) : (
                  <p className="mt-3 text-sm text-white/50">Click to select a PDF</p>
                )}
              </label>

              {status === "error" && (
                <p className="mt-4 text-sm text-red-400">Upload failed — please try again.</p>
              )}

              <button
                type="button"
                onClick={upload}
                disabled={!file || status === "uploading"}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
              >
                {status === "uploading" ? (
                  <>
                    <span className="block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Indexing…
                  </>
                ) : (
                  "Upload & Index"
                )}
              </button>
            </div>
          </div>
        ) : (
          // ---------- Chat over PDF ----------
          <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-8">
            <div className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/50">
              <span className="text-green-400">●</span>
              <span className="max-w-[200px] truncate font-medium text-white/70">{file?.name}</span>
              <span>· {chunks} chunks indexed</span>
              <button
                type="button"
                onClick={() => { setStatus("idle"); setFile(null); setMessages([]); }}
                className="ml-2 text-purple-400 hover:text-purple-300"
              >
                Change
              </button>
            </div>

            {messages.length === 0 && !loading && (
              <p className="pt-8 text-center text-white/40">
                Ask anything about <span className="text-white/70">{file?.name}</span>
              </p>
            )}

            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} />
            ))}
            {loading && <TypingIndicator label="Searching document" />}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <ChatInput
        value={input}
        onChange={setInput}
        onSend={ask}
        loading={loading}
        disabled={status !== "ready"}
        placeholder={status === "ready" ? "Ask about your PDF…" : "Upload a PDF to start chatting"}
      />
    </div>
  );
}
