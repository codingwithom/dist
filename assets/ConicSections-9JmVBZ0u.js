import { d as useAppContext, j as jsxRuntimeExports, B as Button } from "./index-B-oD7pg-.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { S as Slider } from "./slider-Dznfi-G_.js";
import { L as Label, S as Switch } from "./label-jwbPi5GA.js";
import { g as computeConicMetrics } from "./geometryEngine-CfO48x5P.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ce0JV_Ym.js";
import { a as ZoomIn, Z as ZoomOut } from "./zoom-out-CsaHWaiD.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./QuestionsPage-Dv4nn1D-.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-DCXlt-pz.js";
import "./trash-2-DPpOZQaQ.js";
import "./info-_X5RDrB7.js";
import "./ellipsis-vertical-Bt5hy-Hw.js";
import "./trophy-QxjYPWKZ.js";
import "./clock-BOjuIZDM.js";
import "./circle-check-C7vQuQIh.js";
import "./circle-x-Bqq_mBLz.js";
import "./arrow-right-BftF8izV.js";
import "./camera-Dlz8cdpA.js";
import "./star-B--U3WeX.js";
import "./minimize-2-DhxJM57b.js";
import "./OthersPage-l8WWOJUH.js";
import "./badge-CDi30gox.js";
import "./refresh-cw-Gv8iG4we.js";
import "./folder-open-CIi2awp0.js";
import "./download-CdJl1Q3D.js";
import "./waves-NCyqsU26.js";
function buildConicPath(m, orientation, h, k, toX, toY) {
  const isH = orientation === "horizontal";
  if (m.type === "circle" || m.type === "ellipse") {
    const pts = [];
    for (let i = 0; i <= 140; i++) {
      const t = i / 140 * Math.PI * 2;
      const x = h + (isH ? m.a * Math.cos(t) : m.b * Math.cos(t));
      const y = k + (isH ? m.b * Math.sin(t) : m.a * Math.sin(t));
      pts.push(`${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
    }
    return [pts.join(" ") + " Z"];
  }
  if (m.type === "parabola") {
    const pts = [];
    for (let i = -80; i <= 80; i++) {
      const t = i / 12;
      const x = isH ? h + m.a * t * t : h + 2 * m.a * t;
      const y = isH ? k + 2 * m.a * t : k + m.a * t * t;
      pts.push(`${i === -80 ? "M" : "L"}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
    }
    return [pts.join(" ")];
  }
  const b1 = [];
  const b2 = [];
  for (let i = -60; i <= 60; i++) {
    const t = i / 20;
    const u = m.a * Math.cosh(t);
    const v = m.b * Math.sinh(t);
    const p1x = h + (isH ? u : v);
    const p1y = k + (isH ? v : u);
    const p2x = h + (isH ? -u : v);
    const p2y = k + (isH ? v : -u);
    b1.push(`${i === -60 ? "M" : "L"}${toX(p1x).toFixed(1)},${toY(p1y).toFixed(1)}`);
    b2.push(`${i === -60 ? "M" : "L"}${toX(p2x).toFixed(1)},${toY(p2y).toFixed(1)}`);
  }
  return [b1.join(" "), b2.join(" ")];
}
function ConicSections(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const svgRef = reactExports.useRef(null);
  const [params, setParams] = reactExports.useState({
    type: "ellipse",
    a: 5,
    b: 4,
    e: 0.6,
    h: 0,
    k: 0,
    orientation: "horizontal"
  });
  const [compare, setCompare] = reactExports.useState(false);
  const [params2, setParams2] = reactExports.useState({
    type: "hyperbola",
    a: 3,
    b: 4,
    e: 1.5,
    h: 0,
    k: 0,
    orientation: "horizontal"
  });
  const [range, setRange] = reactExports.useState(11);
  const [showDirectrix, setShowDirectrix] = reactExports.useState(true);
  const [showLatus, setShowLatus] = reactExports.useState(true);
  const metrics = reactExports.useMemo(() => computeConicMetrics(params), [params]);
  const metrics2 = reactExports.useMemo(() => computeConicMetrics(params2), [params2]);
  const W = 720;
  const H = 460;
  const scale = Math.min(W, H) / (2 * range);
  const toX = (x) => W / 2 + x * scale;
  const toY = (y) => H / 2 - y * scale;
  const paths1 = buildConicPath(metrics, params.orientation, params.h, params.k, toX, toY);
  const paths2 = compare ? buildConicPath(metrics2, params2.orientation, params2.h, params2.k, toX, toY) : [];
  const selectType = (type) => {
    setParams((p) => ({
      ...p,
      type,
      e: type === "circle" ? 0 : type === "ellipse" ? 0.6 : type === "parabola" ? 1 : 1.5,
      a: type === "parabola" ? 2 : type === "hyperbola" ? 3 : 5
    }));
  };
  const reset = () => {
    setParams({ type: "ellipse", a: 5, b: 4, e: 0.6, h: 0, k: 0, orientation: "horizontal" });
    setCompare(false);
    setRange(11);
  };
  const renderControlSet = (p, setP, label) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: ["circle", "ellipse", "parabola", "hyperbola"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => setP((cur) => ({
          ...cur,
          type: t,
          e: t === "circle" ? 0 : t === "ellipse" ? 0.6 : t === "parabola" ? 1 : 1.5,
          a: t === "parabola" ? 2 : cur.a
        })),
        className: `px-2 py-1.5 rounded-lg text-xs font-bold capitalize border cursor-pointer transition-all ${p.type === t ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 text-foreground border-border/60"}`,
        children: t
      },
      t
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.type === "circle" ? "Radius r" : p.type === "parabola" ? "Focal param a" : "Semi-major a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.a.toFixed(1) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p.a], min: 0.5, max: 8, step: 0.1, onValueChange: ([v]) => setP((c) => ({ ...c, a: v })) })
    ] }),
    (p.type === "ellipse" || p.type === "hyperbola") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Eccentricity e" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.e.toFixed(2) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Slider,
        {
          value: [p.e],
          min: p.type === "ellipse" ? 0.05 : 1.05,
          max: p.type === "ellipse" ? 0.96 : 2.8,
          step: 0.01,
          onValueChange: ([v]) => setP((c) => ({ ...c, e: v }))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "h" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.h.toFixed(1) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p.h], min: -5, max: 5, step: 0.5, onValueChange: ([v]) => setP((c) => ({ ...c, h: v })) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "k" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.k.toFixed(1) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p.k], min: -5, max: 5, step: 0.5, onValueChange: ([v]) => setP((c) => ({ ...c, k: v })) })
      ] })
    ] }),
    p.type !== "circle" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: ["horizontal", "vertical"].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => setP((c) => ({ ...c, orientation: o })),
        className: `flex-1 py-1 rounded-lg text-xs font-bold capitalize border cursor-pointer ${p.orientation === o ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground"}`,
        children: o
      },
      o
    )) })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5 rounded-xl bg-primary/5 border border-primary/20 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-primary", children: "Quick Conic Morph" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1", children: ["circle", "ellipse", "parabola", "hyperbola"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => selectType(t),
              className: `py-1 rounded text-xs font-bold capitalize cursor-pointer ${params.type === t ? "bg-primary text-primary-foreground" : "bg-card text-foreground"}`,
              children: t
            },
            t
          )) })
        ] }),
        renderControlSet(params, setParams, "Primary Conic (Blue)"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 border-t border-border/60 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Directrices" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showDirectrix, onCheckedChange: setShowDirectrix })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Latus Rectum" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showLatus, onCheckedChange: setShowLatus })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-orange-500 font-semibold", children: "Compare 2nd Conic" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: compare, onCheckedChange: setCompare })
          ] })
        ] }),
        compare && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-3 border-t border-border/60", children: renderControlSet(params2, setParams2, "Comparison Conic (Orange)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu-inset space-y-1.5 font-mono text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-muted-foreground uppercase", children: "Equation & Properties" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-foreground break-words", children: metrics.equation }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "e = ",
            metrics.e.toFixed(3),
            " · a = ",
            metrics.a.toFixed(2),
            " · b = ",
            metrics.b.toFixed(2)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Latus Rectum = ",
            metrics.latusRectum.toFixed(2)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Focus: ",
            metrics.foci.map((f) => `(${f.x.toFixed(2)}, ${f.y.toFixed(2)})`).join(", ")
          ] }),
          metrics.directrices.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Directrix: ",
            metrics.directrices.map((d) => `${d.axis} = ${d.value.toFixed(2)}`).join(", ")
          ] }),
          metrics.constraintNote && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-primary pt-1", children: metrics.constraintNote })
        ] })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative lab-neu overflow-hidden shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 z-10 flex gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", size: "sm", className: "h-7 w-7 p-0", onClick: () => setRange((r) => Math.max(4, r - 2)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", size: "sm", className: "h-7 w-7 p-0", onClick: () => setRange((r) => Math.min(25, r + 2)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomOut, { className: "w-3.5 h-3.5" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            ref: svgRef,
            viewBox: `0 0 ${W} ${H}`,
            className: "w-full h-[460px] block",
            style: { background: isDark ? "#07131d" : "#f7fbff" },
            children: [
              Array.from({ length: Math.ceil(range * 2) + 1 }, (_, i) => i - Math.ceil(range)).map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: toX(g), y1: 0, x2: toX(g), y2: H, stroke: isDark ? "rgba(148,163,184,0.12)" : "rgba(14,116,144,0.12)", strokeWidth: g === 0 ? 1.8 : 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 0, y1: toY(g), x2: W, y2: toY(g), stroke: isDark ? "rgba(148,163,184,0.12)" : "rgba(14,116,144,0.12)", strokeWidth: g === 0 ? 1.8 : 1 })
              ] }, g)),
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 0, y1: toY(0), x2: W, y2: toY(0), stroke: isDark ? "#94a3b8" : "#334155", strokeWidth: 1.5 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: toX(0), y1: 0, x2: toX(0), y2: H, stroke: isDark ? "#94a3b8" : "#334155", strokeWidth: 1.5 }),
              showDirectrix && metrics.directrices.map(
                (d, i) => d.axis === "x" ? /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: toX(d.value), y1: 0, x2: toX(d.value), y2: H, stroke: "#10b981", strokeDasharray: "6 4", strokeWidth: 1.5 }, i) : /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 0, y1: toY(d.value), x2: W, y2: toY(d.value), stroke: "#10b981", strokeDasharray: "6 4", strokeWidth: 1.5 }, i)
              ),
              paths1.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, fill: "none", stroke: "#0ea5e9", strokeWidth: 2.8 }, i)),
              paths2.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, fill: "none", stroke: "#f97316", strokeWidth: 2.2, strokeDasharray: "6 3" }, `c2-${i}`)),
              showLatus && metrics.foci[0] && params.type !== "circle" && (() => {
                const f = metrics.foci[0];
                const half = metrics.latusRectum / 2;
                return params.orientation === "horizontal" ? /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: toX(f.x), y1: toY(f.y - half), x2: toX(f.x), y2: toY(f.y + half), stroke: "#a855f7", strokeWidth: 2 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: toX(f.x - half), y1: toY(f.y), x2: toX(f.x + half), y2: toY(f.y), stroke: "#a855f7", strokeWidth: 2 });
              })(),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: toX(params.h), cy: toY(params.k), r: 4.5, fill: "#eab308" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { x: toX(params.h) + 7, y: toY(params.k) - 7, fontSize: 11, fontWeight: "bold", fill: isDark ? "#fde047" : "#a16207", children: [
                params.type === "parabola" ? "V" : "C",
                "(",
                params.h,
                ",",
                params.k,
                ")"
              ] }),
              metrics.foci.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: toX(f.x), cy: toY(f.y), r: 5, fill: "#ef4444", stroke: "#fff", strokeWidth: 1.2 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { x: toX(f.x) + 7, y: toY(f.y) + 14, fontSize: 11, fontWeight: "bold", fill: "#ef4444", children: [
                  "F",
                  metrics.foci.length > 1 ? i + 1 : ""
                ] })
              ] }, `f-${i}`)),
              metrics.vertices.slice(0, 2).map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: toX(v.x), cy: toY(v.y), r: 3.5, fill: "#0ea5e9" }, `v-${i}`))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 border-t border-border/60 flex flex-wrap gap-4 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-red-500" }),
            " Focus (F)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-0.5 border-t-2 border-dashed border-emerald-500" }),
            " Directrix"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-0.5 bg-purple-500" }),
            " Latus Rectum"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-yellow-400" }),
            " Centre / Vertex"
          ] })
        ] })
      ] })
    }
  );
}
export {
  ConicSections as default
};
