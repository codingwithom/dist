import { c as createLucideIcon, d as useAppContext, j as jsxRuntimeExports, I as Input, B as Button } from "./index-B-oD7pg-.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { L as Label, S as Switch } from "./label-jwbPi5GA.js";
import { d as solveCircuitGraph } from "./physicsEngine-Dq0skiwr.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ce0JV_Ym.js";
import { T as Trash2 } from "./trash-2-DPpOZQaQ.js";
import { P as Plus } from "./plus-BvUztuNi.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./QuestionsPage-Dv4nn1D-.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-DCXlt-pz.js";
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
const __iconNode$1 = [
  ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleLeft = createLucideIcon("toggle-left", __iconNode$1);
const __iconNode = [
  ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleRight = createLucideIcon("toggle-right", __iconNode);
const PRESETS = {
  series: {
    label: "Series R + Switch",
    items: [
      { id: "V1", type: "battery", nodeA: "n1", nodeB: "n0", value: 12, label: "Battery" },
      { id: "S1", type: "switch", nodeA: "n1", nodeB: "n2", value: 0, closed: true, label: "Switch" },
      { id: "R1", type: "resistor", nodeA: "n2", nodeB: "n3", value: 4, label: "R1" },
      { id: "R2", type: "resistor", nodeA: "n3", nodeB: "n0", value: 2, label: "R2" }
    ]
  },
  parallel: {
    label: "Parallel R || R + C",
    items: [
      { id: "V1", type: "battery", nodeA: "n1", nodeB: "n0", value: 12, label: "Battery" },
      { id: "R1", type: "resistor", nodeA: "n1", nodeB: "n0", value: 6, label: "R1" },
      { id: "R2", type: "resistor", nodeA: "n1", nodeB: "n0", value: 3, label: "R2" },
      { id: "C1", type: "capacitor", nodeA: "n1", nodeB: "n0", value: 10, label: "C1" }
    ]
  },
  mixed: {
    label: "Mixed RC Network",
    items: [
      { id: "V1", type: "battery", nodeA: "n1", nodeB: "n0", value: 18, label: "Battery" },
      { id: "A1", type: "ammeter", nodeA: "n1", nodeB: "n2", value: 0, label: "Ammeter" },
      { id: "R1", type: "resistor", nodeA: "n2", nodeB: "n3", value: 3, label: "R1" },
      { id: "R2", type: "resistor", nodeA: "n3", nodeB: "n0", value: 6, label: "R2" },
      { id: "R3", type: "resistor", nodeA: "n3", nodeB: "n0", value: 12, label: "R3" },
      { id: "C1", type: "capacitor", nodeA: "n3", nodeB: "n0", value: 20, label: "C1" },
      { id: "VM1", type: "voltmeter", nodeA: "n3", nodeB: "n0", value: 0, label: "Voltmeter" }
    ]
  }
};
const COMP_COLORS = {
  battery: "#eab308",
  resistor: "#f97316",
  capacitor: "#06b6d4",
  switch: "#10b981",
  wire: "#94a3b8",
  ammeter: "#a855f7",
  voltmeter: "#3b82f6"
};
const UNIT_OF = {
  battery: "V",
  resistor: "Ω",
  capacitor: "µF",
  switch: "",
  wire: "",
  ammeter: "A",
  voltmeter: "V"
};
function CircuitBuilder(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const [items, setItems] = reactExports.useState(PRESETS.parallel.items);
  const [electronFlow, setElectronFlow] = reactExports.useState(false);
  const [newType, setNewType] = reactExports.useState("resistor");
  const [newNodeA, setNewNodeA] = reactExports.useState("n1");
  const [newNodeB, setNewNodeB] = reactExports.useState("n0");
  const [newValue, setNewValue] = reactExports.useState(10);
  const solved = reactExports.useMemo(() => solveCircuitGraph(items), [items]);
  const nodes = reactExports.useMemo(() => {
    const s = /* @__PURE__ */ new Set(["n0", "n1", "n2", "n3"]);
    items.forEach((c) => {
      s.add(c.nodeA);
      s.add(c.nodeB);
    });
    return Array.from(s).sort();
  }, [items]);
  const W = 740;
  const H = 390;
  const nodePos = reactExports.useMemo(() => {
    const map = {};
    nodes.forEach((n, i) => {
      const ang = i / nodes.length * Math.PI * 2 - Math.PI / 2;
      map[n] = { x: W / 2 + Math.cos(ang) * 230, y: H / 2 + Math.sin(ang) * 125 };
    });
    return map;
  }, [nodes]);
  const addComponent = () => {
    if (newNodeA === newNodeB) return;
    const prefix = newType === "battery" ? "V" : newType === "resistor" ? "R" : newType === "capacitor" ? "C" : newType === "switch" ? "S" : newType === "ammeter" ? "A" : newType === "voltmeter" ? "VM" : "W";
    const id = `${prefix}${Date.now().toString().slice(-3)}`;
    setItems((prev) => [
      ...prev,
      { id, type: newType, nodeA: newNodeA, nodeB: newNodeB, value: newValue, closed: true, label: id }
    ]);
  };
  const reset = () => setItems(PRESETS.parallel.items);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground block", children: "Load Circuit Preset" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-1.5", children: Object.entries(PRESETS).map(([k, p]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setItems(p.items), className: "text-left px-3 py-1.5 rounded-xl border border-border/70 bg-muted/40 hover:border-primary/50 font-semibold cursor-pointer transition-all", children: p.label }, k)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Electron Flow (vs Conventional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: electronFlow, onCheckedChange: setElectronFlow })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl border border-border/70 bg-muted/20 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: "Add Component to Node Graph" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: newType, onChange: (e) => setNewType(e.target.value), className: "w-full h-8 rounded-lg border border-border bg-background px-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "resistor", children: "Resistor (Ω)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "capacitor", children: "Capacitor (µF)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "battery", children: "Battery (V)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "switch", children: "Switch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "wire", children: "Connecting Wire" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "ammeter", children: "Ammeter" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "voltmeter", children: "Voltmeter" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: newNodeA, onChange: (e) => setNewNodeA(e.target.value), placeholder: "n1", className: "h-8 text-xs font-mono" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: newNodeB, onChange: (e) => setNewNodeB(e.target.value), placeholder: "n0", className: "h-8 text-xs font-mono" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", value: newValue, onChange: (e) => setNewValue(Number(e.target.value)), className: "h-8 text-xs font-mono", disabled: newType === "switch" || newType === "wire" || newType === "ammeter" || newType === "voltmeter" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "w-full h-8 rounded-xl gap-1", onClick: addComponent, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
            " Connect Component"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu-inset font-mono text-xs space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-primary uppercase", children: "MNA Solver Results" }),
          !solved.ok ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-500 font-sans", children: solved.error }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Source Voltage V = ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                solved.totalVoltage.toFixed(2),
                " V"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Total Current I = ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                solved.totalCurrent.toFixed(3),
                " A"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "R_eq = ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: solved.equivalentResistance !== null ? `${solved.equivalentResistance.toFixed(3)} Ω` : "∞ (open)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Total Power P = ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                solved.totalPower.toFixed(2),
                " W"
              ] })
            ] }),
            solved.totalCapacitanceMicroF !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Total Q/V (C_eff) = ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                solved.totalCapacitanceMicroF.toFixed(2),
                " µF"
              ] })
            ] })
          ] })
        ] })
      ] }),
      bottomExtra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu p-4 space-y-2 overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-foreground", children: "Component Values & Live Branch Readouts" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "text-left text-muted-foreground border-b border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "Nodes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "Value" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "ΔV (V)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "I (A)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5 pr-2", children: "P / Q / U" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1.5" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.map((c) => {
            const r = solved.components[c.id];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 font-bold", style: { color: COMP_COLORS[c.type] }, children: c.id }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 capitalize font-sans", children: c.type }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-1.5 pr-2", children: [
                c.nodeA,
                "→",
                c.nodeB
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2", children: c.type === "switch" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => setItems((prev) => prev.map((x) => x.id === c.id ? { ...x, closed: !x.closed } : x)),
                  className: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-muted cursor-pointer",
                  children: [
                    c.closed ? /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRight, { className: "w-4 h-4 text-emerald-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLeft, { className: "w-4 h-4 text-muted-foreground" }),
                    c.closed ? "Closed" : "Open"
                  ]
                }
              ) : UNIT_OF[c.type] && c.type !== "ammeter" && c.type !== "voltmeter" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    value: c.value,
                    onChange: (e) => setItems((prev) => prev.map((x) => x.id === c.id ? { ...x, value: Number(e.target.value) } : x)),
                    className: "h-6 w-16 text-xs px-1"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: UNIT_OF[c.type] })
              ] }) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2", children: r ? r.voltageDrop.toFixed(2) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2", children: r ? r.current.toFixed(3) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-2 text-xs", children: c.type === "capacitor" && r?.chargeMicroC !== void 0 ? `Q=${r.chargeMicroC.toFixed(1)}µC · U=${r.energyMicroJ.toFixed(1)}µJ` : r ? `${r.power.toFixed(2)} W` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setItems((prev) => prev.filter((x) => x.id !== c.id)), className: "text-muted-foreground hover:text-red-500 p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }) }) })
            ] }, c.id);
          }) })
        ] })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu overflow-hidden shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 border-b border-border/60 flex items-center justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Node-Connectivity Schematic Graph (",
            electronFlow ? "Electron Flow (− → +)" : "Conventional Current (+ → −)",
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
            "Ground: ",
            items.find((i) => i.type === "battery")?.nodeB ?? "n0",
            " (0.00 V)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: `0 0 ${W} ${H}`, className: "w-full h-[380px] block", style: { background: isDark ? "#07131d" : "#f7fbff" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("marker", { id: "curr-arrow", viewBox: "0 0 10 10", refX: "7", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: electronFlow ? "#38bdf8" : "#f59e0b" }) }) }),
          items.map((c, idx) => {
            const pA = nodePos[c.nodeA];
            const pB = nodePos[c.nodeB];
            if (!pA || !pB) return null;
            const samePair = items.filter((x) => x.nodeA === c.nodeA && x.nodeB === c.nodeB || x.nodeA === c.nodeB && x.nodeB === c.nodeA);
            const pairIdx = samePair.findIndex((x) => x.id === c.id);
            const offset = (pairIdx - (samePair.length - 1) / 2) * 52;
            const mx = (pA.x + pB.x) / 2;
            const my = (pA.y + pB.y) / 2;
            const dx = pB.x - pA.x;
            const dy = pB.y - pA.y;
            const len = Math.max(1, Math.hypot(dx, dy));
            const nx = -dy / len;
            const ny = dx / len;
            const cx = mx + nx * offset;
            const cy = my + ny * offset;
            const r = solved.components[c.id];
            const flowing = r && Math.abs(r.current) > 1e-4;
            const forward = r ? electronFlow ? r.current < 0 : r.current > 0 : true;
            const pathD = forward ? `M ${pA.x} ${pA.y} Q ${cx} ${cy} ${pB.x} ${pB.y}` : `M ${pB.x} ${pB.y} Q ${cx} ${cy} ${pA.x} ${pA.y}`;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: `M ${pA.x} ${pA.y} Q ${cx} ${cy} ${pB.x} ${pB.y}`,
                  fill: "none",
                  stroke: COMP_COLORS[c.type],
                  strokeWidth: flowing ? 3 : 2,
                  strokeDasharray: c.type === "switch" && !c.closed ? "6 6" : void 0
                }
              ),
              flowing && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: pathD, fill: "none", stroke: electronFlow ? "#38bdf8" : "#f59e0b", strokeWidth: 1.5, strokeDasharray: "4 14", markerMid: "url(#curr-arrow)", opacity: 0.85 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { transform: `translate(${(mx + cx) / 2}, ${(my + cy) / 2})`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: -34, y: -13, width: 68, height: 26, rx: 7, fill: isDark ? "#0f172a" : "#ffffff", stroke: COMP_COLORS[c.type], strokeWidth: 1.5 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { textAnchor: "middle", y: -1, fontSize: 10, fontWeight: "bold", fill: COMP_COLORS[c.type], children: [
                  c.id,
                  c.type === "switch" ? c.closed ? " ON" : " OFF" : UNIT_OF[c.type] && c.type !== "ammeter" && c.type !== "voltmeter" ? ` ${c.value}${UNIT_OF[c.type]}` : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("text", { textAnchor: "middle", y: 10, fontSize: 8.5, fill: isDark ? "#cbd5e1" : "#334155", fontFamily: "monospace", children: r ? c.type === "voltmeter" ? `${Math.abs(r.voltageDrop).toFixed(1)}V` : `${Math.abs(r.current).toFixed(2)}A` : "" })
              ] })
            ] }, `${c.id}-${idx}`);
          }),
          nodes.map((n) => {
            const p = nodePos[n];
            const v = solved.nodeVoltages[n];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: p.x, cy: p.y, r: 16, fill: isDark ? "#0f172a" : "#ffffff", stroke: "#0ea5e9", strokeWidth: 2.5 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: p.x, y: p.y + 3, textAnchor: "middle", fontSize: 11, fontWeight: "bold", fill: isDark ? "#e2e8f0" : "#0f172a", children: n }),
              v !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { x: p.x, y: p.y + 30, textAnchor: "middle", fontSize: 10, fontFamily: "monospace", fill: "#10b981", children: [
                v.toFixed(2),
                "V"
              ] })
            ] }, n);
          })
        ] })
      ] })
    }
  );
}
export {
  CircuitBuilder as default
};
