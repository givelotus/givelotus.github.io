<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { ALL_PDF_URLS, PAPERS } from "~/data/papers";

const hexCanvas = ref<HTMLCanvasElement | null>(null);
let rafId: number | null = null;
let resizeHandler: (() => void) | null = null;

const navGroups = [
  { label: "The Argument", href: "#argument" },
  {
    label: "Papers",
    items: [
      {
        label: "01 — Consensus & Energy",
        href: "#consensus-energy",
        description: "Security expenditure and issuance legibility in PoW",
      },
      {
        label: "02 — Adaptive Monetary Policy",
        href: "#adaptive-pow",
        description: "Oracle-free feedback controller via work-coupled emission",
      },
      {
        label: "03 — CashWeb Protocol",
        href: "#cashweb",
        description: "Federated messaging with economic anti-spam",
      },
    ],
  },
  { label: "Why Lotus", href: "#why-lotus" },
  { label: "lotus.net ↗", href: "https://lotus.net", external: true },
];

const footerColumns = [
  {
    title: "Preprints (EN)",
    links: [
      { label: "Paper 01 — Consensus & Energy", href: "/pdfs/consensus-energy-en.pdf" },
      { label: "Paper 02 — Adaptive Monetary Policy", href: "/pdfs/adaptive-pow-en.pdf" },
      { label: "Paper 03 — CashWeb Protocol", href: "/pdfs/cashweb-en.pdf" },
    ],
  },
  {
    title: "Lotus Network",
    links: [
      { label: "lotus.net", href: "https://lotus.net", external: true },
      { label: "Telegram (@TheLotusNetwork)", href: "https://t.me/TheLotusNetwork", external: true },
      { label: "Discord (Lotusia)", href: "https://discord.gg/KECbh3JEmm", external: true },
      { label: "Reddit (r/lotusproject)", href: "https://www.reddit.com/r/lotusproject/", external: true },
      { label: "GitHub", href: "https://github.com/givelotus/lotus", external: true },
      { label: "Patreon", href: "https://www.patreon.com/c/lotusnet", external: true },
    ],
  },
  {
    title: "Writing & Tools",
    links: [
      { label: "#!blag", href: "https://schancel.github.io", external: true },
      { label: "Finch", href: "https://darwin-finch.github.io", external: true },
    ],
  },
];

function downloadAllPdfs() {
  if (typeof document === "undefined") return;
  ALL_PDF_URLS.forEach((url, index) => {
    setTimeout(() => {
      const a = document.createElement("a");
      a.href = url;
      a.download = url.split("/").pop() ?? "paper.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, index * 250);
  });
}

function renderMath() {
  const win = window as unknown as {
    renderMathInElement?: (
      el: HTMLElement,
      opts: {
        delimiters: Array<{ left: string; right: string; display: boolean }>;
        throwOnError: boolean;
      },
    ) => void;
  };
  if (typeof win.renderMathInElement === "function") {
    win.renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  }
}

onMounted(() => {
  // Render KaTeX formulas once auto-render script loads
  renderMath();
  window.addEventListener("load", renderMath, { once: true });

  // Animated hex canvas background
  const canvas = hexCanvas.value;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let hexes: Array<{
    cx: number;
    cy: number;
    phase: number;
    speed: number;
    baseAlpha: number;
  }> = [];

  const HEX_SIZE = 38;
  const HEX_COLOR = "rgba(240,165,0,";

  const hexPath = (cx: number, cy: number, r: number) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 30);
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  const buildHexes = () => {
    hexes = [];
    const w = HEX_SIZE * Math.sqrt(3);
    const h = HEX_SIZE * 2;
    const cols = Math.ceil(width / w) + 2;
    const rows = Math.ceil(height / (h * 0.75)) + 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * w + (r % 2 === 0 ? 0 : w / 2) - w;
        const cy = r * (h * 0.75) - h / 2;
        hexes.push({
          cx,
          cy,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0003 + Math.random() * 0.0004,
          baseAlpha: 0.02 + Math.random() * 0.04,
        });
      }
    }
  };

  const resize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    buildHexes();
  };

  let lastTime = 0;
  const draw = (time: number) => {
    const dt = time - lastTime;
    lastTime = time;
    ctx.clearRect(0, 0, width, height);
    for (const hex of hexes) {
      hex.phase += hex.speed * dt;
      const alpha = hex.baseAlpha + Math.sin(hex.phase) * 0.015;
      ctx.strokeStyle = `${HEX_COLOR}${Math.max(0, alpha)})`;
      ctx.lineWidth = 0.75;
      hexPath(hex.cx, hex.cy, HEX_SIZE - 2);
      ctx.stroke();
    }
    rafId = requestAnimationFrame(draw);
  };

  resizeHandler = resize;
  window.addEventListener("resize", resize);
  resize();
  rafId = requestAnimationFrame(draw);
});

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId);
  if (resizeHandler) window.removeEventListener("resize", resizeHandler);
});
</script>

