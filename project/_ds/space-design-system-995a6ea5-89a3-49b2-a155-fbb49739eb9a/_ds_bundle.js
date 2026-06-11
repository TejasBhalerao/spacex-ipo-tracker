/* @ds-bundle: {"format":3,"namespace":"SpaceDesignSystem_995a6e","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"Delta","sourcePath":"components/data/Delta.jsx"},{"name":"Sparkline","sourcePath":"components/data/Sparkline.jsx"},{"name":"Stat","sourcePath":"components/data/Stat.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Segmented","sourcePath":"components/forms/Segmented.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Badge","sourcePath":"components/surfaces/Badge.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"4c5b6d25031e","components/buttons/Button.jsx":"3619d8675f27","components/data/DataTable.jsx":"02b2426ff9e5","components/data/Delta.jsx":"9cb1aa7cb558","components/data/Sparkline.jsx":"462a1f9e1397","components/data/Stat.jsx":"dbfd6bc5f532","components/forms/Input.jsx":"4aecaf168948","components/forms/Segmented.jsx":"0afd3d82b5b2","components/forms/Select.jsx":"8aeabb032194","components/forms/Switch.jsx":"24ea62a86307","components/navigation/Tabs.jsx":"15f8cefe39e2","components/surfaces/Badge.jsx":"a266a223728f","components/surfaces/Card.jsx":"67606430ed99","ui_kits/terminal/Dashboard.jsx":"162fa983454a","ui_kits/terminal/IpoTracker.jsx":"3f56e9ca4685","ui_kits/terminal/Shell.jsx":"f71a3ae48eab","ui_kits/terminal/StockDetail.jsx":"da2a178e3dc4","ui_kits/terminal/charts.jsx":"f73e8c466db3","ui_kits/terminal/data.js":"b7b743cac326","ui_kits/terminal/icons.jsx":"3097104a89ab"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SpaceDesignSystem_995a6e = window.SpaceDesignSystem_995a6e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Space brand lockup: orbit mark + letterspaced wordmark.
 * Inline SVG so it inherits currentColor.
 */
function Logo({
  size = 20,
  wordmark = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "sp-logo",
    style: style
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    "aria-label": "Space",
    role: "img"
  }, /*#__PURE__*/React.createElement("g", {
    transform: "rotate(-22 16 16)"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "16",
    cy: "16",
    rx: "13.25",
    ry: "6.4",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "29.25",
    cy: "16",
    r: "2.4",
    fill: "currentColor"
  })), /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "16",
    r: "3.2",
    fill: "currentColor"
  })), wordmark ? /*#__PURE__*/React.createElement("span", {
    className: "sp-logo__word"
  }, "Space") : null);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Space button. Variants: primary | secondary | ghost | danger.
 * Sizes: sm | md | lg.
 */
function Button({
  variant = "primary",
  size = "md",
  icon = null,
  children,
  className = "",
  ...rest
}) {
  const cls = ["sp-btn", `sp-btn--${variant}`, size !== "md" ? `sp-btn--${size}` : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls
  }, rest), icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dense data table. columns: [{key, label, align?, render?(row)}].
 * Right-align every numeric column.
 */
