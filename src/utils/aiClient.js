export function stripThinkTags(text) {
  return String(text || "")
    .replace(/[\s\S]*?<\/think>\s*/gi, "")
    .replace(/<think>[\s\S]*/gi, "")
    .trim();
}

export function extractPartialAnalysis(raw) {
  const cleaned = stripThinkTags(raw);
  const match = cleaned.match(/"analysis"\s*:\s*"((?:[^"\\]|\\.)*)/);
  if (!match) return "";
  return match[1]
    .replace(/\\n/g, "\n")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");
}

function throwAiError(data, status) {
  const error = new Error(data.message || data.error || "ai_failed");
  error.code = data.error || "ai_failed";
  error.status = status;
  throw error;
}

function parseSseChunk(buffer) {
  const events = [];
  const parts = buffer.split("\n\n");
  const rest = parts.pop() || "";

  for (const part of parts) {
    const line = part.split("\n").find((row) => row.startsWith("data: "));
    if (!line) continue;
    const raw = line.slice(6).trim();
    if (!raw) continue;
    try {
      events.push(JSON.parse(raw));
    } catch {
      // ignore malformed chunks
    }
  }

  return { events, rest };
}

export async function callAiStream(payload, { onDelta, signal } = {}) {
  const response = await fetch("/api/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/event-stream"
    },
    body: JSON.stringify({ ...payload, stream: true }),
    signal
  });

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("text/event-stream")) {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throwAiError(data, response.status);
    onDelta?.(data.text || "");
    return { text: data.text || "", model: data.model || "" };
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";
  let model = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const { events, rest } = parseSseChunk(buffer);
    buffer = rest;

    for (const event of events) {
      if (event.error) throwAiError(event, response.status);

      if (event.delta) {
        fullText += event.delta;
        onDelta?.(fullText, event.delta);
      }

      if (event.done) {
        fullText = event.text ?? fullText;
        model = event.model || model;
        onDelta?.(fullText, "");
      }
    }
  }

  return { text: fullText, model };
}

export async function callAi(payload) {
  let text = "";
  const result = await callAiStream(payload, {
    onDelta: (accumulated) => {
      text = accumulated;
    }
  });
  return result.text || text;
}
