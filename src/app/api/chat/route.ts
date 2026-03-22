import { getTwinSystemPrompt } from "@/lib/twin-context";

const MODEL = "openai/gpt-oss-120b:free";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

export const maxDuration = 60;

function getApiKey(): string | undefined {
  return process.env.OPENROUTER_API_KEY ?? process.env.OPENROUTER_APY_KEY;
}

export async function POST(request: Request) {
  const apiKey = getApiKey();
  if (!apiKey) {
    return Response.json(
      { error: "Missing OPENROUTER_API_KEY (or OPENROUTER_APY_KEY) in environment." },
      { status: 500 },
    );
  }

  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const incoming = body.messages;
  if (!Array.isArray(incoming) || incoming.length === 0) {
    return Response.json({ error: "messages array required" }, { status: 400 });
  }

  const sanitized: ChatMessage[] = incoming
    .filter(
      (m): m is ChatMessage =>
        m != null &&
        typeof m === "object" &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length > 0 &&
        m.content.length < 12000,
    )
    .slice(-24);

  if (sanitized.length === 0) {
    return Response.json({ error: "No valid messages" }, { status: 400 });
  }

  const systemPrompt = getTwinSystemPrompt();

  const upstream = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      "X-Title": "Digital Twin - Portfolio",
    },
    body: JSON.stringify({
      model: MODEL,
      stream: true,
      messages: [{ role: "system", content: systemPrompt }, ...sanitized],
    }),
  });

  if (!upstream.ok) {
    const errText = await upstream.text();
    return Response.json(
      { error: errText || `OpenRouter error (${upstream.status})` },
      { status: upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502 },
    );
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