function DataTable({
  columns = [],
  rows = [],
  onRowClick = null,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("table", _extends({
    className: "sp-table"
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    "data-align": c.align || "left"
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, i) => /*#__PURE__*/React.createElement("tr", {
    key: row.id != null ? row.id : i,
    onClick: onRowClick ? () => onRowClick(row) : undefined
  }, columns.map(c => /*#__PURE__*/React.createElement("td", {
    key: c.key,
    "data-align": c.align || "left"
  }, c.render ? c.render(row) : row[c.key]))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/Delta.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Signed change indicator. Pass a number (e.g. 2.41 or -0.8) — sign,
 * arrow, and color are derived. `suffix` defaults to "%".
 */
function Delta({
  value = 0,
  suffix = "%",
  arrow = true,
  precision = 2,
  style,
  ...rest
}) {
  const dir = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const glyph = dir === "up" ? "▲" : dir === "down" ? "▼" : "—";
  const text = `${value > 0 ? "+" : ""}${value.toFixed(precision)}${suffix}`;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `sp-delta sp-delta--${dir}`,
    style: style
  }, rest), arrow ? /*#__PURE__*/React.createElement("span", {
    className: "sp-delta__arrow"
  }, glyph) : null, text);
}
Object.assign(__ds_scope, { Delta });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Delta.jsx", error: String((e && e.message) || e) }); }

// components/data/Sparkline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONE_COLOR = {
  up: "var(--space-up)",
  down: "var(--space-down)",
  accent: "var(--space-accent)",
  muted: "var(--space-fg-3)"
};

/**
 * Inline SVG sparkline. tone="auto" colors by trend (last vs first).
 * Gentle stroke-draw animation, gated on prefers-reduced-motion.
 */
function Sparkline({
  data = [],
  width = 120,
  height = 32,
  tone = "auto",
  fill = true,
  animate = false,
  strokeWidth = 1.5,
  style,
  ...rest
}) {
  const id = React.useId().replace(/:/g, "");
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pad = strokeWidth;
  const stepX = (width - pad * 2) / (data.length - 1);
  const y = v => pad + (1 - (v - min) / span) * (height - pad * 2);
  const pts = data.map((v, i) => [pad + i * stepX, y(v)]);
  const line = pts.map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(2)},${py.toFixed(2)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(2)},${height} L${pad},${height} Z`;
  const resolvedTone = tone === "auto" ? data[data.length - 1] >= data[0] ? "up" : "down" : tone;
  const color = TONE_COLOR[resolvedTone] || resolvedTone;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      display: "block",
      overflow: "visible",
      ...style
    },
    "aria-hidden": "true"
  }, rest), fill ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: `spk-${id}`,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.22"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: `url(#spk-${id})`
  })) : null, /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinejoin: "round",
    strokeLinecap: "round",
    pathLength: "1",
    style: animate ? {
      strokeDasharray: 1,
      strokeDashoffset: 1,
      animation: "sp-spark-draw var(--dur-chart) var(--ease-out) forwards"
    } : undefined
  }), animate ? /*#__PURE__*/React.createElement("style", null, `@media (prefers-reduced-motion: no-preference){@keyframes sp-spark-draw{to{stroke-dashoffset:0}}}@media (prefers-reduced-motion: reduce){path{stroke-dashoffset:0 !important}}`) : null);
}
Object.assign(__ds_scope, { Sparkline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Sparkline.jsx", error: String((e && e.message) || e) }); }

// components/data/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Key metric block: eyebrow label, display-size tabular value,
 * optional delta + meta caption.
 */
function Stat({
  label,
  value,
  delta = null,
  deltaSuffix = "%",
  meta = null,
  size = "md",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `sp-stat${size !== "md" ? ` sp-stat--${size}` : ""}`,
    style: style
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "sp-stat__label"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "sp-stat__value"
  }, value), delta !== null || meta ? /*#__PURE__*/React.createElement("span", {
    className: "sp-stat__meta"
  }, delta !== null ? /*#__PURE__*/React.createElement(__ds_scope.Delta, {
    value: delta,
    suffix: deltaSuffix
  }) : null, meta ? /*#__PURE__*/React.createElement("span", null, meta) : null) : null);
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Labeled text input. Tabular numerals enabled for numeric entry.
 */
function Input({
  label = null,
  className = "",
  style,
  ...rest
}) {
  const input = /*#__PURE__*/React.createElement("input", _extends({
    className: ["sp-input", className].filter(Boolean).join(" ")
  }, rest));
  if (!label) return input;
  return /*#__PURE__*/React.createElement("label", {
    className: "sp-field",
    style: style
  }, /*#__PURE__*/React.createElement("span", {
    className: "sp-field__label"
  }, label), input);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Segmented.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Segmented control — compact exclusive choice (chart ranges: 1D 1W 1M…).
 */
function Segmented({
  options = [],
  value,
  onChange = () => {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "sp-segmented",
    role: "group"
  }, rest), options.map(opt => /*#__PURE__*/React.createElement("button", {
    key: opt,
    type: "button",
    className: "sp-segmented__item",
    "aria-pressed": value === opt,
    onClick: () => onChange(opt)
  }, opt)));
}
Object.assign(__ds_scope, { Segmented });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Segmented.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Labeled native select with brand chrome.
 * options: array of strings or {value, label}.
 */
function Select({
  label = null,
  options = [],
  className = "",
  style,
  ...rest
}) {
  const select = /*#__PURE__*/React.createElement("select", _extends({
    className: ["sp-select", className].filter(Boolean).join(" ")
  }, rest), options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  }));
  if (!label) return select;
  return /*#__PURE__*/React.createElement("label", {
    className: "sp-field",
    style: style
  }, /*#__PURE__*/React.createElement("span", {
    className: "sp-field__label"
  }, label), select);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Accessible toggle switch (role="switch").
 */
function Switch({
  checked = false,
  onChange = () => {},
  label = null,
  ...rest
}) {
  const sw = /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    className: "sp-switch",
    onClick: () => onChange(!checked)
  }, rest));
  if (!label) return sw;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--sp-3)"
    }
  }, sw, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)",
      color: "var(--text-body)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Underline tabs for section-level navigation within a screen.
 */
