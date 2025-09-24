import path from "path" // 1. Add this import
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  resolve: { // 2. Add this resolve object
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})