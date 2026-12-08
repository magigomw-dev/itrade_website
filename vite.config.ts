// The Lovable helper supplies the TanStack, React, Tailwind, and path plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: false,
  vite: {
    environments: {
      client: {
        build: { outDir: "dist" },
      },
      ssr: {
        build: { outDir: ".tanstack/server-build" },
      },
    },
  },
  tanstackStart: {
    pages: [
      { path: "/" },
      { path: "/about" },
      { path: "/products" },
      { path: "/compliance" },
      { path: "/contact" },
    ],
    prerender: { enabled: true },
    server: { entry: "server" },
  },
});
