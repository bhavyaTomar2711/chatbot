import { HfInference } from "@huggingface/inference";

const hf = new HfInference(
  process.env.HUGGINGFACE_API_KEY
);

export async function createEmbedding(text: string) {

  try {

    const response = await hf.featureExtraction({

      model: "BAAI/bge-small-en-v1.5",

      inputs: text,
    });

    return response;

  } catch (error) {

    console.error("EMBEDDING ERROR:", error);

    throw new Error("Failed to create embedding");
  }
}