import path from "node:path"
import react from "@vitejs/plugin-react"
import { nitroV2Plugin as nitroV2 } from "@tanstack/nitro-v2-vite-plugin"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import { defineConfig } from "vite"

const SRC_DIR = path.resolve(process.cwd(), "src")

export default defineConfig({
  resolve: {
    alias: {
      "~": SRC_DIR,
    },
  },
  plugins: [
    tanstackStart({
      srcDirectory: path.join("src", "app"),
      start: { entry: path.join("start.ts") },
      client: { entry: path.join("client.tsx") },
      server: { entry: path.join("server.ts") },
      router: {
        entry: path.join("router.tsx"),
        routesDirectory: path.join("routes"),
        generatedRouteTree: path.join("route-tree.gen.ts"),
        tmpDir: path.join("src", "app", ".tanstack", ".tmp"),
      },
    }),
    nitroV2({ preset: "node-server", compatibilityDate: "2025-11-27" }),
    react(),
  ],
})
