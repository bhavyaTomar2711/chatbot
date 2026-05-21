import { readFile } from "fs/promises";
import { PDFParse } from "pdf-parse";

export async function extractTextFromPDF(filePath: string) {

  try {

    const buffer = await readFile(filePath);
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    await parser.destroy();

    return result.text;

  } catch (error) {

    console.error("PDF PARSE ERROR:", error);

    throw new Error("Failed to parse PDF");
  }
}