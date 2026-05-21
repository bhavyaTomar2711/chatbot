import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { chunkText } from "@/app/lib/chunk";
import { createEmbedding } from "@/app/lib/embeddings";
import { vectorStore } from "@/app/lib/vectorstore";
import { extractTextFromPDF } from "@/app/lib/pdf";

export async function POST(req: Request) {

  try {

    // Read form data
    const data = await req.formData();

    // Get uploaded file
    const file: File | null = data.get("file") as unknown as File;

    if (!file) {

      return Response.json(
        {
          error: "No file uploaded",
        },
        {
          status: 400,
        }
      );
    }

    // Convert file into buffer
    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    // Create upload path
    const uploadsDir = path.join(process.cwd(), "uploads");
    await mkdir(uploadsDir, { recursive: true });
    const uploadPath = path.join(uploadsDir, file.name);

    // Save PDF
    await writeFile(uploadPath, buffer);

    // Extract text from PDF
    const extractedText = await extractTextFromPDF(uploadPath);

    console.log("EXTRACTED PDF TEXT:");
    console.log(extractedText);

    const chunks = chunkText(extractedText);

    console.log("TEXT CHUNKS:");
    console.log(chunks);

    // Generate embeddings for each chunk and store in vector store
    const embeddings = await Promise.all(
      chunks.map((chunk) => createEmbedding(chunk))
    );

    chunks.forEach((chunk, index) => {
      vectorStore.push({
        text: chunk,
        embedding: embeddings[index] as number[],
      });
    });

    console.log(`Stored ${vectorStore.length} vectors`);

    return Response.json({
      success: true,
      message: "PDF uploaded and processed successfully",
      totalChunks: chunks.length,
      storedVectors: vectorStore.length,
    });

  } catch (error) {

    console.error(error);

    return Response.json(
      {
        error: "Upload failed",
      },
      {
        status: 500,
      }
    );
  }
}