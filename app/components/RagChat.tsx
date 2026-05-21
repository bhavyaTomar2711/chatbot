"use client";

import { useState } from "react";

export default function RagChat() {

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {

    if (!question) return;

    try {

      setLoading(true);

      const res = await fetch("/api/rag", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          question,
        }),
      });

      const data = await res.json();

      setAnswer(data.answer);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="p-6 bg-zinc-900 rounded-xl space-y-4">

      <h2 className="text-2xl font-bold">
        Ask Your PDF 🤖
      </h2>

      <textarea
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        placeholder="Ask something about the PDF..."
        className="w-full p-4 rounded bg-black border border-zinc-700"
      />

      <button
        onClick={askQuestion}
        disabled={loading}
        className="bg-white text-black px-4 py-2 rounded"
      >
        {loading ? "Thinking..." : "Ask"}
      </button>

      {answer && (
        <div className="p-4 bg-black rounded">
          <p>{answer}</p>
        </div>
      )}

    </div>
  );
}