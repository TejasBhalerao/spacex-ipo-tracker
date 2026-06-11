// SpaceX IPO Tracker — presentational components
// Composes Space DS primitives from window.SpaceDesignSystem_995a6e.

const { Card, Badge, Sparkline, Stat, Delta } = window.SpaceDesignSystem_995a6e;
const { useState, useEffect } = React;

/* ---- Mission-control countdown ---------------------------------- */
function pad2(n) { return String(n).padStart(2, "0"); }

function Countdown({ target }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = new Date(target).getTime() - now;
  let body;
  if (diff <= 0) {
    body = <span className="cd-value tnum">Listed · trading live</span>;
  } else {
    const s = Math.floor(diff / 1000);
    const days = Math.floor(s / 86400);
    const hh = Math.floor((s % 86400) / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    body = (
      <span className="cd-value tnum">
        T&#8722;{days > 0 ? days + "D " : ""}{pad2(hh)}:{pad2(mm)}:{pad2(ss)}
      </span>
    );
  }
  return (
    <div className="cd">
      <span className="eyebrow cd-eyebrow">First trade · Jun 12, 9:30 ET</span>
      {body}
    </div>
  );
}

/* ---- Horizontal event timeline ----------------------------------- */
function Timeline({ events }) {
  return (
    <div className="tl" role="list">
      {events.map(function (ev, i) {
        return (
          <div className={"tl-item tl-" + ev.status} role="listitem" key={i}>
            <span className="tl-dot"></span>
            <span className="tl-date eyebrow">{ev.date}</span>
            <span className="tl-title">{ev.title}</span>
            <span className="tl-desc">{ev.desc}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---- Sentiment mix bar -------------------------------------------- */
function SentimentBar({ mix, compact }) {
  return (
    <div className={"sb" + (compact ? " sb-compact" : "")}>
      <div className="sb-bar" aria-hidden="true">
        <span className="sb-pos" style={{ flexGrow: mix.pos }}></span>
        <span className="sb-neu" style={{ flexGrow: mix.neu }}></span>
        <span className="sb-neg" style={{ flexGrow: mix.neg }}></span>
      </div>
      <div className="sb-legend">
        <span className="sb-key"><i className="sb-swatch sb-pos"></i>Positive <b className="tnum">{mix.pos}</b></span>
        <span className="sb-key"><i className="sb-swatch sb-neu"></i>Neutral <b className="tnum">{mix.neu}</b></span>
        <span className="sb-key"><i className="sb-swatch sb-neg"></i>Negative <b className="tnum">{mix.neg}</b></span>
      </div>
    </div>
  );
}

/* ---- Source module card -------------------------------------------- */
function SourceCard({ source, animate }) {
  return (
    <Card
      title={source.label}
      actions={<Badge tone={source.badge.tone}>{source.badge.text}</Badge>}
      className="src-card"
    >
      <div className="src-sent">
        <SentimentBar mix={source.mix} compact />
        <Sparkline data={source.trend} width={96} height={26} tone="auto" animate={animate} />
      </div>
      <ul className="src-list">
        {source.items.map(function (item, i) {
          return (
            <li key={i}>
              <a className="src-link" href={item.href} target="_blank" rel="noopener noreferrer">
                <span className="src-text">{item.text}</span>
                <span className="src-meta">{item.source} <span className="src-arrow">&#8594;</span></span>
              </a>
            </li>
          );
        })}
      </ul>
      {source.note ? <p className="src-note">{source.note}</p> : null}
    </Card>
  );
}

Object.assign(window, { Countdown, Timeline, SentimentBar, SourceCard });
