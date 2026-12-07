export interface PaperDownload {
  href: string;
  label: string;
  langClass?: string;
}

export interface PaperResult {
  label: string;
  title: string;
  body: string;
  math?: string;
  highlight?: boolean;
}

export interface ResearchPaper {
  id: string;
  alt?: boolean;
  tag: string;
  title: string;
  author: string;
  claim: string;
  downloads: PaperDownload[];
  results: PaperResult[];
  abstract: string;
  citation: string;
}

export const ALL_PDF_URLS: readonly string[] = [
  "/pdfs/consensus-energy-en.pdf",
  "/pdfs/consensus-energy-zh.pdf",
  "/pdfs/consensus-energy-vi.pdf",
  "/pdfs/consensus-energy-hi.pdf",
  "/pdfs/consensus-energy-ar.pdf",
  "/pdfs/adaptive-pow-en.pdf",
  "/pdfs/adaptive-pow-zh.pdf",
  "/pdfs/adaptive-pow-vi.pdf",
  "/pdfs/adaptive-pow-hi.pdf",
  "/pdfs/adaptive-pow-ar.pdf",
  "/pdfs/cashweb-en.pdf",
  "/pdfs/cashweb-zh.pdf",
  "/pdfs/cashweb-vi.pdf",
  "/pdfs/cashweb-hi.pdf",
  "/pdfs/cashweb-ar.pdf",
];

