import { client } from "@/app/lib/openai";

import { createEmbedding } from "@/app/lib/embeddings";

import { vectorStore } from "@/app/lib/vectorstore";

import { cosineSimilarity } from "@/app/lib/similarity";

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const question = body.question;

    if (!question) {
      return Response.json(
        { error: "No question provided" },
        { status: 400 }
      );
    }

    if (vectorStore.length === 0) {
      return Response.json(
        { error: "No documents uploaded yet. Please upload a PDF first." },
        { status: 400 }
      );
    }

    // Create embedding for user question
    const questionEmbedding =
      (await createEmbedding(question)) as number[];

    // Calculate similarity scores
    const scoredChunks = vectorStore.map((item) => ({

      text: item.text,

      score: cosineSimilarity(
        questionEmbedding,
        item.embedding
      ),

    }));

    // Sort highest similarity first
    scoredChunks.sort(
      (a, b) => b.score - a.score
    );

    // Take top 3 relevant chunks
    const topChunks = scoredChunks
      .slice(0, 3)
      .map((chunk) => chunk.text);

    // Build context
    const context = topChunks.join("\n\n");

    // Ask LLM using retrieved context
    const response =
      await client.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        messages: [

          {
            role: "system",

            content: `
You are a helpful AI assistant.

Answer ONLY using the provided context.

If answer is not present in context,
say:
"I could not find this information in the document."
            `,
          },

          {
            role: "user",

            content: `
Context:
${context}

Question:
${question}
            `,
          },
        ],
      });

    return Response.json({

      success: true,

      answer:
        response.choices[0].message.content,

      context: topChunks,
    });

  } catch (error) {

    console.error("RAG ERROR:", error);

    return Response.json(
      {
        error: "RAG failed",
      },
      {
        status: 500,
      }
    );
  }
}