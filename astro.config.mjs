// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  integrations: [
    tailwind(),
    react(),
  ],
  devToolbar: {
    enabled: false,
  },
  server: {
    host: true,
  },
});