export const PAPERS: readonly ResearchPaper[] = [
  {
    id: "consensus-energy",
    tag: "01 — Consensus Theory",
    title:
      "Security Expenditure, Energy, and Issuance Legibility in Permissionless Consensus",
    author: "Shammah Chancellor — Preprint, 2026",
    claim:
      "Proof-of-Stake does not eliminate energy expenditure — it displaces it into channels the protocol cannot see. Proof-of-Work alone makes security costs legible, enabling algorithmic monetary policy.",
    downloads: [
      { href: "/pdfs/consensus-energy-en.pdf", label: "EN · 6pp" },
      { href: "/pdfs/consensus-energy-zh.pdf", label: "中文", langClass: "dl-btn--zh" },
      { href: "/pdfs/consensus-energy-vi.pdf", label: "Tiếng Việt", langClass: "dl-btn--vi" },
      { href: "/pdfs/consensus-energy-hi.pdf", label: "हिन्दी", langClass: "dl-btn--hi" },
      { href: "/pdfs/consensus-energy-ar.pdf", label: "العربية", langClass: "dl-btn--ar" },
    ],
    results: [
      {
        label: "Theorem",
        title: "Equilibrium Security Expenditure",
        body: "In any permissionless system offering an externally priced block reward, rational defenders expend resources proportional to expected value at risk — regardless of consensus mechanism.",
        math: "$\\mathbb{E}[C^{\\mathrm{def}}_t] \\gtrsim \\alpha\\,\\mathbb{E}[V_t]$",
      },
      {
        label: "Theorem",
        title: "Protocol-Visible Security Density",
        body: "PoW protocols compute $\\sigma_t$, the expected irreversible work backing each unit of issuance. No equivalent quantity is computable from PoS consensus state.",
        math: "$\\sigma_t \\;:=\\; \\mathcal{H}_t \\,/\\, \\Pi_t$",
      },
      {
        label: "Corollary",
        title: "PoS Displaces, Not Eliminates",
        body: "Expenditure shifts into validator infrastructure duplication, MEV optimization, governance capture, and institutional overhead — heterogeneous, opaque, unmeasurable.",
      },
      {
        label: "Remark",
        title: "Long-Range Attack Asymmetry",
        body: "Old PoS validator keys enable history rewriting at near-zero cost. PoW requires re-expending energy for every block rewritten — an irreducibly physical guarantee.",
      },
    ],
    abstract:
      "Proof-of-Stake (PoS) systems are commonly described as environmentally efficient alternatives to Proof-of-Work (PoW) on the basis that they avoid continuous hashing. This paper analyzes consensus security from an equilibrium, expectation-based perspective and shows that for any permissionless system offering an externally valued block reward, rational attackers and defenders are incentivized to expend real resources proportional to the expected value at risk. Proof-of-Work expresses this expenditure directly and legibly via energy consumption, while Proof-of-Stake displaces it into heterogeneous and opaque channels such as infrastructure duplication, validator identity proliferation, MEV-driven optimization, governance capture, and institutional overhead. We further show that PoW uniquely provides a protocol-visible measure of security expenditure per unit of issuance, enabling algorithmic reasoning about monetary policy without reliance on social or institutional oracles.",
    citation:
      "Chancellor, S. (2026). Security Expenditure, Energy, and Issuance Legibility in Permissionless Consensus. Preprint.",
  },
  {
    id: "adaptive-pow",
    alt: true,
    tag: "02 — Monetary Mechanism Design",
    title:
      "Adaptive PoW Monetary Policy Without Oracles: A Constructive Mechanism for Pseudo-Stability via Work-Coupled Tail Emission and Burn",
    author: "Shammah Chancellor — Preprint, 2026",
    claim:
      "A Bitcoin-style chain can achieve price pseudo-stability using only its own difficulty signal and market-driven burn demand. No committees. No oracles. Provably convergent.",
    downloads: [
      { href: "/pdfs/adaptive-pow-en.pdf", label: "EN · 14pp" },
      { href: "/pdfs/adaptive-pow-zh.pdf", label: "中文", langClass: "dl-btn--zh" },
      { href: "/pdfs/adaptive-pow-vi.pdf", label: "Tiếng Việt", langClass: "dl-btn--vi" },
      { href: "/pdfs/adaptive-pow-hi.pdf", label: "हिन्दी", langClass: "dl-btn--hi" },
      { href: "/pdfs/adaptive-pow-ar.pdf", label: "العربية", langClass: "dl-btn--ar" },
    ],
    results: [
      {
        label: "Theorem — Lyapunov Stability",
        title: "Two-Loop Mechanism is Formally Stable",
        body: "If price sensitivity $\\phi$ lies in the stability region, the tail-emission and burn-feedback system satisfies a discrete Lyapunov condition and converges geometrically.",
        math: "$\\phi \\in (0,\\, 2+2\\gamma) \\;\\Longrightarrow\\; \\Delta V_n \\leq -\\eta\\, V_n$",
        highlight: true,
      },
      {
        label: "Construction",
        title: "Sublinear Homomorphic Emission Rule",
        body: "Tail subsidy updates multiplicatively from observable block headers alone. Sublinear exponent $\\gamma \\in (0,1)$ provides both stability and manipulation resistance.",
        math: "$R^{\\mathrm{tail}}_{n+1} = \\mathrm{clip}\\!\\left(R^{\\mathrm{tail}}_n \\cdot \\left(\\frac{W_n}{W_{n-1}}\\right)^{\\!\\gamma},\\; R_{\\min}, R_{\\max}\\right)$",
      },
      {
        label: "Proposition",
        title: "Oracle-Free Demand Sink",
        body: "With $N$ advertisers holding fixed fiat budget $b$, coin-denominated burn demand rises as price falls — the sink strengthens in exactly the direction required for stability.",
        math: "$B^{\\mathrm{b2s}}_n \\approx Nb\\,/\\,P_n$",
      },
      {
        label: "Analysis",
        title: "Manipulation Resistance",
        body: "A miner controlling fraction $\\mu$ finds suppression profitable only when the gain exceeds the cost of foregone rewards. The threshold tightens as $\\gamma \\to 0$.",
        math: "$\\mu\\gamma R^{\\mathrm{tail}}_n \\;\\leq\\; P_n(R_n + (1-\\beta)F_n)$",
      },
    ],
    abstract:
      "This paper proposes a constructive alternative to Bitcoin that retains Proof-of-Work while enabling pseudo-stability without reliance on discretionary governance or external price oracles, offering an adversarial alternative to committee-managed indices such as CPI. Building on the observation that PoW exposes protocol-visible security expenditure through difficulty, we specify a two-loop mechanism: (i) an adaptive, work-coupled tail emission rule defined entirely from header-observable variables and prior consensus state, and (ii) a market-driven burn mechanism that provides an endogenous demand sink without any oracle. We prove formal Lyapunov stability of the two-loop mechanism under linearized dynamics, characterize the stability region $\\phi \\in (0, 2+2\\gamma)$, and discuss implementability within Bitcoin-style daemon and validation architecture.",
    citation:
      "Chancellor, S. (2026). Adaptive PoW Monetary Policy Without Oracles. Preprint.",
  },
  {
    id: "cashweb",
    tag: "03 — Protocol Design",
    title:
      "CashWeb: Federated Messaging with Cryptocurrency-Based Economic Anti-Spam",
    author: "Shammah Chancellor — Preprint, 2026",
    claim:
      "Spam is solved the same way every economic problem is solved: price it. CashWeb uses cryptographic burn payments to make abuse irrational, without moderators, platforms, or trust.",
    downloads: [
      { href: "/pdfs/cashweb-en.pdf", label: "EN · 21pp" },
      { href: "/pdfs/cashweb-zh.pdf", label: "中文", langClass: "dl-btn--zh" },
      { href: "/pdfs/cashweb-vi.pdf", label: "Tiếng Việt", langClass: "dl-btn--vi" },
      { href: "/pdfs/cashweb-hi.pdf", label: "हिन्दी", langClass: "dl-btn--hi" },
      { href: "/pdfs/cashweb-ar.pdf", label: "العربية", langClass: "dl-btn--ar" },
    ],
    results: [
      {
        label: "Theorem",
        title: "Optimal Burn Rate in Closed Form",
        body: "The welfare-maximizing burn rate balances spam deterrence against legitimate-user accessibility. Higher spam damage $D$ or propensity $\\sigma$ raises $B^*$.",
        math: "$B^* = \\sqrt{D\\sigma \\,/\\, \\alpha}$",
      },
      {
        label: "Theorem",
        title: "Fee Recycling Resistance",
        body: "Under partial fee burn (fraction $\\beta$ burned), an attacker controlling fraction $\\mu$ of hashpower recovers at most $(1-\\beta)\\mu$ of attack costs.",
        math: "$\\mathrm{Cost}_{\\mathrm{net}} > 0 \\;\\Longleftrightarrow\\; \\mu < \\beta$",
      },
      {
        label: "Proposition",
        title: "Sybil Attack Bound",
        body: "Sybil attacks scale linearly with attacker budget, not computational resources. Economic anchoring eliminates the asymmetry that makes spam viable on legacy networks.",
        math: "$N_{\\mathrm{sybil}} \\;\\leq\\; \\mathcal{B} \\,/\\, (v_{\\mathrm{reg}} + k\\,v_{\\mathrm{msg}})$",
      },
      {
        label: "Protocol Spec",
        title: "Proof-of-Payment (POP)",
        body: "Complete specification linking on-chain value destruction to off-chain messaging via OP_RETURN outputs. Verifiable, unrecoverable burns with no trusted intermediaries. Deployable on Lotus today.",
      },
    ],
    abstract:
      'We present CashWeb, a comprehensive protocol suite that integrates cryptocurrency-based economic mechanisms with federated messaging infrastructure to enable spam-resistant communication without centralized moderation. The protocol employs a novel "burn-to-speak" anti-spam mechanism where message senders attach small cryptocurrency payments that are cryptographically verifiable but do not require trusted intermediaries. We provide formal specifications for three core components: (1) a Proof-of-Payment (POP) protocol that links on-chain value to off-chain actions, (2) federated messaging with cryptographic identity management, and (3) a publish-subscribe system for topic-based broadcasting. Our economic analysis demonstrates that the burn mechanism creates optimal deterrence against spam while preserving accessibility for legitimate communication.',
    citation:
      "Chancellor, S. (2026). CashWeb: Federated Messaging with Cryptocurrency-Based Economic Anti-Spam. Preprint.",
  },
];
