// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://mi-sitio-oficial.pages.dev",
  vite: {
    plugins: [tailwindcss()],
  },
});
