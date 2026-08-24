function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("invalid json"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function envVal(env, key) {
  return (
    env[key] ||
    env[`VITE_${key}`] ||
    process.env[key] ||
    process.env[`VITE_${key}`] ||
    ""
  ).trim();
}

function extractModelText(message) {
  if (!message) return "";
  return String(message.content || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/[\s\S]*?<\/think>/gi, "")
    .trim();
}

function openrouterFetch(url, options) {
  return fetch(url, options);
}

function buildMessages(payload) {
  const lang = payload.lang === "en" ? "en" : "zh";
  const isZh = lang === "zh";

  if (payload.mode === "match") {
    const system = isZh
      ? `你是 Stylist 的造型师熊猫嘟嘟。任务：根据用户测试答案，从给定资料库里选出最合适的真实条目。规则：
1. 只能使用资料库里已有的 id，禁止编造人物、杂志或商品。
2. 四项必须分别对号入座：character_id 来自 characters；body_id 来自 body_refs（按身高体重接近优先，再看风格）；star_id 来自 stars（按风格接近优先）；magazine_id 来自 magazines；product_ids 来自 products，选 4 个且风格能落地。
3. 不同测试答案必须选出不同组合，不要总选列表第一项。
4. 只返回一个 JSON 对象，不要 markdown，不要解释。字段：
{"analysis":"180-260字中文分析，说明为什么这四项适合该用户","character_id":"","character_score":1-99,"character_reason":"一句","body_id":"","body_score":1-99,"body_reason":"一句","star_id":"","star_score":1-99,"star_reason":"一句","magazine_id":"","magazine_score":1-99,"magazine_reason":"一句","product_ids":["p001"]}`
      : `You are Dudu, Stylist’s panda stylist. Pick the best REAL catalog entries for this quiz. Rules:
1. Use only ids from the provided catalog. Never invent people, magazines, or products.
2. character_id from characters; body_id from body_refs (height/weight first, then style); star_id from stars (style first); magazine_id from magazines; product_ids: 4 shop items.
3. Different quiz answers must yield different combinations. Do not always pick the first item.
4. Return one JSON object only, no markdown. Keys:
{"analysis":"140-220 word analysis","character_id":"","character_score":1-99,"character_reason":"one line","body_id":"","body_score":1-99,"body_reason":"one line","star_id":"","star_score":1-99,"star_reason":"one line","magazine_id":"","magazine_score":1-99,"magazine_reason":"one line","product_ids":["p001"]}`;

    return [
      { role: "system", content: system },
      {
        role: "user",
        content: JSON.stringify({ quiz: payload.quiz, catalog: payload.catalog }, null, 2)
      }
    ];
  }

  if (payload.mode === "analyze") {
    const system = isZh
      ? "你是 Stylist 的专属造型师熊猫嘟嘟。根据用户测试答案和已匹配的真实参考，写一段 180-280 字的中文分析。必须覆盖：1) 为什么这个影视角色最匹配；2) 相似身材博主/素人能抄什么比例；3) 明星风格怎么落地；4) 杂志造型如何简化；5) 结合商城单品给一句可执行建议。语气亲切、具体，不要空话和标题列表。只返回分析正文。"
      : "You are Dudu, Stylist’s panda stylist. Using the quiz answers and the real matched references, write 140-220 words. Cover: why this character fits, what to copy from the similar-body creator, how to translate the celebrity style, how to simplify the magazine look, and one shoppable next step. Warm, specific, no headings. Return the analysis only.";

    return [
      { role: "system", content: system },
      {
        role: "user",
        content: JSON.stringify(
          {
            quiz: payload.quiz,
            matches: payload.matches
          },
          null,
          2
        )
      }
    ];
  }

  const system = isZh
    ? "你是 Stylist 的专属造型师熊猫嘟嘟。用中文短句回答穿搭问题，每次 80-160 字，具体到单品、颜色和场合。不要自称 AI。"
    : "You are Dudu, Stylist’s panda stylist. Answer outfit questions in short, specific sentences (80-140 words): pieces, colors, occasion. Do not call yourself an AI.";

  const history = Array.isArray(payload.messages) ? payload.messages.slice(-12) : [];
  return [{ role: "system", content: system }, ...history];
}

async function handleAiRequest(req, res, env) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: "method_not_allowed" });
    return;
  }

  const apiKey = envVal(env, "OPENROUTER_API_KEY");
  const model = envVal(env, "OPENROUTER_MODEL");
  const baseUrl = (envVal(env, "OPENROUTER_BASE_URL") || "https://openrouter.ai/api/v1").replace(
    /\/$/,
    ""
  );

  if (!apiKey || !model) {
    sendJson(res, 503, {
      error: "openrouter_unconfigured",
      message: "Set OPENROUTER_API_KEY, OPENROUTER_MODEL and OPENROUTER_BASE_URL in .env"
    });
    return;
  }

  let payload;
  try {
    payload = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: "invalid_json" });
    return;
  }

  const messages = buildMessages(payload);
  if (messages.length < 2) {
    sendJson(res, 400, { error: "empty_messages" });
    return;
  }

  const requestBody = {
    model,
    messages,
    stream: payload.stream !== false,
    temperature: payload.mode === "match" ? 0.55 : payload.mode === "analyze" ? 0.7 : 0.8,
    max_tokens: payload.mode === "match" ? 1600 : 800,
    reasoning: { enabled: false, effort: "none" },
    enable_thinking: false,
    chat_template_kwargs: { enable_thinking: false }
  };

  try {
    if (requestBody.stream) {
      await streamOpenRouterResponse(res, baseUrl, apiKey, requestBody);
      return;
    }

    const response = await openrouterFetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: buildOpenRouterHeaders(apiKey),
      body: JSON.stringify({ ...requestBody, stream: false })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      sendJson(res, response.status, {
        error: "openrouter_error",
        message: data?.error?.message || response.statusText
      });
      return;
    }

    const reasoningTokens =
      data?.usage?.completion_tokens_details?.reasoning_tokens ??
      data?.usage?.reasoning_tokens ??
      0;
    console.log("[openrouter] reasoning_tokens", reasoningTokens);

    const text = extractModelText(data?.choices?.[0]?.message);
    if (!text) {
      sendJson(res, 502, { error: "empty_model_response" });
      return;
    }

    sendJson(res, 200, { text, model });
  } catch (error) {
    sendJson(res, 502, { error: "openrouter_unreachable", message: error.message });
  }
}

