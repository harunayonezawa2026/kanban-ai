import { presets, type IndustryKey } from "@/lib/presets";
import type { Preset } from "@/lib/presets/types";
import { callGeminiWithFallback } from "@/lib/gemini";

export type GenerateInput = {
  shopName: string;
  industry: IndustryKey;
  description: string;
  reviews?: string;
  phone: string;
  address: string;
  hours: string;
};

const SYSTEM_INSTRUCTION = `あなたは中小事業者向けのランディングページ制作の専門家です。
渡された店舗情報をもとに、温かく信頼感のある日本語コピーを作成します。

ルール：
- 誇大広告・誤認表現を避ける
- 業界用語より誰にでも伝わる言葉を選ぶ
- 業種の世界観に合った言葉づかい（飲食=情緒的、修理=堅実、美容=やさしい、教室=励まし）
- 「No.1」「最高」「絶対」などの最上級表現は控える
- 必ず指定されたJSONスキーマで出力する`;

const SCHEMA_GUIDE = `次のJSON形式で**必ず**出力してください（説明文・前置き・コードブロック装飾は不要）：
{
  "hero": {
    "title": "(店舗の魅力が伝わるキャッチコピー、20〜30文字)",
    "subtitle": "(補足の一文、30〜50文字)",
    "ctaLabel": "(行動喚起ボタンのラベル、6〜12文字)"
  },
  "about": {
    "heading": "(セクション見出し、例: お店について)",
    "body": "(店舗の特徴を伝える本文、80〜150文字)"
  },
  "services": {
    "heading": "(セクション見出し、例: メニュー / サービス / 対応工事)",
    "items": [
      { "name": "(項目名)", "description": "(20〜40文字の説明)", "price": "(任意の価格表記)" },
      { "name": "...", "description": "...", "price": "..." },
      { "name": "...", "description": "...", "price": "..." }
    ]
  },
  "reviews": {
    "heading": "(例: お客さまの声)",
    "items": [
      { "stars": 5, "text": "(口コミ風の自然な文、20〜50文字)", "author": "(イニシャル様)" },
      { "stars": 5, "text": "...", "author": "..." },
      { "stars": 4, "text": "...", "author": "..." }
    ]
  }
}`;

type GeneratedContent = Pick<Preset, "hero" | "about" | "services" | "reviews">;

function buildPrompt(input: GenerateInput): string {
  const { shopName, industry, description, reviews } = input;
  const industryLabel = presets[industry].industryLabel;
  return `店舗情報:
- 店名: ${shopName}
- 業種: ${industryLabel}
- 営業内容・特徴: ${description}
${reviews ? `- 既存の口コミ抜粋: ${reviews}` : "- 既存の口コミ: 未提供（業種に合った自然な口コミを創作）"}

${SCHEMA_GUIDE}`;
}

function tryParseJSON(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("Gemini response is not valid JSON: " + trimmed.slice(0, 200));
  }
}

function validateGenerated(obj: unknown): GeneratedContent {
  if (!obj || typeof obj !== "object") throw new Error("not an object");
  const o = obj as Record<string, unknown>;
  for (const k of ["hero", "about", "services", "reviews"]) {
    if (!o[k] || typeof o[k] !== "object") {
      throw new Error(`missing field: ${k}`);
    }
  }
  return obj as GeneratedContent;
}

export async function generatePreset(input: GenerateInput): Promise<Preset> {
  const basePreset = presets[input.industry];
  const prompt = buildPrompt(input);
  const raw = await callGeminiWithFallback({
    prompt,
    systemInstruction: SYSTEM_INSTRUCTION,
    responseMimeType: "application/json",
    maxOutputTokens: 2048,
    temperature: 0.8,
  });
  const parsed = tryParseJSON(raw);
  const generated = validateGenerated(parsed);

  return {
    industry: input.industry,
    industryLabel: basePreset.industryLabel,
    theme: basePreset.theme,
    hero: generated.hero,
    about: generated.about,
    services: generated.services,
    reviews: generated.reviews,
    contact: {
      heading: basePreset.contact.heading,
      phone: input.phone,
      address: input.address,
      hours: input.hours,
    },
    footer: {
      copy: `© 2026 ${input.shopName}`,
    },
  };
}
