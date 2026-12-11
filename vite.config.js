import { defineConfig } from "vite";

// base './' para que el build funcione en local, GitHub Pages o cualquier hosting estático.
export default defineConfig({
  base: "./",
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
});
