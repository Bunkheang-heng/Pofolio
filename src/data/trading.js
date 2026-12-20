export const plays = [
  ["FVG", "Fair value gap. Price leaves an imbalance and often returns."],
  ["OB", "Order block. Last opposing candle before displacement."],
  ["Sweep", "Liquidity sweep. Wick takes the stops, then reverses."],
  ["BOS", "Break of structure. The trend pushes through a swing."],
  ["CHoCH", "Change of character. First break the other way."],
  ["POI", "Point of interest. The zone you wait to trade from."],
  ["Breaker", "A failed order block that flips and holds."],
  ["EQH", "Equal highs. Buy-side liquidity resting above."],
  ["EQL", "Equal lows. Sell-side liquidity resting below."],
  ["Premium", "Expensive half of the dealing range."],
  ["Discount", "Cheap half of the dealing range."],
  ["Mitigation", "Price returns to fill the unfilled orders."],
  ["Inducement", "A trap swing that pulls price into the real zone."],
  ["Imbalance", "One-sided candles. The gap the market likes to close."],
];

export const pairs = [
  ["XAU", "XAUUSD", "Gold"],
  ["EUR", "EURUSD", "Euro"],
  ["GBP", "GBPUSD", "Cable"],
  ["BTC", "BTC", "Bitcoin"],
  ["ETH", "ETH", "Ethereum"],
  ["SOL", "SOL", "Solana"],
];

export const tradingCertificates = [
  {
    mark: "01",
    kind: "Funded trader",
    title: "Atmos Traded Certified",
    issuer: "Atmos Funded",
    date: "Nov 19, 2026",
    detail:
      "Cleared the challenge stage of the Atmos evaluation with strong capital management, solid risk control, and consistent profitability throughout the evaluation period.",
    tags: ["Prop firm", "Risk control", "Funded"],
    file: "/trading_certificate/atmos-funded.jpeg",
    preview: "/trading_certificate/preview/atmos-funded.jpg",
    orientation: "portrait",
  },
  {
    mark: "02",
    kind: "Course certificate",
    title: "Trade Chart Patterns: Flags, Triangles & Ranges",
    issuer: "EDUCBA · Coursera",
    date: "Dec 7, 2026",
    detail:
      "Completed an online course on trading continuation and consolidation patterns: flags, triangles, and ranges.",
    tags: ["Chart patterns", "Price action", "Technical analysis"],
    file: "/trading_certificate/educba.pdf",
    preview: "/trading_certificate/preview/educba.jpg",
    orientation: "landscape",
    verifyUrl: "https://coursera.org/verify/T39A1QXEN05U",
  },
];

export const tradingSites = [
  {
    mark: "01",
    name: "FinHub KH",
    kind: "Trading academy",
    url: "https://www.finhubkh.com/",
    domain: "finhubkh.com",
    title: "Structured trading education.",
    detail:
      "A trading academy with video lessons on risk, execution, and mindset, plus tools and protected member areas.",
    tags: ["Video lessons", "Risk & execution", "Member areas"],
    modules: ["Risk", "Execution", "Mindset"],
  },
  {
    mark: "02",
    name: "Finhub Desk",
    kind: "Trade journal",
    url: "https://desk.finhubkh.com/",
    domain: "desk.finhubkh.com",
    title: "Your MT5 trades, journaled automatically.",
    detail:
      "Syncs closed MT4/MT5 trades with a read-only investor password, then reviews them with equity analytics, a PnL calendar, a pre-session checklist, and an AI advisor.",
    tags: ["MT4 / MT5 sync", "Analytics", "PnL calendar", "Checklist"],
    image: "/images/trading-sites/finhub-desk.jpg",
  },
  {
    mark: "03",
    name: "Kiaros Quant",
    kind: "Gold analysis & signals",
    url: "https://kairos-fx-ai.vercel.app/analysis",
    domain: "kairos-fx-ai.vercel.app/analysis",
    title: "Daily Gold analysis, no trade calls.",
    detail:
      "Daily XAUUSD analysis built around the London Killzone, with support, resistance, and equilibrium POI zones on an interactive chart, plus live signals, a coin radar, and an economic calendar.",
    tags: ["XAUUSD", "POI zones", "Killzones", "Telegram"],
    image: "/images/trading-sites/kiaros-analysis.jpg",
  },
];
