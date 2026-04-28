import { generatePreset, type GenerateInput } from "@/lib/generate-preset";
import { industryKeys } from "@/lib/presets";

export const runtime = "nodejs";

function isValidInput(body: unknown): body is GenerateInput {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.shopName === "string" &&
    b.shopName.trim().length > 0 &&
    typeof b.industry === "string" &&
    industryKeys.includes(b.industry as never) &&
    typeof b.description === "string" &&
    b.description.trim().length > 0 &&
    typeof b.phone === "string" &&
    typeof b.address === "string" &&
    typeof b.hours === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid JSON body" }, { status: 400 });
  }

  if (!isValidInput(body)) {
    return Response.json(
      {
        error:
          "missing required fields: shopName, industry(restaurant/beauty/repair/school), description, phone, address, hours",
      },
      { status: 400 }
    );
  }

  try {
    const preset = await generatePreset(body);
    return Response.json({ preset });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[generate] failed:", msg);
    return Response.json({ error: msg }, { status: 500 });
  }
}