function Tabs({
  items = [],
  value,
  onChange = () => {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "sp-tabs",
    role: "tablist"
  }, rest), items.map(item => /*#__PURE__*/React.createElement("button", {
    key: item,
    type: "button",
    role: "tab",
    className: "sp-tab",
    "aria-selected": value === item,
    onClick: () => onChange(item)
  }, item)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Status badge / tag. Tones: neutral | accent | up | down | warn | outline.
 */
function Badge({
  tone = "neutral",
  children,
  className = "",
  ...rest
}) {
  const cls = ["sp-badge", `sp-badge--${tone}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Badge.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Surface card. Optional uppercase header with right-aligned actions.
 * pad=false for flush content (tables, charts).
 */
function Card({
  title = null,
  actions = null,
  pad = true,
  children,
  className = "",
  ...rest
}) {
  const hasHeader = title || actions;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["sp-card", className].filter(Boolean).join(" ")
  }, rest), hasHeader ? /*#__PURE__*/React.createElement("div", {
    className: "sp-card__header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sp-card__title"
  }, title), actions) : null, /*#__PURE__*/React.createElement("div", {
    className: pad ? "sp-card--pad" : "",
    style: hasHeader && pad ? {
      paddingTop: "var(--sp-4)"
    } : undefined
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// ui_kits/terminal/Dashboard.jsx
try { (() => {
// Space Terminal — Dashboard / portfolio overview screen.
const {
  Card,
  Stat,
  Delta,
  Badge,
  Segmented,
  DataTable,
  Sparkline,
  Button
} = window.SpaceDesignSystem_995a6e;
function Dashboard({
  navigate
}) {
  const {
    STOCKS,
    INDEX_SERIES,
    NEWS
  } = window.SpaceTerminalData;
  const [range, setRange] = React.useState("1M");
  const slice = {
    "1D": 8,
    "1W": 20,
    "1M": 45,
    "1Y": 90,
    "ALL": 120
  }[range] || 45;
  const data = INDEX_SERIES.slice(-slice);
  const alloc = [{
    label: "Launch",
    value: 38,
    color: "var(--space-viz-1)"
  }, {
    label: "Satellites",
    value: 27,
    color: "var(--space-viz-2)"
  }, {
    label: "Stations",
    value: 16,
    color: "var(--space-viz-3)"
  }, {
    label: "Earth obs.",
    value: 11,
    color: "var(--space-viz-4)"
  }, {
    label: "Cash",
    value: 8,
    color: "var(--space-viz-5)"
  }];
  const movers = [...STOCKS].sort((a, b) => Math.abs(b.chg) - Math.abs(a.chg)).slice(0, 4);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "grid",
      gridTemplateColumns: "1fr 320px",
      gap: 16,
      alignItems: "start"
    },
    "data-screen-label": "Dashboard"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "Portfolio value",
    value: "$128,540.22",
    delta: 1.84,
    meta: "today \xB7 +$2,322.91",
    size: "lg"
  }), /*#__PURE__*/React.createElement(Segmented, {
    options: ["1D", "1W", "1M", "1Y", "ALL"],
    value: range,
    onChange: setRange
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(LineChart, {
    data: data,
    width: 780,
    height: 230,
    tone: "accent",
    labels: ["May 12", "May 19", "May 26", "Jun 2", "Jun 9"]
  }))), /*#__PURE__*/React.createElement(Card, {
    title: "Watchlist",
    actions: /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm"
    }, "Edit"),
    pad: false
  }, /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: "sym",
      label: "Symbol",
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 600,
          color: "var(--text-strong)"
        }
      }, r.sym)
    }, {
      key: "name",
      label: "Company"
    }, {
      key: "sector",
      label: "Sector",
      render: r => /*#__PURE__*/React.createElement(Badge, {
        tone: "outline"
      }, r.sector)
    }, {
      key: "trend",
      label: "30d",
      render: r => /*#__PURE__*/React.createElement(Sparkline, {
        data: r.trend,
        width: 96,
        height: 22,
        fill: false
      })
    }, {
      key: "price",
      label: "Price",
      align: "right",
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          color: "var(--text-strong)"
        }
      }, r.price.toFixed(2))
    }, {
      key: "chg",
      label: "24h",
      align: "right",
      render: r => /*#__PURE__*/React.createElement(Delta, {
        value: r.chg
      })
    }, {
      key: "mcap",
      label: "Mkt cap",
      align: "right"
    }],
    rows: STOCKS,
    onRowClick: r => navigate("stock", r.sym)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Allocation"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Donut, {
    segments: alloc,
    size: 124,
    thickness: 13
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 7,
      flex: 1
    }
  }, alloc.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.label,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: "var(--fs-caption)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 2,
      background: a.color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-secondary)"
    }
  }, a.label), /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      marginLeft: "auto",
      color: "var(--text-body)"
    }
  }, a.value, "%")))))), /*#__PURE__*/React.createElement(Card, {
    title: "Top movers",
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, movers.map((t, i) => /*#__PURE__*/React.createElement("button", {
    key: t.sym,
    type: "button",
    onClick: () => navigate("stock", t.sym),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 20px",
      background: "transparent",
      border: "none",
      borderBottom: i < movers.length - 1 ? "1px solid var(--border-soft)" : "none",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)",
      fontWeight: 600,
      color: "var(--text-strong)",
      width: 44
    }
  }, t.sym), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-caption)",
      color: "var(--text-muted)",
      flex: 1,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, t.name), /*#__PURE__*/React.createElement(Sparkline, {
    data: t.trend.slice(-10),
    width: 56,
    height: 18,
    fill: false
  }), /*#__PURE__*/React.createElement(Delta, {
    value: t.chg,
    style: {
      fontSize: "var(--fs-body-sm)",
      width: 64,
      justifyContent: "flex-end"
    }
  }))))), /*#__PURE__*/React.createElement(Card, {
    title: "News"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, NEWS.slice(0, 4).map((n, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)",
      color: "var(--text-body)",
      lineHeight: "var(--lh-snug)"
    }
  }, n.t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-micro)",
      color: "var(--text-faint)"
    }
  }, n.src, " \xB7 ", n.time, " ago")))))));
}
Object.assign(window, {
  Dashboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/terminal/IpoTracker.jsx
try { (() => {
// Space Terminal — IPO tracker screen.
const {
  Card,
  Stat,
  Delta,
  Badge,
  Button,
  DataTable
} = window.SpaceDesignSystem_995a6e;
const STAGE_TONE = {
  Priced: "accent",
  Filed: "warn",
  Rumored: "neutral",
  Listed: "up"
};
function IpoTracker({
  navigate
}) {
  const {
    IPOS
  } = window.SpaceTerminalData;
  const featured = IPOS[0];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      maxWidth: 1120
    },
    "data-screen-label": "IPO tracker"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Primary markets"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--fs-title-lg)"
    }
  }, "IPO tracker")), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Subscribe to calendar")), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-display-md)",
      fontWeight: 500,
      letterSpacing: "var(--ls-tight)",
      color: "var(--text-strong)"
    }
  }, featured.co), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, featured.stage), /*#__PURE__*/React.createElement(Badge, {
    tone: "outline"
  }, featured.sector)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body-sm)",
      color: "var(--text-secondary)",
      maxWidth: 520
    }
  }, featured.note), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 40,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "Lists",
    value: featured.date,
    size: "sm"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Price range",
    value: featured.range,
    size: "sm"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Raise",
    value: featured.raise,
    size: "sm"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Ticker",
    value: featured.sym,
    size: "sm"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Set listing alert"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-micro)",
      color: "var(--text-faint)"
    }
  }, "9 days to listing")))), /*#__PURE__*/React.createElement(Card, {
    title: "Pipeline",
    pad: false
  }, /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: "co",
      label: "Company",
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 600,
          color: "var(--text-strong)"
        }
      }, r.co)
    }, {
      key: "sym",
      label: "Ticker"
    }, {
      key: "sector",
      label: "Sector",
      render: r => /*#__PURE__*/React.createElement(Badge, {
        tone: "outline"
      }, r.sector)
    }, {
      key: "stage",
      label: "Stage",
      render: r => /*#__PURE__*/React.createElement(Badge, {
        tone: STAGE_TONE[r.stage] || "neutral"
      }, r.stage)
    }, {
      key: "date",
      label: "Expected",
      align: "right"
    }, {
      key: "range",
      label: "Range",
      align: "right"
    }, {
      key: "raise",
      label: "Raise",
      align: "right"
    }],
    rows: IPOS,
    onRowClick: () => navigate("stock", "SPAX")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "2026 raised to date"
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "Across 7 listings",
    value: "$24.6B",
    delta: 212.0,
    meta: "vs 2025"
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Median first-day pop"
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "Space sector, trailing 12m",
    value: "+18.4%"
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Filings in registration"
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "S-1 / F-1 active",
    value: "11",
    delta: 4.0,
    deltaSuffix: "",
    meta: "QoQ"
  }))));
}
Object.assign(window, {
  IpoTracker
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/IpoTracker.jsx", error: String((e && e.message) || e) }); }

// ui_kits/terminal/Shell.jsx
try { (() => {
// Space Terminal — application shell: sidebar + topbar.
const {
  Logo,
  Badge,
  Delta
} = window.SpaceDesignSystem_995a6e;
const shellStyles = {
  root: {
    display: "grid",
    gridTemplateColumns: "var(--sidebar-w) 1fr",
    gridTemplateRows: "var(--topbar-h) 1fr",
    gridTemplateAreas: '"side top" "side main"',
    height: "100vh",
    minHeight: 0,
    background: "var(--bg-app)"
  },
  side: {
    gridArea: "side",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid var(--border-default)",
    background: "var(--bg-base)",
    padding: "0 12px 16px",
    minHeight: 0
  },
  top: {
    gridArea: "top",
    display: "flex",
    alignItems: "center",
    gap: 16,
    padding: "0 24px",
    borderBottom: "1px solid var(--border-default)",
    background: "var(--bg-base)"
  },
  main: {
    gridArea: "main",
    overflowY: "auto",
    minHeight: 0,
    backgroundImage: "url('../../assets/starfield.png')",
    backgroundSize: "1600px 900px",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "top right"
  }
};
function NavItem({
  icon,
  label,
  active,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      width: "100%",
      height: 36,
      padding: "0 10px",
      border: "none",
      borderRadius: "var(--radius-sm)",
      background: active ? "var(--surface-active)" : hover ? "var(--surface-raised)" : "transparent",
      color: active ? "var(--text-strong)" : "var(--text-secondary)",
      fontSize: "var(--fs-body)",
      fontWeight: active ? 500 : 400,
      transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      color: active ? "var(--space-accent)" : "inherit"
    }
  }, icon), label);
}
function WatchRow({
  t,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      border: "none",
      background: hover ? "var(--surface-raised)" : "transparent",
      borderRadius: "var(--radius-xs)",
      padding: "5px 10px",
      transition: "background var(--dur-fast) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)",
      fontWeight: 500,
      color: "var(--text-body)"
    }
  }, t.sym), /*#__PURE__*/React.createElement(Delta, {
    value: t.chg,
    arrow: false,
    style: {
      fontSize: "var(--fs-caption)"
    }
  }));
}
function Shell({
  screen,
  navigate,
  children
}) {
  const {
    STOCKS
  } = window.SpaceTerminalData;
  return /*#__PURE__*/React.createElement("div", {
    style: shellStyles.root
  }, /*#__PURE__*/React.createElement("aside", {
    style: shellStyles.side
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      height: "var(--topbar-h)",
      padding: "0 10px"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 20
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(NavItem, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: ["LayoutGrid"]
    }),
    label: "Dashboard",
    active: screen === "dashboard",
    onClick: () => navigate("dashboard")
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: ["ChartLine", "LineChart"]
    }),
    label: "Markets",
    active: screen === "stock",
    onClick: () => navigate("stock")
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: ["Rocket"]
    }),
    label: "IPO tracker",
    active: screen === "ipos",
    onClick: () => navigate("ipos")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      display: "flex",
      flexDirection: "column",
      gap: 6,
      minHeight: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      padding: "0 10px"
    }
  }, "Watchlist"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 1,
      overflowY: "auto"
    }
  }, STOCKS.slice(0, 6).map(t => /*#__PURE__*/React.createElement(WatchRow, {
    key: t.sym,
    t: t,
    onClick: () => navigate("stock", t.sym)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement(NavItem, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: ["Settings"]
    }),
    label: "Settings",
    active: false,
    onClick: () => {}
  }))), /*#__PURE__*/React.createElement("header", {
    style: shellStyles.top
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      width: 320,
      height: 34,
      padding: "0 12px",
      background: "var(--bg-panel)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-sm)",
      color: "var(--text-faint)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ["Search"],
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)"
    }
  }, "Search tickers, companies\u2026"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontSize: "var(--fs-micro)",
      border: "1px solid var(--border-default)",
      borderRadius: 3,
      padding: "1px 5px",
      color: "var(--text-faint)"
    }
  }, "\u2318K")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "up"
  }, "Market open"), /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      fontSize: "var(--fs-caption)",
      color: "var(--text-muted)"
    }
  }, "Jun 9, 2026 \xB7 11:42 EST"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ["Bell"]
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: "50%",
      background: "var(--surface-active)",
      border: "1px solid var(--border-strong)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--fs-micro)",
      fontWeight: 600,
      color: "var(--text-body)"
    }
  }, "AD"))), /*#__PURE__*/React.createElement("main", {
    style: shellStyles.main
  }, children));
}
Object.assign(window, {
  Shell
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/terminal/StockDetail.jsx
try { (() => {
// Space Terminal — single stock / asset detail screen.
const {
  Card,
  Stat,
  Delta,
  Badge,
  Segmented,
  Tabs,
  Button,
  DataTable
} = window.SpaceDesignSystem_995a6e;
function StockDetail({
  navigate,
  symbol = "SPAX"
}) {
  const {
    STOCKS,
    NEWS,
    series
  } = window.SpaceTerminalData;
  const stock = STOCKS.find(s => s.sym === symbol) || STOCKS[0];
  const [range, setRange] = React.useState("1M");
  const [tab, setTab] = React.useState("Overview");
  const n = {
    "1D": 24,
    "1W": 40,
    "1M": 60,
    "1Y": 100,
    "ALL": 140
  }[range] || 60;
  const data = React.useMemo(() => {
    const s = series(stock.seed + 5, n, stock.price * 0.84, 0.045, stock.chg >= 0 ? 0.003 : -0.002);
    s[s.length - 1] = stock.price;
    return s;
  }, [stock, n]);
  const tone = data[data.length - 1] >= data[0] ? "up" : "down";
  const keyStats = [["Open", (stock.price * 0.985).toFixed(2)], ["High", (stock.price * 1.012).toFixed(2)], ["Low", (stock.price * 0.972).toFixed(2)], ["Volume", stock.vol], ["Mkt cap", stock.mcap], ["P/S", "11.4"], ["52w high", (stock.price * 1.21).toFixed(2)], ["52w low", (stock.price * 0.56).toFixed(2)]];
  const financials = [{
    q: "Q1 2026",
    rev: "2,940",
    gm: "61%",
    eps: "1.72",
    yoy: 24.1
  }, {
    q: "Q4 2025",
    rev: "2,712",
    gm: "59%",
    eps: "1.48",
    yoy: 19.6
  }, {
    q: "Q3 2025",
    rev: "2,488",
    gm: "58%",
    eps: "1.31",
    yoy: 17.2
  }, {
    q: "Q2 2025",
    rev: "2,302",
    gm: "57%",
    eps: "1.12",
    yoy: 14.8
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 16
    },
    "data-screen-label": "Stock detail"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--fs-title-lg)"
    }
  }, stock.name), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, stock.sym), /*#__PURE__*/React.createElement(Badge, {
    tone: "outline"
  }, stock.sector)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-display-lg)",
      fontWeight: 500,
      letterSpacing: "var(--ls-display)",
      color: "var(--text-strong)",
      lineHeight: 1
    }
  }, "$", stock.price.toFixed(2)), /*#__PURE__*/React.createElement(Delta, {
    value: stock.chg,
    style: {
      fontSize: "var(--fs-body-lg)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-caption)",
      color: "var(--text-faint)"
    }
  }, "USD \xB7 NASDAQ"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Add alert"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "Trade"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 320px",
      gap: 16,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ["1D", "1W", "1M", "1Y", "ALL"],
    value: range,
    onChange: setRange
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(LineChart, {
    data: data,
    width: 780,
    height: 250,
    tone: tone,
    baseline: data[0],
    labels: ["May 12", "May 19", "May 26", "Jun 2", "Jun 9"]
  }))), /*#__PURE__*/React.createElement(Tabs, {
    items: ["Overview", "Financials", "Filings", "News"],
    value: tab,
    onChange: setTab
  }), tab === "Financials" || tab === "Overview" ? /*#__PURE__*/React.createElement(Card, {
    title: "Quarterly financials",
    pad: false
  }, /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: "q",
      label: "Quarter"
    }, {
      key: "rev",
      label: "Revenue ($M)",
      align: "right"
    }, {
      key: "gm",
      label: "Gross margin",
      align: "right"
    }, {
      key: "eps",
      label: "EPS",
      align: "right"
    }, {
      key: "yoy",
      label: "YoY",
      align: "right",
      render: r => /*#__PURE__*/React.createElement(Delta, {
        value: r.yoy
      })
    }],
    rows: financials
  })) : /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body-sm)",
      color: "var(--text-muted)"
    }
  }, tab, " content intentionally omitted in this kit."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Key stats"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "14px 20px"
    }
  }, keyStats.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: 8,
      fontSize: "var(--fs-body-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      color: "var(--text-strong)"
    }
  }, v))))), /*#__PURE__*/React.createElement(Card, {
    title: "Related news"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, NEWS.slice(0, 3).map((nw, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)",
      color: "var(--text-body)",
      lineHeight: "var(--lh-snug)"
    }
  }, nw.t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-micro)",
      color: "var(--text-faint)"
    }
  }, nw.src, " \xB7 ", nw.time, " ago"))))), /*#__PURE__*/React.createElement(Card, {
    title: "Peers",
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, STOCKS.filter(s => s.sym !== stock.sym && s.sector === stock.sector).concat(STOCKS.filter(s => s.sym !== stock.sym && s.sector !== stock.sector)).slice(0, 3).map((t, i, arr) => /*#__PURE__*/React.createElement("button", {
    key: t.sym,
    type: "button",
    onClick: () => navigate("stock", t.sym),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 20px",
      background: "transparent",
      border: "none",
      borderBottom: i < arr.length - 1 ? "1px solid var(--border-soft)" : "none",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-sm)",
      fontWeight: 600,
      color: "var(--text-strong)",
      width: 48
    }
  }, t.sym), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-caption)",
      color: "var(--text-muted)",
      flex: 1
    }
  }, t.name), /*#__PURE__*/React.createElement(Delta, {
    value: t.chg,
    style: {
      fontSize: "var(--fs-body-sm)"
    }
  }))))))));
}
Object.assign(window, {
  StockDetail
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/StockDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/terminal/charts.jsx
try { (() => {
// Space Terminal — chart primitives (SVG, no libs).
const chartPalette = {
  up: "var(--space-up)",
  down: "var(--space-down)",
  accent: "var(--space-accent)"
};
function LineChart({
  data = [],
  width = 760,
  height = 240,
  tone = "accent",
  labels = [],
  baseline = null
}) {
  const id = React.useId().replace(/:/g, "");
  if (data.length < 2) return null;
  const padL = 8,
    padR = 56,
    padY = 12,
    padB = labels.length ? 24 : 12;
  const min = Math.min(...data),
    max = Math.max(...data);
  const span = max - min || 1;
  const innerW = width - padL - padR;
  const innerH = height - padY - padB;
  const x = i => padL + i / (data.length - 1) * innerW;
  const y = v => padY + (1 - (v - min) / span) * innerH;
  const pts = data.map((v, i) => [x(i), y(v)]);
  const line = pts.map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${padY + innerH} L${padL},${padY + innerH} Z`;
  const color = chartPalette[tone] || tone;
  const last = data[data.length - 1];
  const gridLines = 4;
  const gridVals = Array.from({
    length: gridLines + 1
  }, (_, i) => min + span * i / gridLines);
  return /*#__PURE__*/React.createElement("svg", {
    width: "100%",
    viewBox: `0 0 ${width} ${height}`,
    style: {
      display: "block"
    }
  }, gridVals.map((v, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: padL,
    x2: padL + innerW,
    y1: y(v),
    y2: y(v),
    stroke: "var(--space-line-soft)",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: width - padR + 8,
    y: y(v) + 3.5,
    fill: "var(--space-fg-4)",
    fontSize: "10.5",
    fontFamily: "var(--font-sans)",
    style: {
      fontFeatureSettings: '"tnum" 1'
    }
  }, v >= 1000 ? v.toFixed(0) : v.toFixed(v < 10 ? 2 : 1)))), baseline !== null ? /*#__PURE__*/React.createElement("line", {
    x1: padL,
    x2: padL + innerW,
    y1: y(baseline),
    y2: y(baseline),
    stroke: "var(--space-fg-4)",
    strokeWidth: "1",
    strokeDasharray: "2 4"
  }) : null, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: `lc-${id}`,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.18"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: `url(#lc-${id})`
  }), /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: color,
    strokeWidth: "1.75",
    strokeLinejoin: "round",
    pathLength: "1",
    className: "sp-chart-line"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: pts[pts.length - 1][0],
    cy: y(last),
    r: "3",
    fill: color
  }), labels.map((lab, i) => /*#__PURE__*/React.createElement("text", {
    key: i,
    x: padL + i / (labels.length - 1) * innerW,
    y: height - 8,
    fill: "var(--space-fg-4)",
    fontSize: "10.5",
    fontFamily: "var(--font-sans)",
    textAnchor: i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"
  }, lab)));
}
function Donut({
  segments = [],
  size = 132,
  thickness = 14
}) {
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  let acc = 0;
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "var(--space-ink-650)",
    strokeWidth: thickness
  }), segments.map((s, i) => {
    const frac = s.value / segments.reduce((a, b) => a + b.value, 0);
    const dash = `${(frac * C).toFixed(2)} ${(C - frac * C).toFixed(2)}`;
    const offset = -acc * C;
    acc += frac;
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: size / 2,
      cy: size / 2,
      r: r,
      fill: "none",
      stroke: s.color,
      strokeWidth: thickness,
      strokeDasharray: dash,
      strokeDashoffset: offset,
      transform: `rotate(-90 ${size / 2} ${size / 2})`
    });
  }));
}
Object.assign(window, {
  LineChart,
  Donut
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/charts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/terminal/data.js
try { (() => {
// Space Terminal — shared fake market data (deterministic).
(function () {
  // Seeded pseudo-random series generator
  function series(seed, n, start, vol, drift) {
    let s = seed;
    const rand = () => (s = s * 16807 % 2147483647) / 2147483647;
    const out = [start];
    for (let i = 1; i < n; i++) {
      out.push(Math.max(0.2, out[i - 1] * (1 + (rand() - 0.5) * vol + drift)));
    }
    return out;
  }
  const STOCKS = [{
    sym: "SPAX",
    name: "SpaceX",
    sector: "Launch",
    price: 412.80,
    chg: 3.42,
    mcap: "742.1B",
    vol: "18.4M",
    seed: 11,
    drift: 0.004
  }, {
    sym: "RKLB",
    name: "Rocket Lab",
    sector: "Launch",
    price: 28.41,
    chg: 2.10,
    mcap: "14.2B",
    vol: "9.1M",
    seed: 23,
    drift: 0.003
  }, {
    sym: "ASTS",
    name: "AST SpaceMobile",
    sector: "Satellites",
    price: 41.07,
    chg: -1.62,
    mcap: "12.8B",
    vol: "7.7M",
    seed: 31,
    drift: -0.002
  }, {
    sym: "LUNR",
    name: "Intuitive Machines",
    sector: "Lunar",
    price: 11.94,
    chg: 4.87,
    mcap: "1.9B",
    vol: "5.2M",
    seed: 47,
    drift: 0.005
  }, {
    sym: "PL",
    name: "Planet Labs",
    sector: "Earth obs.",
    price: 6.18,
    chg: -0.65,
    mcap: "1.8B",
    vol: "3.0M",
    seed: 53,
    drift: -0.001
  }, {
    sym: "IRDM",
    name: "Iridium",
    sector: "Satellites",
    price: 31.55,
    chg: 0.42,
    mcap: "3.6B",
    vol: "1.4M",
    seed: 61,
    drift: 0.001
  }, {
    sym: "RDW",
    name: "Redwire",
    sector: "Infrastructure",
    price: 16.73,
    chg: -2.31,
    mcap: "1.1B",
    vol: "2.6M",
    seed: 71,
    drift: -0.003
  }, {
    sym: "VSAT",
    name: "Viasat",
    sector: "Satellites",
    price: 9.84,
    chg: 1.18,
    mcap: "1.3B",
    vol: "1.9M",
    seed: 83,
    drift: 0.0
  }];
  STOCKS.forEach(t => {
    t.trend = series(t.seed, 28, t.price * 0.86, 0.05, t.drift);
    t.trend[t.trend.length - 1] = t.price;
  });
  const IPOS = [{
    co: "SpaceX",
    sym: "SPAX",
    stage: "Priced",
    date: "Jun 18, 2026",
    range: "$390–415",
    raise: "$18.0B",
    sector: "Launch",
    note: "Largest IPO on record; Starlink remains wholly owned."
  }, {
    co: "Sierra Space",
    sym: "SIER",
    stage: "Filed",
    date: "Q3 2026",
    range: "—",
    raise: "~$2.5B",
    sector: "Stations",
    note: "Dream Chaser cargo contract extended through 2030."
  }, {
    co: "Axiom Space",
    sym: "AXSP",
    stage: "Filed",
    date: "Q4 2026",
    range: "—",
    raise: "~$1.8B",
    sector: "Stations",
    note: "Station module two docked; NASA award pending."
  }, {
    co: "Relativity",
    sym: "RLTY",
    stage: "Rumored",
    date: "2027",
    range: "—",
    raise: "—",
    sector: "Launch",
    note: "Terran R backlog reported at $2.9B."
  }, {
    co: "Firefly Aerospace",
    sym: "FFLY",
    stage: "Listed",
    date: "Aug 2025",
    range: "$45 open",
    raise: "$0.9B",
    sector: "Launch",
    note: "+62% since listing."
  }, {
    co: "Astranis",
    sym: "ASTR",
    stage: "Rumored",
    date: "2027",
    range: "—",
    raise: "—",
    sector: "Satellites",
    note: "MicroGEO constellation at 24 units."
  }];
  const NEWS = [{
    t: "SpaceX prices IPO at $412 ahead of June 18 listing",
    src: "Orbital Wire",
    time: "2h"
  }, {
    t: "Rocket Lab wins $515M constellation contract",
    src: "Launch Brief",
    time: "5h"
  }, {
    t: "AST SpaceMobile completes direct-to-cell test across EU",
    src: "SatDesk",
    time: "8h"
  }, {
    t: "NASA extends commercial station awards to Q4",
    src: "Orbital Wire",
    time: "1d"
  }, {
    t: "Intuitive Machines IM-4 mission window confirmed",
    src: "Lunar Ledger",
    time: "1d"
  }];
  const INDEX_SERIES = series(7, 120, 2480, 0.018, 0.0012);
  window.SpaceTerminalData = {
    STOCKS,
    IPOS,
    NEWS,
    INDEX_SERIES,
    series
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/data.js", error: String((e && e.message) || e) }); }

// ui_kits/terminal/icons.jsx
try { (() => {
// Space Terminal — Lucide icon adapter.
// Renders lucide icon data (window.lucide.icons) as inline SVG so
// stroke inherits currentColor. 1.5px stroke per brand spec.
function Icon({
  name,
  size = 16,
  strokeWidth = 1.5,
  style
}) {
  const lib = window.lucide && window.lucide.icons || {};
  const names = Array.isArray(name) ? name : [name];
  let node = null;
  for (const n of names) {
    if (lib[n]) {
      node = lib[n];
      break;
    }
  }
  if (!node) {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: strokeWidth,
      style: style,
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }));
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    "aria-hidden": "true"
  }, node.map(([tag, attrs], i) => React.createElement(tag, {
    ...attrs,
    key: i
  })));
}
Object.assign(window, {
  Icon
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/terminal/icons.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.Delta = __ds_scope.Delta;

__ds_ns.Sparkline = __ds_scope.Sparkline;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Segmented = __ds_scope.Segmented;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

})();
