import { GoogleGenerativeAI } from "@google/generative-ai";

const MODEL_FALLBACK_CHAIN = [
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-flash-latest",
] as const;

export type GeminiCallOptions = {
  prompt: string;
  systemInstruction?: string;
  responseMimeType?: "application/json" | "text/plain";
  maxOutputTokens?: number;
  temperature?: number;
};

export async function callGeminiWithFallback({
  prompt,
  systemInstruction,
  responseMimeType = "application/json",
  maxOutputTokens = 4096,
  temperature = 0.7,
}: GeminiCallOptions): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in environment");
  }
  const genAI = new GoogleGenerativeAI(apiKey);

  const errors: string[] = [];
  for (let i = 0; i < MODEL_FALLBACK_CHAIN.length; i++) {
    const modelName = MODEL_FALLBACK_CHAIN[i];
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction,
          generationConfig: {
            responseMimeType,
            maxOutputTokens,
            temperature,
          },
        });
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        if (!text) throw new Error("Empty response");
        return text;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push(`[${modelName} attempt ${attempt + 1}] ${msg}`);
        const isRetryable =
          msg.includes("503") ||
          msg.includes("429") ||
          msg.includes("UNAVAILABLE") ||
          msg.includes("RESOURCE_EXHAUSTED");
        if (!isRetryable) break;
        const delay = 1000 * Math.pow(2, attempt);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  throw new Error(`All Gemini models failed:\n${errors.join("\n")}`);
}
