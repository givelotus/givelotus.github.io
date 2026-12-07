import { existsSync } from "node:fs";
import { resolve } from "node:path";

const localLotusUi = resolve(process.cwd(), "../lotus/web/lotus-ui");
const lotusUiLayer =
  process.env.LOTUS_UI_REMOTE !== "1" && existsSync(localLotusUi)
    ? localLotusUi
    : "github:givelotus/lotus/web/lotus-ui#5a463aa6541eba43e95e3873674d99f965fb11df";

export default defineNuxtConfig({
  extends: [lotusUiLayer],
  compatibilityDate: "2025-05-01",
  devtools: { enabled: false },
  telemetry: false,
  ssr: true,

  css: ["~/assets/papers.css"],

  nitro: {
    preset: "static",
    prerender: {
      routes: ["/"],
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
        "data-theme": "dark",
      },
      title: "Lotus Network — The Economics of Trust-Minimized Money",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Three companion papers establishing Proof-of-Work as a legible security substrate for oracle-free monetary policy and decentralized anti-spam communication.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://givelotus.github.io" },
        {
          property: "og:title",
          content: "The Economics of Trust-Minimized Money — Lotus Network Research",
        },
        {
          property: "og:description",
          content:
            "Three papers. One argument. PoW security expenditure is real, legible, and the foundation for monetary policy that requires no committees, no oracles, no trust.",
        },
        { property: "og:image", content: "https://givelotus.github.io/logo-512.png" },
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "The Economics of Trust-Minimized Money",
        },
        {
          name: "twitter:description",
          content:
            "Three papers proving PoW enables oracle-free monetary policy and decentralized anti-spam. Formally stable. No committees required.",
        },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "apple-touch-icon", href: "/logo-192.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css",
        },
      ],
      script: [
        {
          src: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js",
          defer: true,
        },
        {
          src: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js",
          defer: true,
        },
      ],
    },
  },

  typescript: {
    strict: true,
  },
});
