import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "@/lib/prompts";

// Runs on the server only — the API key never reaches the browser.
export const runtime = "nodejs";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";

export async function POST(req) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "Missing ANTHROPIC_API_KEY. Add it to .env.local." },
      { status: 500 }
    );
  }

  let history;
  try {
    ({ history } = await req.json());
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // `history` is an array of { role: "user" | "assistant", content: string }.
  // For assistant turns we only feed back the in-character reply.
  const messages = (history || []).map((m) => ({
    role: m.role,
    content: m.content,
  }));

  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 600,
      system: SYSTEM_PROMPT,
      messages,
    });

    const text = res.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    const parsed = safeParse(text);
    if (!parsed) {
      return Response.json(
        { error: "Model returned malformed output.", raw: text },
        { status: 502 }
      );
    }

    return Response.json(parsed);
  } catch (err) {
    return Response.json(
      { error: err?.message || "Upstream error." },
      { status: 502 }
    );
  }
}

// Tolerate stray markdown fences or text around the JSON.
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {}
  const match = text.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      return JSON.parse(match[0]);
    } catch {}
  }
  return null;
}
