import { j as jsxRuntimeExports } from "./index-B-oD7pg-.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { S as Slider } from "./slider-Dznfi-G_.js";
import { L as Label, S as Switch } from "./label-jwbPi5GA.js";
import { a as computeCrystalMetrics } from "./chemistryEngine-B3GxxMya.js";
import { T as ThreeCanvas } from "./ThreeCanvas-ClZUMsir.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ce0JV_Ym.js";
import { L as LineBasicMaterial, B as BufferGeometry, V as Vector3, o as Line, c as Mesh, b as SphereGeometry, d as MeshStandardMaterial, j as OctahedronGeometry, t as TetrahedronGeometry } from "./three.module-BCPhYjFQ.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./OrbitControls-DUhGC7mi.js";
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
const C = 0.5;
const CORNERS = [
  [-C, -C, -C],
  [C, -C, -C],
  [C, C, -C],
  [-C, C, -C],
  [-C, -C, C],
  [C, -C, C],
  [C, C, C],
  [-C, C, C]
];
const CUBE_EDGES = [
  [[-C, -C, -C], [C, -C, -C]],
  [[C, -C, -C], [C, C, -C]],
  [[C, C, -C], [-C, C, -C]],
  [[-C, C, -C], [-C, -C, -C]],
  [[-C, -C, C], [C, -C, C]],
  [[C, -C, C], [C, C, C]],
  [[C, C, C], [-C, C, C]],
  [[-C, C, C], [-C, -C, C]],
  [[-C, -C, -C], [-C, -C, C]],
  [[C, -C, -C], [C, -C, C]],
  [[C, C, -C], [C, C, C]],
  [[-C, C, -C], [-C, C, C]]
];
const FACES = [
  [C, 0, 0],
  [-C, 0, 0],
  [0, C, 0],
  [0, -C, 0],
  [0, 0, C],
  [0, 0, -C]
];
const FCC_OCTA_VOIDS = [
  [0, 0, 0],
  [C, C, 0],
  [C, -C, 0],
  [-C, C, 0],
  [-C, -C, 0],
  [C, 0, C],
  [C, 0, -C],
  [-C, 0, C],
  [-C, 0, -C],
  [0, C, C],
  [0, C, -C],
  [0, -C, C],
  [0, -C, -C]
];
const FCC_TETRA_VOIDS = [
  [-0.25, -0.25, -0.25],
  [0.25, -0.25, -0.25],
  [0.25, 0.25, -0.25],
  [-0.25, 0.25, -0.25],
  [-0.25, -0.25, 0.25],
  [0.25, -0.25, 0.25],
  [0.25, 0.25, 0.25],
  [-0.25, 0.25, 0.25]
];
function buildHcp() {
  const a = 0.62;
  const c = a * Math.sqrt(8 / 3);
  const halfC = c / 2;
  const ring = (y) => Array.from({ length: 6 }, (_, i) => {
    const ang = i * Math.PI / 3;
    return [a * Math.cos(ang), y, a * Math.sin(ang)];
  });
  const bot = ring(-halfC);
  const top = ring(halfC);
  const mid = [0, 1, 2].map((i) => {
    const ang = i * 2 * Math.PI / 3 + Math.PI / 6;
    const r = a / Math.sqrt(3);
    return [r * Math.cos(ang), 0, r * Math.sin(ang)];
  });
  const atoms = [
    ...bot.map((pos) => ({ pos, role: "corner" })),
    ...top.map((pos) => ({ pos, role: "corner" })),
    { pos: [0, -halfC, 0], role: "face" },
    { pos: [0, halfC, 0], role: "face" },
    ...mid.map((pos) => ({ pos, role: "hcp-layer" }))
  ];
  const edges = [];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    edges.push([bot[i], bot[j]]);
    edges.push([top[i], top[j]]);
    edges.push([bot[i], top[i]]);
  }
  const octa = [0, 1, 2].map((i) => {
    const ang = i * 2 * Math.PI / 3 + Math.PI / 2;
    const r = a / Math.sqrt(3);
    return [r * Math.cos(ang), halfC * 0.5, r * Math.sin(ang)];
  });
  const tetra = [
    ...mid.map(([x, , z]) => [x, halfC * 0.72, z]),
    ...mid.map(([x, , z]) => [x, -halfC * 0.72, z])
  ];
  return { type: "HCP", atoms, octahedralVoids: octa, tetrahedralVoids: tetra, edges };
}
function getCrystalCoords(type) {
  if (type === "SC") {
    return {
      type: "SC",
      atoms: CORNERS.map((pos) => ({ pos, role: "corner" })),
      octahedralVoids: [],
      tetrahedralVoids: [],
      edges: CUBE_EDGES
    };
  }
  if (type === "BCC") {
    return {
      type: "BCC",
      atoms: [
        ...CORNERS.map((pos) => ({ pos, role: "corner" })),
        { pos: [0, 0, 0], role: "body" }
      ],
      octahedralVoids: [],
      tetrahedralVoids: [],
      edges: CUBE_EDGES
    };
  }
  if (type === "FCC") {
    return {
      type: "FCC",
      atoms: [
        ...CORNERS.map((pos) => ({ pos, role: "corner" })),
        ...FACES.map((pos) => ({ pos, role: "face" }))
      ],
      octahedralVoids: FCC_OCTA_VOIDS,
      tetrahedralVoids: FCC_TETRA_VOIDS,
      edges: CUBE_EDGES
    };
  }
  return buildHcp();
}
function CrystalLattice(props) {
  const [type, setType] = reactExports.useState("FCC");
  const [atomRadiusPm, setAtomRadiusPm] = reactExports.useState(145);
  const [visualRadius, setVisualRadius] = reactExports.useState(0.22);
  const [explode, setExplode] = reactExports.useState(0);
  const [sliceY, setSliceY] = reactExports.useState(1);
  const [opacity, setOpacity] = reactExports.useState(0.95);
  const [showOcta, setShowOcta] = reactExports.useState(false);
  const [showTetra, setShowTetra] = reactExports.useState(false);
  const [autoRotate, setAutoRotate] = reactExports.useState(true);
  const canvasRef = reactExports.useRef(null);
  const metrics = reactExports.useMemo(() => computeCrystalMetrics(type), [type]);
  const coords = reactExports.useMemo(() => getCrystalCoords(type), [type]);
  const computedEdge = metrics.edgeFromRadius(atomRadiusPm);
  const reset = () => {
    setType("FCC");
    setExplode(0);
    setSliceY(1);
    setVisualRadius(0.22);
    setOpacity(0.95);
    setShowOcta(false);
    setShowTetra(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      onExport: () => {
        if (!canvasRef.current) return;
        const a = document.createElement("a");
        a.href = canvasRef.current.toDataURL("image/png");
        a.download = `crystal-${type.toLowerCase()}.png`;
        a.click();
      },
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: ["SC", "BCC", "FCC", "HCP"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setType(t),
            className: `py-2 rounded-xl font-bold border cursor-pointer ${type === t ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60"}`,
            children: t
          },
          t
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Atom Display Radius" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: visualRadius.toFixed(2) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [visualRadius], min: 0.08, max: 0.36, step: 0.02, onValueChange: ([v]) => setVisualRadius(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Explode Unit Cell" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                Math.round(explode * 100),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [explode], min: 0, max: 1, step: 0.05, onValueChange: ([v]) => setExplode(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Slice Plane (y ≤)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: sliceY.toFixed(2) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [sliceY], min: -0.6, max: 1, step: 0.05, onValueChange: ([v]) => setSliceY(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Atom Opacity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                Math.round(opacity * 100),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [opacity], min: 0.25, max: 1, step: 0.05, onValueChange: ([v]) => setOpacity(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Real Atomic Radius r" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                atomRadiusPm,
                " pm"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [atomRadiusPm], min: 60, max: 260, step: 5, onValueChange: ([v]) => setAtomRadiusPm(v) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-2 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Auto-Rotate Scene" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: autoRotate, onCheckedChange: setAutoRotate })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-emerald-500 font-semibold", children: [
              "Octahedral Voids (",
              metrics.octahedralVoids,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showOcta, onCheckedChange: setShowOcta })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-rose-500 font-semibold", children: [
              "Tetrahedral Voids (",
              metrics.tetrahedralVoids,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showTetra, onCheckedChange: setShowTetra })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu-inset font-mono text-xs space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-sans font-bold text-primary", children: metrics.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Atoms/unit cell (Z): ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: metrics.atomsPerUnitCell })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Coordination Number: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: metrics.coordinationNumber })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Packing Efficiency: ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              metrics.packingEfficiencyPct.toFixed(2),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Empty Void Space: ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              metrics.voidFractionPct.toFixed(2),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Relation: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: metrics.radiusEdgeFormula })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "For r=",
            atomRadiusPm,
            " pm ⇒ a = ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              computedEdge.toFixed(1),
              " pm"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-sans text-xs text-muted-foreground pt-1", children: [
            "Examples: ",
            metrics.examples
          ] })
        ] })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ThreeCanvas,
          {
            canvasRefOut: canvasRef,
            cameraPosition: [2.1, 1.8, 2.5],
            className: "h-[460px] w-full",
            autoRotate,
            deps: [type, visualRadius, explode, sliceY, opacity, showOcta, showTetra],
            buildScene: ({ scene, isDark }) => {
              const scale = 1 + explode * 0.85;
              const lineMat = new LineBasicMaterial({ color: isDark ? 6583435 : 3359061 });
              coords.edges.forEach(([a, b]) => {
                const g = new BufferGeometry().setFromPoints([
                  new Vector3(a[0], a[1], a[2]),
                  new Vector3(b[0], b[1], b[2])
                ]);
                scene.add(new Line(g, lineMat));
              });
              const roleColors = {
                corner: 959977,
                body: 16347926,
                face: 1096065,
                "hcp-layer": 11032055
              };
              coords.atoms.forEach((a) => {
                if (a.pos[1] > sliceY) return;
                const m = new Mesh(
                  new SphereGeometry(visualRadius, 24, 24),
                  new MeshStandardMaterial({
                    color: roleColors[a.role],
                    transparent: opacity < 1,
                    opacity,
                    roughness: 0.25,
                    metalness: 0.2
                  })
                );
                m.position.set(a.pos[0] * scale, a.pos[1] * scale, a.pos[2] * scale);
                scene.add(m);
              });
              if (showOcta) {
                const octMat = new MeshStandardMaterial({ color: 1096065, transparent: true, opacity: 0.8 });
                coords.octahedralVoids.forEach((v) => {
                  if (v[1] > sliceY) return;
                  const m = new Mesh(new OctahedronGeometry(0.11), octMat);
                  m.position.set(v[0] * scale, v[1] * scale, v[2] * scale);
                  scene.add(m);
                });
              }
              if (showTetra) {
                const tetMat = new MeshStandardMaterial({ color: 16007006, transparent: true, opacity: 0.85 });
                coords.tetrahedralVoids.forEach((v) => {
                  if (v[1] > sliceY) return;
                  const m = new Mesh(new TetrahedronGeometry(0.1), tetMat);
                  m.position.set(v[0] * scale, v[1] * scale, v[2] * scale);
                  scene.add(m);
                });
              }
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 text-xs text-muted-foreground px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-sky-500" }),
            " Corner"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-orange-500" }),
            " Body Centre"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500" }),
            " Face Centre / Octa. Void"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500" }),
            " Tetra. Void"
          ] })
        ] })
      ] })
    }
  );
}
export {
  CrystalLattice as default
};
