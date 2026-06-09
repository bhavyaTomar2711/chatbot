"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  loading?: boolean;
  disabled?: boolean;
  placeholder?: string;
  hint?: string;
};

export default function ChatInput({
  value,
  onChange,
  onSend,
  loading = false,
  disabled = false,
  placeholder = "Message AI Assistant…",
  hint = "AI can make mistakes. Press Enter to send · Shift+Enter for a new line.",
}: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // Auto-grow the textarea up to a max height
  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = `${Math.min(t.scrollHeight, 200)}px`;
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const blocked = disabled || loading || !value.trim();

  return (
    <div className="shrink-0 px-4 pb-6 pt-2">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-end gap-2 rounded-[28px] border border-white/10 bg-white/[0.06] px-3 py-2 shadow-2xl shadow-black/40 backdrop-blur-xl transition-colors focus-within:border-white/20">
          <textarea
            ref={ref}
            rows={1}
            value={value}
            disabled={disabled || loading}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="max-h-[200px] flex-1 resize-none bg-transparent px-3 py-2.5 text-[15px] leading-relaxed text-white placeholder-white/40 outline-none disabled:cursor-not-allowed disabled:opacity-50"
          />
          <button
            type="button"
            onClick={onSend}
            disabled={blocked}
            aria-label="Send"
            className="mb-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
          >
            {loading ? (
              <span className="block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            )}
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-white/30">{hint}</p>
      </div>
    </div>
  );
}
