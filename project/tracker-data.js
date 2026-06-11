// SpaceX IPO Tracker — data snapshot
// All facts researched from public reporting. Re-research to refresh.
// Sentiment mixes are directional editorial estimates, not a quantitative model.

window.TRACKER_DATA = {
  asOf: "Jun 11, 2026",
  refreshNote: "Researched snapshot — ask to refresh anytime",

  listing: {
    ticker: "SPCX",
    exchange: "Nasdaq",
    price: "$135.00",
    priceLabel: "Set price",
    shares: "555.6M shares",
    raise: "$75B raise",
    valuation: "$1.8T valuation",
    demand: "$250B+ demand · ~4× oversubscribed",
    firstTrade: "2026-06-12T09:30:00-04:00"
  },

  events: [
    { date: "Dec 2024", title: "$350B private valuation", desc: "Insider share sale values SpaceX at $350B", status: "past" },
    { date: "Q1 2026", title: "xAI merger completed", desc: "SpaceX merges with Musk's AI venture xAI", status: "past" },
    { date: "May 2026", title: "S-1 made public", desc: "Tesla mentioned 87 times in the filing", status: "past" },
    { date: "Jun 2", title: "Roadshow begins", desc: "$135 set price · 555.6M shares · ~$75B raise", status: "past" },
    { date: "Jun 10", title: "Institutional books close", desc: "Demand tops $250B, ~4× the shares available", status: "past" },
    { date: "Jun 11", title: "Allocation day", desc: "Retail orders continue via select brokerages", status: "today" },
    { date: "Jun 12", title: "Nasdaq debut · SPCX", desc: "$1.8T valuation — largest IPO on record", status: "next" },
    { date: "Q3 2026 · est.", title: "First public earnings", desc: "First quarterly report as a public company", status: "future" },
    { date: "Dec 2026 · est.", title: "Lock-up expiry", desc: "Typical 180-day lock-up window ends", status: "future" }
  ],

  summary: [
    "Demand into Friday's Nasdaq debut is running roughly 4× the shares available — more than $250B in orders against a $75B raise, with up to 30% of the offering carved out for retail.",
    "Valuation is the fault line: bulls see upside toward $165–330 a share on Starlink and orbital-AI growth; skeptics put fair value at less than half the $1.8T target.",
    "Allocation finalizes today. SPCX begins trading tomorrow at Nasdaq open."
  ],

  aggregate: {
    pos: 56, neu: 22, neg: 22,
    trend: [44, 47, 46, 50, 52, 55, 54, 56],
    note: "Directional estimate across all sources below — not a quantitative model"
  },

  sources: [
    {
      id: "news",
      label: "News",
      badge: { text: "Positive lean", tone: "up" },
      mix: { pos: 62, neu: 26, neg: 12 },
      trend: [50, 54, 52, 58, 60, 63, 61, 62],
      items: [
        { text: "Investor demand tops $250B — roughly 4× the shares available", source: "Bloomberg via Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/space-x-ipo-investors-placing-10-b-orders-retail-to-get-extended-access/cZ0U1zuR7RX" },
        { text: "Largest IPO on record — $75B raise eclipses Aramco's $29.4B", source: "Stocktwits News · Jun 10", href: "https://stocktwits.com/news-articles/markets/equity/tsla-spacex-ipo-investors-selling-tesla-next-musk-trade/cZKTJrlR7cS" },
        { text: "Institutional books closed Wednesday 4 p.m.; retail window extended", source: "Bloomberg via Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/space-x-ipo-investors-placing-10-b-orders-retail-to-get-extended-access/cZ0U1zuR7RX" },
        { text: "How European retail investors can buy shares — and the risks", source: "Euronews · Jun 9", href: "https://www.euronews.com/business/2026/06/09/spacex-ipo-how-european-retail-investors-can-buy-shares-and-the-risks-to-be-aware-of" }
      ]
    },
    {
      id: "experts",
      label: "Expert opinion",
      badge: { text: "Split", tone: "warn" },
      mix: { pos: 35, neu: 25, neg: 40 },
      trend: [42, 40, 38, 36, 37, 35, 36, 35],
      items: [
        { text: "New Street's Ferragu sees ~22% upside; bull case $330 a share", source: "Yahoo Finance · Jun 10", href: "https://finance.yahoo.com/markets/stocks/articles/spacex-ipo-wall-street-bulls-235559932.html" },
        { text: "Morningstar: worth less than half the stated $1.75T target", source: "CNBC via Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/spacex-prestocks-price-retail-traders-overvalued-stocktwits/cZ0vdjGR7Ga" },
        { text: "Gary Black: \u201Crichly priced\u201D — expects a Day-1 pop, would wait", source: "Stocktwits News · Jun 10", href: "https://stocktwits.com/news-articles/markets/equity/tsla-spacex-ipo-investors-selling-tesla-next-musk-trade/cZKTJrlR7cS" },
        { text: "ARK models $2.5T enterprise value by 2030; $3.1T bull case", source: "Stocktwits News · Jun 10", href: "https://stocktwits.com/news-articles/markets/equity/tsla-spacex-ipo-investors-selling-tesla-next-musk-trade/cZKTJrlR7cS" },
        { text: "Eisman and Chanos flag the capex-heavy AI pivot", source: "Yahoo Finance · Jun 10", href: "https://finance.yahoo.com/markets/stocks/articles/spacex-ipo-wall-street-bulls-235559932.html" }
      ]
    },
    {
      id: "reddit",
      label: "Reddit",
      badge: { text: "Mixed", tone: "neutral" },
      mix: { pos: 45, neu: 25, neg: 30 },
      trend: [40, 44, 42, 46, 44, 47, 45, 45],
      note: "Discussion themes — no per-post metrics available",
      items: [
        { text: "Retail carve-out (up to 30% of offering) drives access threads", source: "r/wallstreetbets", href: "https://www.reddit.com/r/wallstreetbets/search/?q=SpaceX%20IPO" },
        { text: "Valuation megathreads split bulls against bubble warnings", source: "r/stocks", href: "https://www.reddit.com/r/stocks/search/?q=SpaceX%20IPO" },
        { text: "Tesla–SpaceX merger speculation spills across investing subs", source: "r/SpaceXLounge", href: "https://www.reddit.com/r/SpaceXLounge/search/?q=IPO" }
      ]
    },
    {
      id: "stocktwits",
      label: "Stocktwits",
      badge: { text: "Extremely bullish", tone: "up" },
      mix: { pos: 84, neu: 8, neg: 8 },
      trend: [60, 70, 66, 76, 80, 86, 83, 84],
      items: [
        { text: "Retail sentiment \u201Cextremely bullish\u201D; message volume \u201Cextremely high\u201D", source: "Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/space-x-ipo-investors-placing-10-b-orders-retail-to-get-extended-access/cZ0U1zuR7RX" },
        { text: "Pre-IPO contracts traded near $688 — a 400%+ premium called \u201Coverpriced\u201D", source: "Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/spacex-prestocks-price-retail-traders-overvalued-stocktwits/cZ0vdjGR7Ga" },
        { text: "Users want a separate index for sky-high SpaceX / OpenAI / Anthropic IPOs", source: "Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/space-x-ipo-investors-placing-10-b-orders-retail-to-get-extended-access/cZ0U1zuR7RX" }
      ]
    },
    {
      id: "other",
      label: "Other credible sources",
      badge: { text: "Neutral", tone: "neutral" },
      mix: { pos: 50, neu: 35, neg: 15 },
      trend: [46, 48, 47, 50, 49, 51, 50, 50],
      items: [
        { text: "Yardeni: \u201CAI-3\u201D IPOs won't drain market liquidity", source: "Yardeni Research · Jun 2", href: "https://stocktwits.com/news-articles/markets/equity/spacex-openai-anthropic-ipos-market-liquidity-fears/cZ0iqHbRevy" },
        { text: "Only ~4.3% of shares floated — index funds may scramble for SPCX", source: "Yardeni Research · Jun 2", href: "https://stocktwits.com/news-articles/markets/equity/spacex-openai-anthropic-ipos-market-liquidity-fears/cZ0iqHbRevy" },
        { text: "Wolfe Research: Tesla–SpaceX merger thesis \u201Cincreasingly mainstream\u201D", source: "Wolfe via Stocktwits · Jun 9", href: "https://stocktwits.com/news-articles/markets/equity/tsla-spacex-merger-analyst-tesla-holders-deal-within-a-year/cZ06PtoR7Ry" }
      ]
    },
    {
      id: "all",
      label: "All sources",
      badge: { text: "Aggregate", tone: "accent" },
      mix: { pos: 56, neu: 22, neg: 22 },
      trend: [44, 47, 46, 50, 52, 55, 54, 56],
      note: "Weighted blend of the five modules above",
      items: [
        { text: "Demand and retail enthusiasm carry the positive read", source: "News · Stocktwits", href: "https://stocktwits.com/news-articles/markets/equity/space-x-ipo-investors-placing-10-b-orders-retail-to-get-extended-access/cZ0U1zuR7RX" },
        { text: "Valuation skepticism concentrated among analysts and short sellers", source: "Experts", href: "https://finance.yahoo.com/markets/stocks/articles/spacex-ipo-wall-street-bulls-235559932.html" },
        { text: "Tesla–SpaceX merger chatter is the fastest-growing side story", source: "Experts · Reddit", href: "https://stocktwits.com/news-articles/markets/equity/tsla-spacex-merger-analyst-tesla-holders-deal-within-a-year/cZ06PtoR7Ry" }
      ]
    }
  ],

  disclaimer: "Information is aggregated from public sources and does not constitute financial advice. Sentiment figures are directional editorial estimates, not a quantitative model."
};
