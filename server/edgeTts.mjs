/**
 * 开发环境专用：把 /api/tts 请求转发给 Edge 在线神经网络语音（Bing 的
 * “朗读”消费者接口）。之所以要一层转发，是因为该接口的 wss 握手要求
 * Origin 是固定的浏览器插件 Origin，浏览器脚本没法直接伪造这个请求头，
 * 但 Node 的 WebSocket 客户端可以，所以放在这层小转发里做。
 *
 * 仅用于本地 `npm run dev`。生产环境（GitHub Pages 纯静态）没有这个转发，
 * 前端会自动降级为浏览器系统语音（见 src/utils/voice.js）。
 */
import crypto from "node:crypto";
import WebSocket from "ws";

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const WIN_EPOCH = 11644473600n; // 1601-01-01 到 1970-01-01 的秒数
const CHROMIUM_VERSION = "143.0.3650.75";
const CHROME_UA =
  `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_VERSION} Safari/537.36 Edg/${CHROMIUM_VERSION}`;

function uuidUpperNoDashes() {
  return crypto.randomUUID().replace(/-/g, "").toUpperCase();
}

function secMsGec() {
  let ticks = BigInt(Math.floor(Date.now() / 1000)) + WIN_EPOCH;
  ticks -= ticks % 300n; // 按 5 分钟取整
  ticks *= 10000000n; // 转成 100ns 刻度
  return crypto.createHash("sha256").update(`${ticks}${TRUSTED_CLIENT_TOKEN}`).digest("hex").toUpperCase();
}

function uuidNoDashes() {
  return crypto.randomUUID().replace(/-/g, "");
}

function escapeSsml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildConfigMessage() {
  const payload = {
    context: {
      synthesis: {
        audio: {
          metadataoptions: { sentenceBoundaryEnabled: "false", wordBoundaryEnabled: "false" },
          outputFormat: "audio-24khz-48kbitrate-mono-mp3"
        }
      }
    }
  };
  return `X-Timestamp:${new Date().toUTCString()}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n${JSON.stringify(payload)}`;
}

function buildSsmlMessage(requestId, { text, voice, lang, pitch, rate, volume, role, style }) {
  const inner = `<prosody pitch='${pitch}' rate='${rate}' volume='${volume}'>${escapeSsml(text)}</prosody>`;
  const body =
    role || style
      ? `<mstts:express-as${role ? ` role='${role}'` : ""}${style ? ` style='${style}'` : ""}>${inner}</mstts:express-as>`
      : inner;
  const ssml =
    `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xmlns:mstts='http://www.w3.org/2001/mstts' xml:lang='${lang}'>` +
    `<voice name='${voice}'>${body}</voice></speak>`;
  return `X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${new Date().toUTCString()}\r\nPath:ssml\r\n\r\n${ssml}`;
}

/**
 * 合成一段文本，返回 mp3 音频的 Buffer。
 * @param {{text:string, voice:string, lang:string, pitch?:string, rate?:string, volume?:string}} params
 */
export function synthesizeEdgeSpeech(params, timeoutMs = 15000) {
  const { pitch = "+0Hz", rate = "+0%", volume = "+0%" } = params;
  return new Promise((resolve, reject) => {
    const url =
      "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1" +
      `?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${secMsGec()}` +
      `&Sec-MS-GEC-Version=1-${CHROMIUM_VERSION}&ConnectionId=${uuidNoDashes()}`;

    const ws = new WebSocket(url, {
      headers: {
        Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
        "User-Agent": CHROME_UA,
        Cookie: `muid=${uuidUpperNoDashes()}`,
        Pragma: "no-cache",
        "Cache-Control": "no-cache"
      }
    });

    const chunks = [];
    let settled = false;

    const timer = setTimeout(() => finish(new Error("edge-tts timeout")), timeoutMs);

    function finish(err, buf) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { ws.terminate(); } catch { /* 忽略 */ }
      if (err) reject(err); else resolve(buf);
    }

    ws.on("open", () => {
      const requestId = uuidNoDashes();
      ws.send(buildConfigMessage());
      ws.send(buildSsmlMessage(requestId, { ...params, pitch, rate, volume }));
    });

    ws.on("message", (data, isBinary) => {
      if (isBinary) {
        const buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
        const headerLen = buf.readUInt16BE(0);
        const audio = buf.subarray(2 + headerLen);
        if (audio.length) chunks.push(audio);
        return;
      }
      if (data.toString().includes("Path:turn.end")) finish(null, Buffer.concat(chunks));
    });

    ws.on("error", (err) => finish(err));
    ws.on("close", (code) => { if (!settled) finish(new Error(`edge-tts closed early (${code})`)); });
  });
}