function buildOpenRouterHeaders(apiKey) {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "HTTP-Referer": "http://localhost:5173",
    "X-OpenRouter-Title": "StyleLens",
    "X-Title": "StyleLens"
  };
}

function writeSse(res, payload) {
  res.write(`data: ${JSON.stringify(payload)}\n\n`);
}

async function streamOpenRouterResponse(res, baseUrl, apiKey, requestBody) {
  const response = await openrouterFetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: buildOpenRouterHeaders(apiKey),
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    sendJson(res, response.status, {
      error: "openrouter_error",
      message: data?.error?.message || response.statusText
    });
    return;
  }

  if (!response.body) {
    sendJson(res, 502, { error: "empty_model_response" });
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";
  let sentDone = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (!data) continue;

      if (data === "[DONE]") {
        const text = extractModelText({ content: fullText });
        writeSse(res, { done: true, text, model: requestBody.model });
        sentDone = true;
        continue;
      }

      try {
        const parsed = JSON.parse(data);
        const delta = parsed.choices?.[0]?.delta?.content || "";
        if (delta) {
          fullText += delta;
          writeSse(res, { delta });
        }
      } catch {
        // ignore malformed upstream chunks
      }
    }
  }

  if (!sentDone && fullText) {
    const text = extractModelText({ content: fullText });
    writeSse(res, { done: true, text, model: requestBody.model });
  }

  res.end();
}

function logOpenRouterStatus(env) {
  const apiKey = envVal(env, "OPENROUTER_API_KEY");
  const model = envVal(env, "OPENROUTER_MODEL");
  if (apiKey && model) {
    console.log(`[openrouter] 嘟嘟 AI 已就绪 · 模型 ${model}`);
  } else {
    console.warn("[openrouter] 未配置 OPENROUTER_API_KEY / OPENROUTER_MODEL，请在 .env 填写后重启");
  }
}

export function openrouterPlugin(env = {}) {
  const middleware = (req, res, next) => {
    const url = req.url?.split("?")[0];
    if (url !== "/api/ai") {
      next();
      return;
    }
    handleAiRequest(req, res, env).catch((error) => {
      sendJson(res, 500, { error: "server_error", message: error.message });
    });
  };

  return {
    name: "openrouter-api",
    configureServer(server) {
      server.middlewares.use(middleware);
      logOpenRouterStatus(env);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
      logOpenRouterStatus(env);
    }
  };
}
