import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { synthesizeEdgeSpeech } from './server/edgeTts.mjs'
import { chatWithDeepSeek } from './server/deepseekChat.mjs'
import { handleXhsRequest } from './server/xhsDev.mjs'

/**
 * 仅本地开发用：把 /api/tts 转发给 Edge 在线神经网络语音。
 * 生产环境是纯静态站点（GitHub Pages），没有这层转发，前端会通过
 * import.meta.env.VITE_TTS_PROXY_URL 指定公网可达的同构代理地址。
 */
function edgeTtsDevPlugin() {
  return {
    name: 'edge-tts-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        // 跨域支持：允许 GitHub Pages 生产站点、Cloudflare 隧道、以及本地 dev server
        // 的 Origin 直接调用这个中间件，不必再额外部署代理层。
        const origin = req.headers.origin || ''
        const allowed =
          origin === '' ||
          origin.endsWith('://gano-coding.github.io') ||
          origin.endsWith('.trycloudflare.com') ||
          /^https?:\/\/localhost(:\d+)?$/.test(origin) ||
          /^https?:\/\/127\.0\.0\.1(:\d+)?$/.test(origin)
        if (allowed && origin) {
          res.setHeader('Access-Control-Allow-Origin', origin)
          res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
          res.setHeader('Vary', 'Origin')
        }
        if (req.method === 'OPTIONS') {
          res.statusCode = 204
          res.end()
          return
        }
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        try {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const { text, voice, lang, pitch, rate, volume, role, style } = JSON.parse(Buffer.concat(chunks).toString('utf-8'))
          if (!text || !voice || !lang) {
            res.statusCode = 400
            res.end('Bad Request')
            return
          }
          const audio = await synthesizeEdgeSpeech({ text, voice, lang, pitch, rate, volume, role, style })
          res.setHeader('Content-Type', 'audio/mpeg')
          res.end(audio)
        } catch (err) {
          res.statusCode = 502
          res.end(String(err?.message || err))
        }
      })
    }
  }
}

/**
 * 仅本地开发用：把 /api/chat 转发给 DeepSeek。密钥来自 .env.local 的
 * DEEPSEEK_API_KEY（不会进仓库）。未配置密钥时返回 503，前端会自动降级为
 * 本地关键词话术，不影响开发。
 */
function deepseekDevPlugin(apiKey) {
  return {
    name: 'deepseek-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        if (!apiKey) {
          res.statusCode = 503
          res.end('DEEPSEEK_API_KEY 未配置：在 .env.local 写入 DEEPSEEK_API_KEY=sk-xxx 后重启 dev')
          return
        }
        try {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const { messages } = JSON.parse(Buffer.concat(chunks).toString('utf-8'))
          if (!Array.isArray(messages) || messages.length === 0) {
            res.statusCode = 400
            res.end('Bad Request')
            return
          }
          const reply = await chatWithDeepSeek({ messages, apiKey })
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ reply }))
        } catch (err) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: String(err?.message || err) }))
        }
      })
    }
  }
}

/**
 * 仅本地开发用：把 /api/xhs 转发给「小红书笔记抓取 + DeepSeek 拆解」逻辑。
 * 生产环境（GitHub Pages 纯静态）改用 Cloudflare Worker（见 server/xhs-worker.js），
 * 前端用 VITE_XHS_PROXY_URL 指定其地址。
 */
function xhsDevPlugin(apiKey) {
  return {
    name: 'xhs-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/xhs', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        try {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const body = JSON.parse(Buffer.concat(chunks).toString('utf-8'))
          const { status, body: payload } = await handleXhsRequest(req.url, body, apiKey)
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(payload))
        } catch (err) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: String(err?.message || err) }))
        }
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const deepseekApiKey = env.DEEPSEEK_API_KEY || process.env.DEEPSEEK_API_KEY || ''

  return {
    // 部署到 GitHub Pages 项目站点：https://gano-coding.github.io/STYLIST/
    base: '/STYLIST/',
    plugins: [react(), edgeTtsDevPlugin(), deepseekDevPlugin(deepseekApiKey), xhsDevPlugin(deepseekApiKey)],
    server: {
      port: 5173,
      strictPort: true,
      allowedHosts: true,
      watch: {
        ignored: [
          '**/assets-src/**',
          '**/node_modules/**',
          '**/.git/**',
          '**/dist/**',
          '**/pitch/**',
          '**/*.log'
        ]
      }
    }
  }
})