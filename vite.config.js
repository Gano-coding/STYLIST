import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { openrouterPlugin } from "./server/openrouterPlugin.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), openrouterPlugin(env)]
  };
});
