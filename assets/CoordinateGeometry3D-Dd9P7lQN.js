import { j as jsxRuntimeExports, I as Input } from "./index-CD1F3kke.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { L as Label, S as Switch } from "./label-DzkfdOD0.js";
import { p as parseSymmetricLine, a as parsePlaneString, b as analyzeLineLine, c as analyzePlanePlane, d as analyzeLinePlane, f as fmtNum, e as fmtVec } from "./geometryEngine-CfO48x5P.js";
import { T as ThreeCanvas } from "./ThreeCanvas-Bq4OnIS7.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-DqGBT1aO.js";
import { r as GridHelper, s as AxesHelper, V as Vector3, o as Line, B as BufferGeometry, L as LineBasicMaterial, c as Mesh, b as SphereGeometry, d as MeshStandardMaterial, n as ArrowHelper, p as PlaneGeometry, q as DoubleSide, l as LineSegments, E as EdgesGeometry } from "./three.module-BCPhYjFQ.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./OrbitControls-DUhGC7mi.js";
import "./QuestionsPage-CYNvXBNw.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-CkmGnxSu.js";
import "./trash-2-CbEXPnxn.js";
import "./info-DbHu5QEv.js";
import "./ellipsis-vertical-DSramu2_.js";
import "./trophy-DBy0tOe1.js";
import "./clock-B8Dbx8E0.js";
import "./circle-check-BtFfOM_G.js";
import "./circle-x-BSK5b5mv.js";
import "./arrow-right-Be46l8bH.js";
import "./camera-BSbI_5N2.js";
import "./star-MuvXhCN_.js";
import "./minimize-2-GupfeEXc.js";
import "./OthersPage-DRRr9fGv.js";
import "./badge-BwUfa6BW.js";
import "./refresh-cw-BJJYIm5_.js";
import "./folder-open-BgJZSuEZ.js";
import "./download-Dp01-M49.js";
import "./waves-BLlbhuMm.js";
function addLineMesh(scene, line, color, length = 12, showDirArrow = true) {
  const dir = new Vector3(line.dir.x, line.dir.y, line.dir.z);
  if (dir.lengthSq() < 1e-9) return;
  dir.normalize();
  const p = new Vector3(line.point.x, line.point.y, line.point.z);
  const start = p.clone().addScaledVector(dir, -length / 2);
  const end = p.clone().addScaledVector(dir, length / 2);
  const geo = new BufferGeometry().setFromPoints([start, end]);
  const mat = new LineBasicMaterial({ color });
  scene.add(new Line(geo, mat));
  const ptMesh = new Mesh(
    new SphereGeometry(0.14, 16, 16),
    new MeshStandardMaterial({ color })
  );
  ptMesh.position.copy(p);
  scene.add(ptMesh);
  if (showDirArrow) {
    scene.add(new ArrowHelper(dir, p, 1.8, color, 0.35, 0.2));
  }
}
function addPlaneMesh(scene, plane, color, showNormal = true) {
  const n = new Vector3(plane.a, plane.b, plane.c);
  if (n.lengthSq() < 1e-9) return;
  const nLen = n.length();
  const nUnit = n.clone().divideScalar(nLen);
  const center = nUnit.clone().multiplyScalar(-plane.d / nLen);
  const geo = new PlaneGeometry(8, 8);
  const mat = new MeshStandardMaterial({
    color,
    transparent: true,
    opacity: 0.35,
    side: DoubleSide,
    depthWrite: false
  });
  const mesh = new Mesh(geo, mat);
  mesh.position.copy(center);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), nUnit);
  scene.add(mesh);
  const edges = new LineSegments(
    new EdgesGeometry(geo),
    new LineBasicMaterial({ color, transparent: true, opacity: 0.75 })
  );
  edges.position.copy(mesh.position);
  edges.quaternion.copy(mesh.quaternion);
  scene.add(edges);
  if (showNormal) {
    scene.add(new ArrowHelper(nUnit, center, 2, color, 0.35, 0.2));
  }
}
function CoordinateGeometry3D(props) {
  const canvasRef = reactExports.useRef(null);
  const [mode, setMode] = reactExports.useState("line-line");
  const [line1Str, setLine1Str] = reactExports.useState("x/1 = y/0.001 = z/0.001");
  const [line2Str, setLine2Str] = reactExports.useState("x/0.001 = y/1 = (z-3)/0.001");
  const [plane1Str, setPlane1Str] = reactExports.useState("2x - y + 2z - 3 = 0");
  const [plane2Str, setPlane2Str] = reactExports.useState("4x - 2y + 4z + 6 = 0");
  const [usePresetMode, setUsePresetMode] = reactExports.useState(true);
  const [l1, setL1] = reactExports.useState({ point: { x: 0, y: 0, z: 0 }, dir: { x: 1, y: 0, z: 0 } });
  const [l2, setL2] = reactExports.useState({ point: { x: 0, y: 0, z: 4 }, dir: { x: 0, y: 1, z: 0 } });
  const [showGrid, setShowGrid] = reactExports.useState(true);
  const [showVectors, setShowVectors] = reactExports.useState(true);
  const [color1, setColor1] = reactExports.useState("#0ea5e9");
  const [color2, setColor2] = reactExports.useState("#f97316");
  const parsedL1 = reactExports.useMemo(() => usePresetMode ? { ok: true, line: l1 } : parseSymmetricLine(line1Str), [usePresetMode, l1, line1Str]);
  const parsedL2 = reactExports.useMemo(() => usePresetMode ? { ok: true, line: l2 } : parseSymmetricLine(line2Str), [usePresetMode, l2, line2Str]);
  const parsedP1 = reactExports.useMemo(() => parsePlaneString(plane1Str), [plane1Str]);
  const parsedP2 = reactExports.useMemo(() => parsePlaneString(plane2Str), [plane2Str]);
  const analysis = reactExports.useMemo(() => {
    if (mode === "line-line") {
      if (!parsedL1.ok) return { error: `L₁: ${parsedL1.error}` };
      if (!parsedL2.ok) return { error: `L₂: ${parsedL2.error}` };
      return { kind: "line-line", data: analyzeLineLine(parsedL1.line, parsedL2.line) };
    }
    if (mode === "plane-plane") {
      if (!parsedP1.ok) return { error: `P₁: ${parsedP1.error}` };
      if (!parsedP2.ok) return { error: `P₂: ${parsedP2.error}` };
      return { kind: "plane-plane", data: analyzePlanePlane(parsedP1.plane, parsedP2.plane) };
    }
    if (!parsedL1.ok) return { error: `Line: ${parsedL1.error}` };
    if (!parsedP1.ok) return { error: `Plane: ${parsedP1.error}` };
    return { kind: "line-plane", data: analyzeLinePlane(parsedL1.line, parsedP1.plane) };
  }, [mode, parsedL1, parsedL2, parsedP1, parsedP2]);
  const reset = () => {
    setMode("line-line");
    setUsePresetMode(true);
    setL1({ point: { x: 0, y: 0, z: 0 }, dir: { x: 1, y: 0, z: 0 } });
    setL2({ point: { x: 0, y: 0, z: 4 }, dir: { x: 0, y: 1, z: 0 } });
    setPlane1Str("2x - y + 2z - 3 = 0");
    setPlane2Str("4x - 2y + 4z + 6 = 0");
  };
  const handleExport = () => {
    if (!canvasRef.current) return;
    const a = document.createElement("a");
    a.href = canvasRef.current.toDataURL("image/png");
    a.download = "3d-coordinate-geometry.png";
    a.click();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      onExport: handleExport,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: [
          { id: "line-line", label: "Line–Line" },
          { id: "plane-plane", label: "Plane–Plane" },
          { id: "line-plane", label: "Line–Plane" }
        ].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMode(m.id),
            className: `py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${mode === m.id ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60"}`,
            children: m.label
          },
          m.id
        )) }),
        (mode === "line-line" || mode === "line-plane") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-2.5 rounded-xl border border-border/60 bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", style: { color: color1 }, children: "Line 1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: color1, onChange: (e) => setColor1(e.target.value), className: "w-5 h-5 rounded cursor-pointer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => setUsePresetMode((v) => !v),
                  className: "text-xs underline text-primary cursor-pointer",
                  children: usePresetMode ? "Use Eq. Text" : "Use Vectors"
                }
              )
            ] })
          ] }),
          usePresetMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Point p₁ (x, y, z)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: ["x", "y", "z"].map((axis) => /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", step: "0.5", value: l1.point[axis], onChange: (e) => setL1((c) => ({ ...c, point: { ...c.point, [axis]: Number(e.target.value) } })), className: "h-8 text-xs font-mono" }, axis)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Direction d₁ (a, b, c)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: ["x", "y", "z"].map((axis) => /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", step: "0.5", value: l1.dir[axis], onChange: (e) => setL1((c) => ({ ...c, dir: { ...c.dir, [axis]: Number(e.target.value) } })), className: "h-8 text-xs font-mono" }, axis)) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: line1Str, onChange: (e) => setLine1Str(e.target.value), className: "h-8 text-xs font-mono", placeholder: "(x-1)/2 = (y+3)/-1 = z/4" })
        ] }),
        mode === "line-line" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-2.5 rounded-xl border border-border/60 bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", style: { color: color2 }, children: "Line 2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: color2, onChange: (e) => setColor2(e.target.value), className: "w-5 h-5 rounded cursor-pointer" })
          ] }),
          usePresetMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Point p₂ (x, y, z)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: ["x", "y", "z"].map((axis) => /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", step: "0.5", value: l2.point[axis], onChange: (e) => setL2((c) => ({ ...c, point: { ...c.point, [axis]: Number(e.target.value) } })), className: "h-8 text-xs font-mono" }, axis)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Direction d₂ (a, b, c)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: ["x", "y", "z"].map((axis) => /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", step: "0.5", value: l2.dir[axis], onChange: (e) => setL2((c) => ({ ...c, dir: { ...c.dir, [axis]: Number(e.target.value) } })), className: "h-8 text-xs font-mono" }, axis)) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: line2Str, onChange: (e) => setLine2Str(e.target.value), className: "h-8 text-xs font-mono", placeholder: "(x)/1 = (y)/2 = (z-3)/-1" })
        ] }),
        (mode === "plane-plane" || mode === "line-plane") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 p-2.5 rounded-xl border border-border/60 bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-bold", style: { color: color1 }, children: "Plane 1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: color1, onChange: (e) => setColor1(e.target.value), className: "w-5 h-5 rounded cursor-pointer" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: plane1Str, onChange: (e) => setPlane1Str(e.target.value), className: "h-8 text-xs font-mono", placeholder: "2x - y + 2z - 3 = 0" })
        ] }),
        mode === "plane-plane" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 p-2.5 rounded-xl border border-border/60 bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-bold", style: { color: color2 }, children: "Plane 2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: color2, onChange: (e) => setColor2(e.target.value), className: "w-5 h-5 rounded cursor-pointer" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: plane2Str, onChange: (e) => setPlane2Str(e.target.value), className: "h-8 text-xs font-mono", placeholder: "4x - 2y + 4z + 6 = 0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Coordinate Grid" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showGrid, onCheckedChange: setShowGrid })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Direction / Normal Vectors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showVectors, onCheckedChange: setShowVectors })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 lab-neu-inset space-y-2 font-mono text-xs", children: "error" in analysis && analysis.error ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-500", children: analysis.error }) : analysis.data && !analysis.data.valid ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-500", children: analysis.data.error }) : analysis.kind === "line-line" && analysis.data.valid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-primary capitalize", children: [
            "Relation: ",
            analysis.data.relation,
            " ",
            analysis.data.isPerpendicular ? "· Perpendicular" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Angle θ = ",
            fmtNum(analysis.data.angleDeg),
            "°"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Shortest Distance = ",
            fmtNum(analysis.data.shortestDistance)
          ] }),
          analysis.data.intersection && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Intersection: ",
            fmtVec(analysis.data.intersection)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1 border-t border-border/50 space-y-1 text-xs text-muted-foreground", children: analysis.data.steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: s }, i)) })
        ] }) : analysis.kind === "plane-plane" && analysis.data.valid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-primary capitalize", children: [
            "Relation: ",
            analysis.data.relation,
            " ",
            analysis.data.isPerpendicular ? "· Perpendicular" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Angle θ = ",
            fmtNum(analysis.data.angleDeg),
            "°"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Distance = ",
            fmtNum(analysis.data.distance)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1 border-t border-border/50 space-y-1 text-xs text-muted-foreground", children: analysis.data.steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: s }, i)) })
        ] }) : analysis.kind === "line-plane" && analysis.data.valid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-primary capitalize", children: [
            "Relation: ",
            analysis.data.relation.replace(/_/g, " "),
            " ",
            analysis.data.isPerpendicular ? "· Perpendicular" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Angle θ = ",
            fmtNum(analysis.data.angleDeg),
            "°"
          ] }),
          analysis.data.intersection && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Intersection: ",
            fmtVec(analysis.data.intersection)
          ] }),
          analysis.data.distance > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Distance = ",
            fmtNum(analysis.data.distance)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1 border-t border-border/50 space-y-1 text-xs text-muted-foreground", children: analysis.data.steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: s }, i)) })
        ] }) : null })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        ThreeCanvas,
        {
          canvasRefOut: canvasRef,
          cameraPosition: [7, 6, 9],
          className: "h-[460px] w-full",
          deps: [mode, parsedL1, parsedL2, parsedP1, parsedP2, showGrid, showVectors, color1, color2],
          buildScene: ({ scene, isDark }) => {
            if (showGrid) {
              const grid = new GridHelper(12, 12, isDark ? 3359061 : 9741240, isDark ? 1976635 : 13358561);
              scene.add(grid);
            }
            scene.add(new AxesHelper(5.5));
            const c1 = parseInt(color1.replace("#", ""), 16);
            const c2 = parseInt(color2.replace("#", ""), 16);
            if (mode === "line-line" && parsedL1.ok && parsedL2.ok) {
              addLineMesh(scene, parsedL1.line, c1, 12, showVectors);
              addLineMesh(scene, parsedL2.line, c2, 12, showVectors);
              const res = analyzeLineLine(parsedL1.line, parsedL2.line);
              if (res.valid && res.closestPoints) {
                const [q1, q2] = res.closestPoints;
                const v1 = new Vector3(q1.x, q1.y, q1.z);
                const v2 = new Vector3(q2.x, q2.y, q2.z);
                scene.add(
                  new Line(
                    new BufferGeometry().setFromPoints([v1, v2]),
                    new LineBasicMaterial({ color: 15680580 })
                  )
                );
                [v1, v2].forEach((v) => {
                  const m = new Mesh(new SphereGeometry(0.16, 16, 16), new MeshStandardMaterial({ color: 15680580 }));
                  m.position.copy(v);
                  scene.add(m);
                });
              }
              if (res.valid && res.intersection) {
                const m = new Mesh(new SphereGeometry(0.22, 16, 16), new MeshStandardMaterial({ color: 1096065 }));
                m.position.set(res.intersection.x, res.intersection.y, res.intersection.z);
                scene.add(m);
              }
            } else if (mode === "plane-plane" && parsedP1.ok && parsedP2.ok) {
              addPlaneMesh(scene, parsedP1.plane, c1, showVectors);
              addPlaneMesh(scene, parsedP2.plane, c2, showVectors);
              const res = analyzePlanePlane(parsedP1.plane, parsedP2.plane);
              if (res.valid && res.intersectionLine) {
                addLineMesh(scene, res.intersectionLine, 1096065, 12, false);
              }
            } else if (mode === "line-plane" && parsedL1.ok && parsedP1.ok) {
              addLineMesh(scene, parsedL1.line, c2, 12, showVectors);
              addPlaneMesh(scene, parsedP1.plane, c1, showVectors);
              const res = analyzeLinePlane(parsedL1.line, parsedP1.plane);
              if (res.valid && res.intersection) {
                const m = new Mesh(new SphereGeometry(0.22, 16, 16), new MeshStandardMaterial({ color: 15680580 }));
                m.position.set(res.intersection.x, res.intersection.y, res.intersection.z);
                scene.add(m);
              }
            }
          }
        }
      )
    }
  );
}
export {
  CoordinateGeometry3D as default
};
