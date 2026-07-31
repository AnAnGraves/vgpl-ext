import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { defineConfig } from "vite";
import PackageJson from "./package.json" with { type: "json" };
import fs from "fs";
import path from "path";
import { resolve } from "path";

process.env.VITE_APP_VERSION = PackageJson.version;
if (process.env.NODE_ENV === "production") {
  process.env.VITE_APP_BUILD_EPOCH = new Date().getTime().toString();
}

export default defineConfig({
  base: "",
  plugins: [
    vue(),
    AutoImport({
      imports: [
        "vue",
        "vue-router",
        "pinia",
        {
          "@/store": ["useStore"],
          "@unhead/vue": ["useHead"],
        },
      ],
      dts: "auto-imports.d.ts",
      vueTemplate: true,
    }),
    Components({
      dts: "components.d.ts",
    }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    preprocessorMaxWorkers: true,
  },
  server: {
    port: 8080,
    host: true,
    allowedHosts: [".local"],
    https: {
      key: fs.readFileSync(path.resolve(__dirname, "./cert.key")),
      cert: fs.readFileSync(path.resolve(__dirname, "./cert.crt")),
    },
  },
  build: {
    sourcemap: true,
    minify: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        config: resolve(__dirname, "config.html"),
        panel: resolve(__dirname, "panel.html"),
      },
    },
  },
});
