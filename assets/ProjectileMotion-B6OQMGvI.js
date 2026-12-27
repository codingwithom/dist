import { c as createLucideIcon, d as useAppContext, j as jsxRuntimeExports, B as Button, P as Pause, f as Play } from "./index-GQEXMc7t.js";
import { b as reactExports, i as ResponsiveContainer, o as LineChart, k as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, q as ReferenceLine, p as Line } from "./vendor-charts-B5yj8cA-.js";
import { S as Slider } from "./slider-s5DUGTqX.js";
import { L as Label, S as Switch } from "./label-91gbwZWw.js";
import { c as computeProjectileMetrics, g as generateProjectileSeries, s as sampleProjectileAt } from "./physicsEngine-Dq0skiwr.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-CQmGR5bL.js";
import { R as RotateCcw } from "./zap-Dljz9syq.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./QuestionsPage-CeWRyIhS.js";
import "./vendor-math-DSzbeUdl.js";
import "./trash-2-Db0k6U40.js";
import "./info-C6YZlvhW.js";
import "./ellipsis-vertical-B-aM5YdP.js";
import "./trophy-BkesaDfZ.js";
import "./clock-C7oL8abt.js";
import "./circle-check-DGMqCM63.js";
import "./circle-x-t2X_CkDA.js";
import "./arrow-right-C9BrTNyX.js";
import "./camera-B2VH5XDw.js";
import "./star-CmlGIS6L.js";
import "./minimize-2-BQeGFa7E.js";
import "./OthersPage-BE7HEWZx.js";
import "./badge-CNly7FAW.js";
import "./refresh-cw-CCW9Y72x.js";
import "./folder-open-DBkz_lS7.js";
import "./download-CSBg_zzq.js";
import "./waves-BuEApS5P.js";
const __iconNode = [
  [
    "path",
    {
      d: "M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
      key: "1ystz2"
    }
  ],
  ["path", { d: "M3 4v16", key: "1ph11n" }]
];
const StepForward = createLucideIcon("step-forward", __iconNode);
const AXIS_LABELS = {
  x: "x(t) Position (m)",
  y: "y(t) Height (m)",
  vx: "vₓ(t) Vel. (m/s)",
  vy: "vᵧ(t) Vel. (m/s)",
  ax: "aₓ(t) Acc. (m/s²)",
  ay: "aᵧ(t) Acc. (m/s²)"
};
function ProjectileMotion(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const canvasRef = reactExports.useRef(null);
  const [p1, setP1] = reactExports.useState({ u: 25, angleDeg: 45, g: 9.8, h0: 0 });
  const [p2, setP2] = reactExports.useState({ u: 25, angleDeg: 60, g: 9.8, h0: 0 });
  const [compare, setCompare] = reactExports.useState(false);
  const [showTrajectory, setShowTrajectory] = reactExports.useState(true);
  const [showVectors, setShowVectors] = reactExports.useState(true);
  const [speed, setSpeed] = reactExports.useState(1);
  const [playing, setPlaying] = reactExports.useState(true);
  const [t, setT] = reactExports.useState(0);
  const [graphKeys, setGraphKeys] = reactExports.useState(["y", "vy", "ay"]);
  const m1 = reactExports.useMemo(() => computeProjectileMetrics(p1), [p1]);
  const m2 = reactExports.useMemo(() => computeProjectileMetrics(p2), [p2]);
  const maxT = compare ? Math.max(m1.timeOfFlight, m2.timeOfFlight) : m1.timeOfFlight;
  const series = reactExports.useMemo(() => generateProjectileSeries(p1, 50), [p1]);
  reactExports.useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1e3) * speed;
      last = now;
      setT((prev) => {
        const next = prev + dt;
        return next > maxT ? 0 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, maxT]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(240, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = isDark ? "#07131d" : "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    const maxR = Math.max(10, compare ? Math.max(m1.range, m2.range) : m1.range) * 1.12;
    const maxH = Math.max(10, compare ? Math.max(m1.maxHeight, m2.maxHeight) : m1.maxHeight) * 1.2;
    const padL = 44;
    const padB = 34;
    const padT = 22;
    const padR = 24;
    const scale = Math.min((w - padL - padR) / maxR, (h - padT - padB) / maxH);
    const toX = (x) => padL + x * scale;
    const toY = (y) => h - padB - y * scale;
    ctx.fillStyle = isDark ? "#132a1d" : "#bbf7d0";
    ctx.fillRect(0, toY(0), w, h - toY(0));
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(w, toY(0));
    ctx.stroke();
    if (p1.h0 > 0.1) {
      ctx.fillStyle = isDark ? "#334155" : "#94a3b8";
      ctx.fillRect(padL - 18, toY(p1.h0), 22, toY(0) - toY(p1.h0));
    }
    ctx.fillStyle = isDark ? "#94a3b8" : "#334155";
    ctx.font = "10px monospace";
    const stepX = maxR > 120 ? 30 : maxR > 60 ? 15 : 10;
    for (let x = 0; x <= maxR; x += stepX) {
      ctx.fillText(`${x}m`, toX(x) - 6, h - 10);
    }
    const drawTrajectory = (params, metrics, color, curT) => {
      if (showTrajectory) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const s2 = sampleProjectileAt(params, metrics.timeOfFlight * i / 80);
          if (i === 0) ctx.moveTo(toX(s2.x), toY(s2.y));
          else ctx.lineTo(toX(s2.x), toY(s2.y));
        }
        ctx.stroke();
        ctx.restore();
      }
      const clamped = Math.min(curT, metrics.timeOfFlight);
      for (let dt = 0; dt <= clamped; dt += Math.max(0.15, metrics.timeOfFlight / 18)) {
        const s2 = sampleProjectileAt(params, dt);
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(toX(s2.x), toY(s2.y), 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      const s = sampleProjectileAt(params, clamped);
      const px = toX(s.x);
      const py = toY(s.y);
      if (showVectors) {
        const vScale = 2;
        const arrow = (x1, y1, x2, y2, col, label) => {
          ctx.strokeStyle = col;
          ctx.fillStyle = col;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.font = "bold 10px monospace";
          ctx.fillText(label, x2 + 4, y2 - 4);
        };
        arrow(px, py, px + s.vx * vScale, py, "#0ea5e9", `vx=${s.vx.toFixed(1)}`);
        arrow(px, py, px, py - s.vy * vScale, "#a855f7", `vy=${s.vy.toFixed(1)}`);
        arrow(px, py, px + s.vx * vScale, py - s.vy * vScale, "#10b981", "v");
        arrow(px, py, px, py + params.g * 3.2, "#ef4444", "g");
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    if (compare) drawTrajectory(p2, m2, "#f97316", t);
    drawTrajectory(p1, m1, "#0ea5e9", t);
  }, [p1, p2, m1, m2, compare, t, showTrajectory, showVectors, isDark]);
  const curSample = sampleProjectileAt(p1, Math.min(t, m1.timeOfFlight));
  const reset = () => {
    setP1({ u: 25, angleDeg: 45, g: 9.8, h0: 0 });
    setP2({ u: 25, angleDeg: 60, g: 9.8, h0: 0 });
    setCompare(false);
    setT(0);
    setPlaying(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "flex-1 rounded-xl gap-1 h-8 text-xs", onClick: () => setPlaying((v) => !v), children: [
            playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5" }),
            playing ? "Pause" : "Play"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", className: "rounded-xl h-8 px-2.5", onClick: () => {
            setPlaying(false);
            setT((x) => Math.min(maxT, x + 0.1));
          }, title: "Single step +0.1s", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StepForward, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", className: "rounded-xl h-8 px-2.5", onClick: () => setT(0), title: "Restart", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3.5 h-3.5" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-sky-500", children: "Projectile 1 (Blue)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Initial Speed u" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                p1.u,
                " m/s"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p1.u], min: 5, max: 60, step: 1, onValueChange: ([v]) => setP1((c) => ({ ...c, u: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Launch Angle θ" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                p1.angleDeg,
                "°"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p1.angleDeg], min: 0, max: 89, step: 1, onValueChange: ([v]) => setP1((c) => ({ ...c, angleDeg: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Gravity g" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                p1.g.toFixed(1),
                " m/s²"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p1.g], min: 1.6, max: 25, step: 0.2, onValueChange: ([v]) => setP1((c) => ({ ...c, g: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Initial Height h₀" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                p1.h0,
                " m"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p1.h0], min: 0, max: 40, step: 1, onValueChange: ([v]) => setP1((c) => ({ ...c, h0: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Playback Speed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                speed.toFixed(1),
                "×"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [speed], min: 0.2, max: 2.5, step: 0.1, onValueChange: ([v]) => setSpeed(v) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-3 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Trajectory" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showTrajectory, onCheckedChange: setShowTrajectory })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Vectors" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showVectors, onCheckedChange: setShowVectors })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-orange-500 font-semibold", children: "Compare Projectile 2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: compare, onCheckedChange: setCompare })
          ] })
        ] }),
        compare && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-2.5 rounded-xl border border-orange-500/30 bg-orange-500/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-orange-500", children: "Projectile 2 (Orange)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Speed u₂" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                p2.u,
                " m/s"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p2.u], min: 5, max: 60, step: 1, onValueChange: ([v]) => setP2((c) => ({ ...c, u: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Angle θ₂" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                p2.angleDeg,
                "°"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [p2.angleDeg], min: 0, max: 89, step: 1, onValueChange: ([v]) => setP2((c) => ({ ...c, angleDeg: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-orange-600 dark:text-orange-300", children: [
            "R₂ = ",
            m2.range.toFixed(2),
            " m · H₂ = ",
            m2.maxHeight.toFixed(2),
            " m · T₂ = ",
            m2.timeOfFlight.toFixed(2),
            " s"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu-inset grid grid-cols-2 gap-2 font-mono text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground block text-xs", children: "Time of Flight" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              m1.timeOfFlight.toFixed(2),
              " s"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground block text-xs", children: "Max Height" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              m1.maxHeight.toFixed(2),
              " m"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground block text-xs", children: "Range R" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              m1.range.toFixed(2),
              " m"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground block text-xs", children: "Impact Speed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              m1.impactSpeed.toFixed(2),
              " m/s"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground block text-xs", children: "Current t" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              curSample.t.toFixed(2),
              " s"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground block text-xs", children: "Current (x,y)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              "(",
              curSample.x.toFixed(1),
              ", ",
              curSample.y.toFixed(1),
              ")"
            ] })
          ] })
        ] })
      ] }),
      bottomExtra: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: graphKeys.map((gk, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-foreground", children: [
            "Graph ",
            idx + 1
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: gk,
              onChange: (e) => {
                const next = [...graphKeys];
                next[idx] = e.target.value;
                setGraphKeys(next);
              },
              className: "text-xs rounded-lg border border-border bg-background px-2 py-1 text-foreground",
              children: Object.keys(AXIS_LABELS).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: k, children: AXIS_LABELS[k] }, k))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-36", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: series.map((s) => ({ t: Number(s.t.toFixed(2)), val: Number(s[gk].toFixed(2)) })), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", strokeOpacity: 0.2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "t", tick: { fontSize: 10 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 10 }, width: 36 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: { fontSize: 11 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceLine, { x: Number(curSample.t.toFixed(2)), stroke: "#f59e0b", strokeDasharray: "3 3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "val", stroke: idx === 0 ? "#0ea5e9" : idx === 1 ? "#a855f7" : "#ef4444", dot: false, strokeWidth: 2, isAnimationActive: false })
        ] }) }) })
      ] }, idx)) }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lab-neu overflow-hidden shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "w-full h-[380px] block" }) })
    }
  );
}
export {
  ProjectileMotion as default
};
