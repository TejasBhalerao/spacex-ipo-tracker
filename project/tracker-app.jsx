// SpaceX IPO Tracker — app shell + tweaks wiring

const DS = window.SpaceDesignSystem_995a6e;
const D = window.TRACKER_DATA;

const ACCENT_THEMES = { "#5B8DEF": "", "#3CC9A7": "ion", "#D9A84E": "solar", "#9B8CF0": "nebula" };

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5B8DEF",
  "animateCharts": true
}/*EDITMODE-END*/;

function App() {
  const { Card, Badge, Stat, Sparkline, Logo } = DS;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const theme = ACCENT_THEMES[String(t.accent).toUpperCase()] || "";
    if (theme) document.documentElement.setAttribute("data-accent", theme);
    else document.documentElement.removeAttribute("data-accent");
  }, [t.accent]);

  return (
    <div className="page">
      <header className="hd" data-screen-label="Header">
        <div className="hd-left">
          <Logo size={22} />
          <span className="hd-divider"></span>
          <div className="hd-title-block">
            <span className="eyebrow">Mission control</span>
            <h1 className="hd-title">SpaceX IPO tracker</h1>
          </div>
          <Badge tone="warn">T&#8722;1 to listing</Badge>
        </div>
        <div className="hd-right">
          <div className="hd-price">
            <span className="eyebrow">{D.listing.priceLabel} · {D.listing.exchange} · {D.listing.ticker}</span>
            <span className="hd-price-value tnum">{D.listing.price}</span>
          </div>
          <span className="hd-divider"></span>
          <Countdown target={D.listing.firstTrade} />
        </div>
      </header>

      <Card title="Key event timeline" actions={<Badge tone="outline">Dec 2024 &#8594; Dec 2026</Badge>} pad={false} data-screen-label="Timeline">
        <Timeline events={D.events} />
      </Card>

      <div className="mid-row" data-screen-label="Summary and sentiment">
        <Card title="Executive summary" actions={<span className="card-meta">Updated {D.asOf} · {D.refreshNote}</span>}>
          <div className="sum-body">
            {D.summary.map(function (line, i) { return <p key={i}>{line}</p>; })}
          </div>
          <div className="sum-stats">
            <Stat label="Demand" value="$250B+" meta="~4× shares offered" size="sm" />
            <Stat label="Raise" value="$75B" meta="555.6M shares" size="sm" />
            <Stat label="Valuation" value="$1.8T" meta="largest IPO on record" size="sm" />
            <Stat label="Public float" value="~4.3%" meta="of shares outstanding" size="sm" />
          </div>
        </Card>
        <Card title="Aggregated sentiment" actions={<Badge tone="up">Positive lean</Badge>}>
          <SentimentBar mix={D.aggregate} />
          <div className="agg-trend">
            <div className="agg-trend-label">
              <span className="eyebrow">7-day trend</span>
              <span className="agg-trend-value tnum">+12 <span className="agg-trend-unit">pts positive share</span></span>
            </div>
            <Sparkline data={D.aggregate.trend} width={180} height={44} tone="accent" animate={t.animateCharts} />
          </div>
          <p className="src-note">{D.aggregate.note}</p>
        </Card>
      </div>

      <div className="src-grid" data-screen-label="Source modules">
        {D.sources.map(function (s) {
          return <SourceCard source={s} animate={t.animateCharts} key={s.id} />;
        })}
      </div>

      <footer className="ft" data-screen-label="Footer">
        <p className="ft-disclaimer">{D.disclaimer}</p>
        <p className="ft-credit">Made with love in NY</p>
      </footer>

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakColor label="Accent" value={t.accent}
          options={["#5B8DEF", "#3CC9A7", "#D9A84E", "#9B8CF0"]}
          onChange={function (v) { setTweak("accent", v); }} />
        <TweakSection label="Motion" />
        <TweakToggle label="Chart draw-in" value={t.animateCharts}
          onChange={function (v) { setTweak("animateCharts", v); }} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
