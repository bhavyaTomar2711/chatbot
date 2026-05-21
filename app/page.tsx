"use client";

import RagChat from "./components/RagChat";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import UploadBox from "./components/uploadbox";

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;

    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
      }),
    });

    const data = await res.json();

    setReply(data.reply);
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-xl p-6 space-y-4">
        <h1 className="text-4xl font-bold">
          GenAI Chatbot 🤖
        </h1>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
        />

        <button
          onClick={sendMessage}
          className="bg-white text-black px-6 py-2 rounded"
        >
          Send
        </button>

        {loading && <p>Thinking...</p>}

        {reply && (
  <div className="p-4 bg-zinc-900 rounded prose prose-invert max-w-none">
    <ReactMarkdown>
      {reply}
    </ReactMarkdown>
  </div>
)}
      </div>
      <UploadBox />
      <RagChat />
    </main>
  );
}