<template>
  <div id="top" class="papers-app">
    <LotusHeader
      brand="Lotus Network"
      brand-href="#top"
      :nav-groups="navGroups"
      nav-label="Research papers navigation"
    >
      <template #brand>
        <a href="#top" class="logo-brand">
          <img src="/logo-192.png" class="logo-img" alt="Lotus" />
          <span>Lotus Network</span>
        </a>
      </template>

      <template #actions>
        <a
          href="https://t.me/TheLotusNetwork"
          class="telegram-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Telegram
        </a>
      </template>
    </LotusHeader>

    <!-- ── HERO ── -->
    <section class="hero">
      <div class="hero-bg">
        <canvas id="hex-canvas" ref="hexCanvas" />
        <div class="hero-glow-top" />
        <div class="hero-glow-bottom" />
      </div>
      <div class="hero-inner">
        <div class="hero-eyebrow">
          <LotusBadge variant="warning" size="sm">Research Preprints · 2026</LotusBadge>
        </div>
        <h1 class="hero-title">
          The Economics of<br />
          <span class="hero-accent">Trust-Minimized Money</span>
        </h1>
        <p class="hero-sub">
          Three companion papers proving that Proof-of-Work is a measurement instrument,
          a monetary stabilizer, and a foundation for decentralized communication —
          all without committees, oracles, or institutional trust.
        </p>
        <div class="hero-actions">
          <LotusButton variant="primary" size="lg" href="#argument">
            Read the Argument
          </LotusButton>
          <LotusButton variant="secondary" size="lg" @click="downloadAllPdfs">
            Download All (15 PDFs)
          </LotusButton>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-num">3</span>
            <span class="stat-label">Papers</span>
          </div>
          <div class="stat-divider" />
          <div class="stat">
            <span class="stat-num">5</span>
            <span class="stat-label">Languages</span>
          </div>
          <div class="stat-divider" />
          <div class="stat">
            <span class="stat-num">11</span>
            <span class="stat-label">Theorems</span>
          </div>
          <div class="stat-divider" />
          <div class="stat">
            <span class="stat-num">1</span>
            <span class="stat-label">Network</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── THE ARGUMENT ── -->
    <section id="argument" class="argument">
      <div class="container">
        <div class="argument-eyebrow">The Core Argument</div>
        <h2 class="argument-title">Every monetary system in history has had a trust problem.</h2>
        <div class="argument-body">
          <p>
            Gold required trust in assayers. Paper required trust in central banks. Bitcoin solved
            the issuance problem but left monetary policy — the question of <em>how much currency
            should exist</em> — to a fixed schedule written in 2009.
          </p>
          <p>
            These three papers answer a harder question: can a cryptographic protocol manage its
            own monetary policy, responding to economic reality without trusting any committee, oracle,
            or institution?
          </p>
          <p>The answer is yes. The proof runs through three steps.</p>

          <div class="argument-steps">
            <div class="argument-step">
              <div class="step-num">01</div>
              <div class="step-body">
                <h3>PoW is a measurement instrument.</h3>
                <p>
                  When miners compete for block rewards, the difficulty they encounter is a live,
                  adversarially-revealed reading of how much the network is worth securing.
                  No comparable instrument exists in Proof-of-Stake — expenditure is displaced into
                  opaque channels the protocol cannot observe.
                </p>
              </div>
            </div>
            <div class="argument-step">
              <div class="step-num">02</div>
              <div class="step-body">
                <h3>That instrument drives a stable feedback controller.</h3>
                <p>
                  Tail emission tracks the work signal. A burn mechanism provides countervailing
                  demand. Together they form a two-loop control system that is provably Lyapunov-stable —
                  convergent by construction, oracle-free by design, manipulation-resistant by the
                  mathematics of sublinear response.
                </p>
              </div>
            </div>
            <div class="argument-step">
              <div class="step-num">03</div>
              <div class="step-body">
                <h3>The burn demand has a natural source.</h3>
                <p>
                  Burn-to-speak pricing for decentralized messaging creates exactly the endogenous
                  coin demand the monetary mechanism requires — while simultaneously solving the oldest
                  problem in distributed systems: how to prevent spam without a moderator.
                </p>
              </div>
            </div>
          </div>

          <p class="argument-close">
            The chain closes. No oracle enters. No committee votes. The argument is complete.
          </p>
        </div>
      </div>
    </section>

    <!-- ── WHY LOTUS ── -->
    <section id="why-lotus" class="lotus-story">
      <div class="container">
        <div class="lotus-inner">
          <div class="lotus-symbol" aria-hidden="true">🪷</div>
          <div class="lotus-text">
            <div class="argument-eyebrow" style="text-align: left;">Why Lotus</div>
            <h2 class="lotus-title">Hoa Sen. कमल. The Lotus.</h2>
            <p>
              The lotus is Vietnam's national flower — <em>hoa sen</em> — rising clean from muddy water,
              a symbol of purity emerging from difficult conditions. In India it is <em>kamal</em>,
              sacred to Lakshmi and Saraswati, the flower of prosperity and knowledge. In both cultures
              it represents the same idea: something beautiful and uncorrupted growing from an
              imperfect world.
            </p>
            <p>
              That is what this network is trying to be. Money that rises clean from the mess of
              institutional capture, committee governance, and oracle dependency. A protocol that works
              because the mathematics forces it to — not because anyone is trusted to maintain it.
            </p>
            <div class="lotus-langs">
              <LotusBadge variant="neutral">🇻🇳 Tiếng Việt</LotusBadge>
              <LotusBadge variant="neutral">🇮🇳 हिन्दी</LotusBadge>
              <LotusBadge variant="neutral">🇨🇳 中文</LotusBadge>
              <LotusBadge variant="neutral">🇬🇧 English</LotusBadge>
              <LotusBadge variant="neutral">🇸🇦 العربية</LotusBadge>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── TRIAD ── -->
    <section id="triad" class="triad">
      <div class="container">
        <div class="section-label">Paper Dependencies</div>
        <div class="triad-flow">
          <div class="triad-node">
            <div class="triad-num">01</div>
            <div class="triad-name">Consensus &amp; Energy</div>
            <div class="triad-claim">
              Establishes $\sigma_t := \mathcal{H}_t/\Pi_t$ as a protocol-visible security signal unique to PoW
            </div>
          </div>
          <div class="triad-connector">
            <svg viewBox="0 0 80 24" fill="none" aria-hidden="true">
              <path d="M0 12 H68 M60 5 L68 12 L60 19" stroke="#f0a500" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>enables</span>
          </div>
          <div class="triad-node">
            <div class="triad-num">02</div>
            <div class="triad-name">Adaptive Monetary Policy</div>
            <div class="triad-claim">
              Uses $\sigma_t$ to build oracle-free feedback; stable iff $\phi \in (0,\, 2+2\gamma)$
            </div>
          </div>
          <div class="triad-connector">
            <svg viewBox="0 0 80 24" fill="none" aria-hidden="true">
              <path d="M0 12 H68 M60 5 L68 12 L60 19" stroke="#f0a500" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>requires</span>
          </div>
          <div class="triad-node">
            <div class="triad-num">03</div>
            <div class="triad-name">CashWeb Protocol</div>
            <div class="triad-claim">
              Burn-to-speak demand closes the loop; optimal burn $B^* = \sqrt{D\sigma/\alpha}$
            </div>
          </div>
        </div>
        <div class="triad-feedback-bar">
          <div class="feedback-line" />
          <span>burn demand feeds back into price stability</span>
          <div class="feedback-line" />
        </div>
      </div>
    </section>

    <!-- ── PAPERS ── -->
    <main class="papers-section">
      <article
        v-for="paper in PAPERS"
        :id="paper.id"
        :key="paper.id"
        class="paper"
        :class="{ 'paper--alt': paper.alt }"
      >
        <div class="container">
          <div class="paper-header">
            <div class="paper-meta-row">
              <LotusBadge variant="warning" size="sm">{{ paper.tag }}</LotusBadge>
              <div class="paper-dl-row">
                <a
                  v-for="dl in paper.downloads"
                  :key="dl.href"
                  :href="dl.href"
                  class="dl-btn"
                  :class="dl.langClass"
                  download
                >
                  {{ dl.label }}
                </a>
              </div>
            </div>
            <h2 class="paper-title">{{ paper.title }}</h2>
            <p class="paper-author">{{ paper.author }}</p>
            <blockquote class="paper-claim">{{ paper.claim }}</blockquote>
          </div>

          <div class="results-grid">
            <LotusCard
              v-for="res in paper.results"
              :key="res.title"
              :class="{ 'result-card--highlight': res.highlight }"
            >
              <div class="result-label">{{ res.label }}</div>
              <div class="result-title">{{ res.title }}</div>
              <p class="result-body">{{ res.body }}</p>
              <div v-if="res.math" class="result-math">{{ res.math }}</div>
            </LotusCard>
          </div>

          <div class="paper-abstract-wrap">
            <LotusAccordion
              :items="[
                {
                  value: `${paper.id}-abstract`,
                  title: 'Full Abstract',
                  content: paper.abstract,
                },
              ]"
            />
          </div>

          <div class="paper-citation-wrap">
            <LotusCopyField
              label="Cite as"
              :value="paper.citation"
              copy-label="Copy citation"
              copied-label="Copied"
            />
          </div>
        </div>
      </article>
    </main>

    <!-- ── CTA ── -->
    <section class="cta">
      <div class="container">
        <div class="cta-inner">
          <div class="cta-text">
            <h2>Join the Conversation</h2>
            <p>
              These papers are the theoretical foundation for a working Proof-of-Work network.
              Discuss the research, follow development, and help build the implementation.
            </p>
          </div>
          <div class="cta-buttons">
            <a
              href="https://t.me/TheLotusNetwork"
              class="btn--telegram"
              target="_blank"
              rel="noopener noreferrer"
            >
              t.me/TheLotusNetwork
            </a>
            <a
              href="https://www.patreon.com/c/lotusnet"
              class="btn--patreon"
              target="_blank"
              rel="noopener noreferrer"
            >
              Support on Patreon
            </a>
          </div>
        </div>
      </div>
    </section>

    <LotusFooter
      brand="Lotus Network"
      tagline="Research preprints on Proof-of-Work monetary policy and decentralized anti-spam."
      :columns="footerColumns"
      copyright="© 2026 Shammah Chancellor. Released as preprints. All rights reserved."
    />
  </div>
</template>
