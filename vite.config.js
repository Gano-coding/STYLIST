import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // 部署到 GitHub Pages 项目站点：https://gano-coding.github.io/STYLIST/
  base: '/STYLIST/',
  plugins: [react()],
})
