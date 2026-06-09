"use client";

import ReactMarkdown from "react-markdown";

export type Message = {
  role: "user" | "assistant";
  content: string;
};

function SparkleAvatar() {
  return (
    <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 shadow-lg shadow-purple-500/20">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
        <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4L12 2z" />
      </svg>
    </div>
  );
}

export default function ChatMessage({ role, content }: Message) {
  if (role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-lg border border-white/10 bg-white/10 px-5 py-3 text-[15px] leading-relaxed text-white">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4">
      <SparkleAvatar />
      <div
        className="min-w-0 flex-1 prose prose-invert prose-sm max-w-none
          prose-p:text-[15px] prose-p:leading-[1.75] prose-p:text-white/90 prose-p:my-3
          prose-headings:text-white prose-headings:font-semibold prose-headings:mt-5 prose-headings:mb-2
          prose-h1:text-xl prose-h2:text-lg prose-h3:text-base
          prose-strong:text-white prose-strong:font-semibold
          prose-em:text-white/90
          prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
          prose-code:text-[13px] prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-pink-300 prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl prose-pre:p-4 prose-pre:text-[13px]
          prose-ul:text-[15px] prose-ul:leading-[1.75] prose-ul:text-white/90 prose-ul:my-3
          prose-ol:text-[15px] prose-ol:leading-[1.75] prose-ol:text-white/90 prose-ol:my-3
          prose-li:text-white/90 prose-li:my-1
          prose-blockquote:border-l-2 prose-blockquote:border-purple-400/50 prose-blockquote:pl-4 prose-blockquote:text-white/70 prose-blockquote:not-italic
          prose-hr:border-white/10
        "
      >
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}

export function TypingIndicator({ label = "Thinking" }: { label?: string }) {
  return (
    <div className="flex gap-4">
      <SparkleAvatar />
      <div className="flex items-center gap-2 pt-2">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-gradient-to-br from-blue-400 to-purple-400 [animation-delay:0ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-gradient-to-br from-purple-400 to-pink-400 [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-gradient-to-br from-pink-400 to-blue-400 [animation-delay:300ms]" />
        </div>
        <span className="text-sm text-white/40">{label}…</span>
      </div>
    </div>
  );
}
