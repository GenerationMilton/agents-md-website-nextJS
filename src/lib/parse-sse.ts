function* parseSseLine(trimmed: string): Generator<string, void, unknown> {
  if (trimmed.startsWith(":")) return;
  if (!trimmed.startsWith("data:")) return;
  const data = trimmed.slice(5).trim();
  if (data === "[DONE]") return;
  try {
    const json = JSON.parse(data) as {
      choices?: Array<{ delta?: { content?: string | null } }>;
    };
    const content = json.choices?.[0]?.delta?.content;
    if (typeof content === "string" && content.length > 0) yield content;
  } catch {
    // ignore malformed chunks
  }
}

/** Parse OpenAI-compatible SSE stream from OpenRouter; yields text deltas. */
export async function* parseOpenAIStream(
  body: ReadableStream<Uint8Array> | null,
): AsyncGenerator<string, void, unknown> {
  if (!body) return;
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        for (const chunk of parseSseLine(trimmed)) {
          yield chunk;
        }
      }
    }
    if (buffer.trim()) {
      for (const line of buffer.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        for (const chunk of parseSseLine(trimmed)) {
          yield chunk;
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
