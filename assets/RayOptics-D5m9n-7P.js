import { d as useAppContext, j as jsxRuntimeExports } from "./index--Tm2cokZ.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { S as Slider } from "./slider-DQmaP5pc.js";
import { L as Label, S as Switch } from "./label-ezsZD7eM.js";
import { a as computeOptics } from "./physicsEngine-Dq0skiwr.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-BYDkVa2D.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./QuestionsPage-CcpgvDhD.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-r3tpIcsS.js";
import "./trash-2-DeYloQFv.js";
import "./info-BhyW3RkB.js";
import "./ellipsis-vertical-CPKQcOmG.js";
import "./trophy-D1kJqVmV.js";
import "./clock-BKk4wB0N.js";
import "./circle-check-Borgi1zp.js";
import "./circle-x-ClvDYPTT.js";
import "./arrow-right-BUgauLIS.js";
import "./camera-Dzzxi_dL.js";
import "./star-DPh5xEPD.js";
import "./minimize-2-sKI_IQGL.js";
import "./OthersPage-DrZuKAYh.js";
import "./badge-C_PxDUTA.js";
import "./refresh-cw-B1CYC6iL.js";
import "./folder-open-BzcyrU8p.js";
import "./download-BSDs5muN.js";
import "./waves-B3ksWjpE.js";
const ELEMENTS = [
  { id: "concave_mirror", label: "Concave Mirror" },
  { id: "convex_mirror", label: "Convex Mirror" },
  { id: "convex_lens", label: "Convex Lens" },
  { id: "concave_lens", label: "Concave Lens" }
];
function RayOptics(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const svgRef = reactExports.useRef(null);
  const draggingRef = reactExports.useRef(false);
  const [element, setElement] = reactExports.useState("convex_lens");
  const [objectDist, setObjectDist] = reactExports.useState(24);
  const [focalLength, setFocalLength] = reactExports.useState(12);
  const [objectHeight, setObjectHeight] = reactExports.useState(5);
  const [showRays, setShowRays] = reactExports.useState(true);
  const [showLabels, setShowLabels] = reactExports.useState(true);
  const res = reactExports.useMemo(
    () => computeOptics({ element, objectDist, focalLength, objectHeight }),
    [element, objectDist, focalLength, objectHeight]
  );
  const W = 760;
  const H = 420;
  const cx = W / 2;
  const cy = H / 2;
  const pxPerCm = 8.5;
  const toX = (x) => cx + x * pxPerCm;
  const toY = (y) => cy - y * pxPerCm;
  const objX = toX(res.u);
  const objTopY = toY(objectHeight);
  const imgX = res.v !== null ? toX(res.v) : 0;
  const imgTopY = res.imageHeight !== null ? toY(res.imageHeight) : 0;
  const handlePointerMove = (e) => {
    if (!draggingRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const svgX = (e.clientX - rect.left) / rect.width * W;
    const cm = (cx - svgX) / pxPerCm;
    setObjectDist(Math.max(2, Math.min(40, Math.round(cm * 2) / 2)));
  };
  const reset = () => {
    setElement("convex_lens");
    setObjectDist(24);
    setFocalLength(12);
    setObjectHeight(5);
  };
  const renderRays = () => {
    if (!showRays) return null;
    const lines = [];
    const hitY = objTopY;
    const ray1Color = "#ef4444";
    const ray2Color = "#10b981";
    if (res.isMirror) {
      const fX = toX(res.f);
      lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: objX, y1: hitY, x2: cx, y2: hitY, stroke: ray1Color, strokeWidth: 2 }, "m1-in"));
      if (element === "concave_mirror") {
        const dx = fX - cx;
        const dy = cy - hitY;
        const ext = 25;
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: cx + dx * ext, y2: hitY + dy * ext, stroke: ray1Color, strokeWidth: 2 }, "m1-out"));
        if (res.nature === "virtual" && res.v !== null) {
          lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: imgX, y2: imgTopY, stroke: ray1Color, strokeDasharray: "5 4", strokeWidth: 1.6 }, "m1-virt"));
        }
      } else {
        const dx = cx - fX;
        const dy = hitY - cy;
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: cx + dx * 25, y2: hitY + dy * 25, stroke: ray1Color, strokeWidth: 2 }, "m1-out"));
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: fX, y2: cy, stroke: ray1Color, strokeDasharray: "5 4", strokeWidth: 1.6 }, "m1-virt"));
      }
      lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: objX, y1: hitY, x2: cx, y2: cy, stroke: ray2Color, strokeWidth: 2 }, "m2-in"));
      const r2dx = objX - cx;
      const r2dy = cy - hitY;
      lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: cy, x2: cx + r2dx * 6, y2: cy + r2dy * 6, stroke: ray2Color, strokeWidth: 2 }, "m2-out"));
      if (res.nature === "virtual" && res.v !== null) {
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: cy, x2: imgX, y2: imgTopY, stroke: ray2Color, strokeDasharray: "5 4", strokeWidth: 1.6 }, "m2-virt"));
      }
    } else {
      const fRightX = toX(Math.abs(res.f));
      const fLeftX = toX(-Math.abs(res.f));
      lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: objX, y1: hitY, x2: cx, y2: hitY, stroke: ray1Color, strokeWidth: 2 }, "l1-in"));
      if (element === "convex_lens") {
        const dx2 = fRightX - cx;
        const dy2 = cy - hitY;
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: cx + dx2 * 20, y2: hitY + dy2 * 20, stroke: ray1Color, strokeWidth: 2 }, "l1-out"));
        if (res.nature === "virtual" && res.v !== null) {
          lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: imgX, y2: imgTopY, stroke: ray1Color, strokeDasharray: "5 4", strokeWidth: 1.6 }, "l1-virt"));
        }
      } else {
        const dx2 = cx - fLeftX;
        const dy2 = hitY - cy;
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: cx + dx2 * 20, y2: hitY + dy2 * 20, stroke: ray1Color, strokeWidth: 2 }, "l1-out"));
        lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: cx, y1: hitY, x2: fLeftX, y2: cy, stroke: ray1Color, strokeDasharray: "5 4", strokeWidth: 1.6 }, "l1-virt"));
      }
      const dx = cx - objX;
      const dy = cy - hitY;
      lines.push(/* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: objX, y1: hitY, x2: cx + dx * 15, y2: cy + dy * 15, stroke: ray2Color, strokeWidth: 2 }, "l2-in"));
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("g", { children: lines });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: ELEMENTS.map((el) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setElement(el.id),
            className: `py-2 px-2 rounded-xl text-xs font-bold border cursor-pointer transition-all ${element === el.id ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60"}`,
            children: el.label
          },
          el.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Object Distance |u|" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                objectDist.toFixed(1),
                " cm"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [objectDist], min: 2, max: 40, step: 0.5, onValueChange: ([v]) => setObjectDist(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Focal Length |f|" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                focalLength.toFixed(1),
                " cm"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [focalLength], min: 4, max: 24, step: 0.5, onValueChange: ([v]) => setFocalLength(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Object Height h₀" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                objectHeight.toFixed(1),
                " cm"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [objectHeight], min: 2, max: 12, step: 0.5, onValueChange: ([v]) => setObjectHeight(v) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-2 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Principal Rays" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showRays, onCheckedChange: setShowRays })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "F / C / 2F Labels" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showLabels, onCheckedChange: setShowLabels })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu-inset space-y-1.5 font-mono text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-primary uppercase", children: "Cartesian Sign Convention" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            res.equationUsed,
            " · ",
            res.magnificationFormula
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "u = ",
            res.u.toFixed(2),
            " cm · f = ",
            res.f.toFixed(2),
            " cm"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "v = ",
            res.atInfinity ? "∞ (infinity)" : `${res.v.toFixed(2)} cm`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "m = ",
            res.atInfinity ? "∞" : res.m.toFixed(2),
            " · hᵢ = ",
            res.atInfinity ? "∞" : `${res.imageHeight.toFixed(2)} cm`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-1 flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded bg-primary/15 text-primary font-bold capitalize", children: res.nature.replace("_", " ") }),
            !res.atInfinity && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-300 font-bold capitalize", children: res.orientation }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-bold capitalize", children: res.size })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-sans text-muted-foreground pt-1", children: res.notes })
        ] })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu overflow-hidden shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 border-b border-border/60 text-xs text-muted-foreground flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Drag the blue object arrow horizontally to test cases" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: "Light flows Left → Right" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            ref: svgRef,
            viewBox: `0 0 ${W} ${H}`,
            className: "w-full h-[410px] block touch-none select-none",
            style: { background: isDark ? "#07131d" : "#f7fbff" },
            onPointerMove: handlePointerMove,
            onPointerUp: () => {
              draggingRef.current = false;
            },
            onPointerLeave: () => {
              draggingRef.current = false;
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: isDark ? "#64748b" : "#334155", strokeWidth: 1.5, strokeDasharray: "6 3" }),
              element === "concave_mirror" && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M ${cx - 18} ${cy - 135} Q ${cx + 22} ${cy} ${cx - 18} ${cy + 135}`, fill: "none", stroke: "#38bdf8", strokeWidth: 5 }),
              element === "convex_mirror" && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M ${cx + 18} ${cy - 135} Q ${cx - 22} ${cy} ${cx + 18} ${cy + 135}`, fill: "none", stroke: "#38bdf8", strokeWidth: 5 }),
              element === "convex_lens" && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M ${cx} ${cy - 135} Q ${cx + 28} ${cy} ${cx} ${cy + 135} Q ${cx - 28} ${cy} ${cx} ${cy - 135}`, fill: "rgba(56,189,248,0.22)", stroke: "#38bdf8", strokeWidth: 2.5 }),
              element === "concave_lens" && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M ${cx - 18} ${cy - 135} L ${cx + 18} ${cy - 135} Q ${cx + 2} ${cy} ${cx + 18} ${cy + 135} L ${cx - 18} ${cy + 135} Q ${cx - 2} ${cy} ${cx - 18} ${cy - 135}`, fill: "rgba(56,189,248,0.22)", stroke: "#38bdf8", strokeWidth: 2.5 }),
              showLabels && [-2, -1, 1, 2].map((mult) => {
                const x = toX(mult * focalLength);
                if (x < 20 || x > W - 20) return null;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy, r: 3.5, fill: "#eab308" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: x - 6, y: cy + 16, fontSize: 10, fontWeight: "bold", fill: isDark ? "#fde047" : "#a16207", children: Math.abs(mult) === 2 ? res.isMirror ? "C" : "2F" : "F" })
                ] }, mult);
              }),
              renderRays(),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "g",
                {
                  className: "cursor-ew-resize",
                  onPointerDown: (e) => {
                    e.target.setPointerCapture?.(e.pointerId);
                    draggingRef.current = true;
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: objX, y1: cy, x2: objX, y2: objTopY, stroke: "#0ea5e9", strokeWidth: 4 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: `${objX},${objTopY - 8} ${objX - 6},${objTopY + 4} ${objX + 6},${objTopY + 4}`, fill: "#0ea5e9" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: objX - 18, y: cy + 18, fontSize: 11, fontWeight: "bold", fill: "#0ea5e9", children: "Object" })
                  ]
                }
              ),
              !res.atInfinity && res.v !== null && res.imageHeight !== null && imgX > -60 && imgX < W + 60 && /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "line",
                  {
                    x1: imgX,
                    y1: cy,
                    x2: imgX,
                    y2: imgTopY,
                    stroke: res.nature === "real" ? "#f97316" : "#a855f7",
                    strokeWidth: 3.5,
                    strokeDasharray: res.nature === "virtual" ? "5 3" : void 0
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: imgX, cy: imgTopY, r: 4, fill: res.nature === "real" ? "#f97316" : "#a855f7" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: imgX - 16, y: res.imageHeight >= 0 ? imgTopY - 10 : imgTopY + 18, fontSize: 11, fontWeight: "bold", fill: res.nature === "real" ? "#f97316" : "#a855f7", children: "Image" })
              ] })
            ]
          }
        )
      ] })
    }
  );
}
export {
  RayOptics as default
};
