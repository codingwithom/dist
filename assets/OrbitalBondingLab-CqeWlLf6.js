import { d as useAppContext, j as jsxRuntimeExports } from "./index-B-oD7pg-.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { W as WebGLRenderer, S as Scene, P as PerspectiveCamera, A as AmbientLight, D as DirectionalLight, G as Group, d as MeshStandardMaterial, c as Mesh, b as SphereGeometry, B as BufferGeometry, V as Vector3, L as LineBasicMaterial, o as Line, p as PlaneGeometry, M as MeshBasicMaterial, q as DoubleSide } from "./three.module-BCPhYjFQ.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ce0JV_Ym.js";
import "./vendor-firebase-C_hAKoH5.js";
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
const PRESETS = [
  {
    id: "ss-sigma",
    label: "s–s σ",
    formula: "H₂",
    bondDesc: "1 Sigma (σ) — Head-on",
    hybridization: "1s – 1s",
    bondOrder: 1,
    sigmaCount: 1,
    piCount: 0,
    rotation: "Free rotation",
    overlapType: "Axial (head-on) symmetric",
    nodalPlane: "0 nodal planes along axis",
    strengthRank: "Strong (cylindrically symmetric)",
    notes: [
      "Electron density is concentrated directly between both nuclei along the internuclear axis.",
      "Can rotate freely around the bond axis without breaking the overlap."
    ]
  },
  {
    id: "sp-sigma",
    label: "s–p σ",
    formula: "HF / HCl",
    bondDesc: "1 Sigma (σ) — Head-on",
    hybridization: "1s – npₓ",
    bondOrder: 1,
    sigmaCount: 1,
    piCount: 0,
    rotation: "Free rotation",
    overlapType: "Axial (s + positive p lobe)",
    nodalPlane: "0 nodal planes along axis",
    strengthRank: "Stronger than s–s (directional p lobe)",
    notes: [
      "Only the same-sign (+) lobe of the p orbital overlaps constructively with the s orbital.",
      "Directional character of p orbital increases overlap compared to s–s."
    ]
  },
  {
    id: "pp-sigma",
    label: "p–p σ",
    formula: "F₂ / Cl₂",
    bondDesc: "1 Sigma (σ) — Head-on",
    hybridization: "npₓ – npₓ",
    bondOrder: 1,
    sigmaCount: 1,
    piCount: 0,
    rotation: "Free rotation",
    overlapType: "Co-axial head-on overlap",
    nodalPlane: "0 along internuclear axis",
    strengthRank: "Strongest pure p overlap (σ > π)",
    notes: [
      "At equal principal quantum number n: p–p (σ) > s–p (σ) > s–s (σ) > p–p (π).",
      "In F₂, small size causes lone-pair repulsion which anomalously weakens the F–F bond."
    ]
  },
  {
    id: "pp-pi",
    label: "p–p π",
    formula: "Sideways π",
    bondDesc: "1 Pi (π) — Lateral",
    hybridization: "pᵧ – pᵧ",
    bondOrder: 1,
    sigmaCount: 0,
    piCount: 1,
    rotation: "Restricted",
    overlapType: "Sideways (lateral) above & below axis",
    nodalPlane: "1 nodal plane containing internuclear axis",
    strengthRank: "Weaker than σ (smaller overlap extent)",
    notes: [
      "Overlap occurs perpendicular to the internuclear axis (both +/+ above and −/− below).",
      "A π bond never forms independently without a σ bond already holding nuclei together."
    ]
  },
  {
    id: "double-bond",
    label: "1σ + 1π",
    formula: "C=C (Ethene)",
    bondDesc: "Double Bond (1σ + 1π)",
    hybridization: "sp² – sp²",
    bondOrder: 2,
    sigmaCount: 1,
    piCount: 1,
    rotation: "Restricted (cis/trans possible)",
    overlapType: "1 axial σ + 1 lateral pᵧ–pᵧ π",
    nodalPlane: "1 molecular nodal plane",
    strengthRank: "Stronger & shorter than C–C (~134 pm)",
    notes: [
      "σ bond forms the planar sp² skeleton (120°); unhybridized pᵧ orbitals overlap laterally for π.",
      "Restricted rotation about C=C enables geometrical (cis–trans) isomerism."
    ]
  },
  {
    id: "triple-bond",
    label: "1σ + 2π",
    formula: "C≡C (Ethyne)",
    bondDesc: "Triple Bond (1σ + 2π)",
    hybridization: "sp – sp",
    bondOrder: 3,
    sigmaCount: 1,
    piCount: 2,
    rotation: "Locked linear",
    overlapType: "1 axial σ + 2 orthogonal π (pᵧ & p_z)",
    nodalPlane: "2 orthogonal nodal planes",
    strengthRank: "Strongest & shortest C–C (~120 pm)",
    notes: [
      "Two perpendicular unhybridized p orbitals (pᵧ, p_z) form two orthogonal π clouds around the σ axis.",
      "50% s-character makes sp carbon more electronegative (terminal alkyne H is weakly acidic)."
    ]
  }
];
function OrbitalBondingLab(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const [presetId, setPresetId] = reactExports.useState("double-bond");
  const [separation, setSeparation] = reactExports.useState(2.35);
  const [showAxis, setShowAxis] = reactExports.useState(true);
  const [showNodalPlane, setShowNodalPlane] = reactExports.useState(true);
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const mountRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let renderer = null;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 400;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0.6, 7.6);
    scene.add(new AmbientLight(16777215, isDark ? 0.9 : 1.15));
    const key = new DirectionalLight(16777215, 1.3);
    key.position.set(5, 6, 8);
    scene.add(key);
    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };
    const root = new Group();
    scene.add(root);
    const posMat = track(
      new MeshStandardMaterial({
        color: 3900150,
        emissive: 2450411,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.72,
        roughness: 0.28
      })
    );
    const negMat = track(
      new MeshStandardMaterial({
        color: 16007006,
        emissive: 14753096,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.68,
        roughness: 0.28
      })
    );
    const piCloudPosMat = track(
      new MeshStandardMaterial({
        color: 11032055,
        emissive: 9647082,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.56,
        roughness: 0.3
      })
    );
    const piCloudNegMat = track(
      new MeshStandardMaterial({
        color: 16096779,
        emissive: 14251782,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.52,
        roughness: 0.3
      })
    );
    const nucMat = track(
      new MeshStandardMaterial({ color: isDark ? 16317180 : 988970, roughness: 0.2, metalness: 0.3 })
    );
    const half = separation / 2;
    const leftNuc = new Mesh(track(new SphereGeometry(0.18, 24, 24)), nucMat);
    leftNuc.position.set(-half, 0, 0);
    const rightNuc = new Mesh(track(new SphereGeometry(0.18, 24, 24)), nucMat);
    rightNuc.position.set(half, 0, 0);
    root.add(leftNuc, rightNuc);
    const addLobe = (origin, dir, mat, len = 1.45, rad = 0.58) => {
      const geo = track(new SphereGeometry(1, 22, 18));
      geo.scale(rad, len * 0.5, rad);
      const mesh = new Mesh(geo, mat);
      mesh.position.copy(origin).add(dir.clone().normalize().multiplyScalar(len * 0.52));
      mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize());
      root.add(mesh);
    };
    if (showAxis) {
      const axisGeo = track(
        new BufferGeometry().setFromPoints([
          new Vector3(-3.6, 0, 0),
          new Vector3(3.6, 0, 0)
        ])
      );
      const axisMat = track(
        new LineBasicMaterial({ color: isDark ? 9741240 : 4674921, transparent: true, opacity: 0.65 })
      );
      root.add(new Line(axisGeo, axisMat));
    }
    if (showNodalPlane && (presetId === "pp-pi" || presetId === "double-bond" || presetId === "triple-bond")) {
      const planeGeo = track(new PlaneGeometry(5.6, 2.8));
      const planeMat = track(
        new MeshBasicMaterial({
          color: isDark ? 3718648 : 165063,
          transparent: true,
          opacity: 0.12,
          side: DoubleSide,
          depthWrite: false
        })
      );
      const plane = new Mesh(planeGeo, planeMat);
      plane.rotation.x = Math.PI / 2;
      root.add(plane);
    }
    const addPiCloud = (axis, matA, matB) => {
      const offset = 0.85;
      const lobeLen = Math.max(0.85, separation * 0.95);
      const makeCloud = (sign, mat) => {
        const g = track(new SphereGeometry(1, 24, 18));
        g.scale(lobeLen * 0.62, 0.42, 0.42);
        const m = new Mesh(g, mat);
        if (axis === "y") m.position.set(0, sign * offset, 0);
        else m.position.set(0, 0, sign * offset);
        root.add(m);
        const dir = axis === "y" ? new Vector3(0, sign, 0) : new Vector3(0, 0, sign);
        addLobe(leftNuc.position, dir, mat, 1.32, 0.42);
        addLobe(rightNuc.position, dir, mat, 1.32, 0.42);
      };
      makeCloud(1, matA);
      makeCloud(-1, matB);
    };
    if (presetId === "ss-sigma") {
      const sGeo = track(new SphereGeometry(1.18, 30, 26));
      const sL = new Mesh(sGeo, posMat);
      sL.position.copy(leftNuc.position);
      const sR = new Mesh(sGeo, posMat);
      sR.position.copy(rightNuc.position);
      root.add(sL, sR);
    } else if (presetId === "sp-sigma") {
      const sGeo = track(new SphereGeometry(1.08, 28, 24));
      const sL = new Mesh(sGeo, posMat);
      sL.position.copy(leftNuc.position);
      root.add(sL);
      addLobe(rightNuc.position, new Vector3(-1, 0, 0), posMat, 1.65, 0.62);
      addLobe(rightNuc.position, new Vector3(1, 0, 0), negMat, 1.45, 0.56);
    } else if (presetId === "pp-sigma") {
      addLobe(leftNuc.position, new Vector3(1, 0, 0), posMat, 1.65, 0.62);
      addLobe(leftNuc.position, new Vector3(-1, 0, 0), negMat, 1.35, 0.54);
      addLobe(rightNuc.position, new Vector3(-1, 0, 0), posMat, 1.65, 0.62);
      addLobe(rightNuc.position, new Vector3(1, 0, 0), negMat, 1.35, 0.54);
    } else if (presetId === "pp-pi") {
      addPiCloud("y", posMat, negMat);
    } else if (presetId === "double-bond") {
      addLobe(leftNuc.position, new Vector3(1, 0, 0), posMat, 1.45, 0.5);
      addLobe(rightNuc.position, new Vector3(-1, 0, 0), posMat, 1.45, 0.5);
      addPiCloud("y", piCloudPosMat, piCloudNegMat);
    } else if (presetId === "triple-bond") {
      addLobe(leftNuc.position, new Vector3(1, 0, 0), posMat, 1.45, 0.45);
      addLobe(rightNuc.position, new Vector3(-1, 0, 0), posMat, 1.45, 0.45);
      addPiCloud("y", piCloudPosMat, piCloudNegMat);
      addPiCloud("z", posMat, negMat);
    }
    root.rotation.set(0.28, 0.45, 0);
    let dragging = false;
    let px = 0;
    let py = 0;
    let zoom = 7.6;
    const onDown = (e) => {
      dragging = true;
      px = e.clientX;
      py = e.clientY;
      e.target?.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      root.rotation.y += (e.clientX - px) * 0.011;
      root.rotation.x += (e.clientY - py) * 0.011;
      px = e.clientX;
      py = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e) => {
      e.preventDefault();
      zoom = Math.max(4.5, Math.min(11.5, zoom + e.deltaY * 5e-3));
    };
    const dom = renderer.domElement;
    dom.style.touchAction = "none";
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      camera.position.z += (zoom - camera.position.z) * 0.12;
      if (!dragging) root.rotation.y += 4e-3;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (nw < 10 || nh < 10) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dom.removeEventListener("wheel", onWheel);
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
        }
      });
      renderer?.dispose();
    };
  }, [presetId, separation, showAxis, showNodalPlane, isDark]);
  const handleReset = () => {
    setPresetId("double-bond");
    setSeparation(2.35);
    setShowAxis(true);
    setShowNodalPlane(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SimulatorWorkspace, { ...props, onReset: handleReset, fullWidthCanvas: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-3xl border p-4 sm:p-6 space-y-5 ${isDark ? "bg-[#0d1017] border-white/10 text-slate-100" : "bg-white border-slate-200/80 text-slate-900"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-2", children: PRESETS.map((p) => {
          const active = p.id === presetId;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => setPresetId(p.id),
              className: `px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-2 ${active ? isDark ? "bg-white text-slate-950 border-white shadow-sm" : "bg-slate-900 text-white border-slate-900 shadow-sm" : isDark ? "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] font-mono ${active ? "opacity-75" : "opacity-55"}`, children: p.formula })
              ]
            },
            p.id
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-8 flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `relative h-[360px] sm:h-[400px] rounded-2xl border overflow-hidden ${isDark ? "bg-[#080b12] border-white/10" : "bg-slate-50/90 border-slate-200/80"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: mountRef, className: "w-full h-full" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-600 dark:text-blue-300 border border-blue-500/25", children: "+ Phase (Blue)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/25", children: "− Phase (Red)" }),
                    preset.piCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/25", children: "π Cloud (Purple / Amber)" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-medium pointer-events-none ${isDark ? "bg-black/55 text-slate-300" : "bg-white/90 text-slate-600 border border-slate-200"}`, children: "Drag to rotate 3D orbitals · Scroll to zoom" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4 ${isDark ? "bg-white/5 border-white/10" : "bg-slate-50 border-slate-200/80"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[200px] space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Internuclear Distance (Overlap Extent)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                    separation.toFixed(2),
                    " Å (scaled)"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "range",
                    min: 1.4,
                    max: 3.5,
                    step: 0.05,
                    value: separation,
                    onChange: (e) => setSeparation(parseFloat(e.target.value)),
                    className: "w-full accent-blue-600 cursor-pointer"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex items-center gap-1.5 cursor-pointer px-2.5 py-1.5 rounded-lg border border-border/60 bg-background/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: showAxis, onChange: (e) => setShowAxis(e.target.checked) }),
                  "Bond Axis"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex items-center gap-1.5 cursor-pointer px-2.5 py-1.5 rounded-lg border border-border/60 bg-background/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: showNodalPlane, onChange: (e) => setShowNodalPlane(e.target.checked) }),
                  "Nodal Plane"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl border p-4 sm:p-5 space-y-3 ${isDark ? "bg-[#141822] border-white/10" : "bg-slate-50/80 border-slate-200/80"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-bold uppercase tracking-wider text-primary", children: preset.formula }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-extrabold tracking-tight", children: preset.bondDesc })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl p-2.5 border ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200/70"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground uppercase font-bold", children: "Bond Order" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-extrabold", children: preset.bondOrder })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl p-2.5 border ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200/70"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground uppercase font-bold", children: "σ Bonds" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-extrabold text-blue-600 dark:text-blue-400", children: preset.sigmaCount })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl p-2.5 border ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200/70"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground uppercase font-bold", children: "π Bonds" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-extrabold text-purple-600 dark:text-purple-400", children: preset.piCount })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-xs pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 border-b pb-1.5 border-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Hybridization" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold", children: preset.hybridization })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 border-b pb-1.5 border-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Rotation" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-right", children: preset.rotation })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 border-b pb-1.5 border-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Overlap" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-right", children: preset.overlapType })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 border-b pb-1.5 border-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Nodal Plane" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-right", children: preset.nodalPlane })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Strength" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-right", children: preset.strengthRank })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl border p-4 space-y-2 ${isDark ? "bg-[#141822] border-white/10" : "bg-slate-50/80 border-slate-200/80"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: "Class 11–12 · JEE Key Points" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-xs leading-relaxed list-disc list-inside text-foreground/85", children: preset.notes.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: n }, i)) })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  OrbitalBondingLab as default
};
