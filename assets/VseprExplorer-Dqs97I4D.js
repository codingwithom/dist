import { j as jsxRuntimeExports } from "./index-B-oD7pg-.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { L as Label, S as Switch } from "./label-jwbPi5GA.js";
import { S as Slider } from "./slider-Dznfi-G_.js";
import { c as computeVseprKey } from "./chemistryEngine-B3GxxMya.js";
import { T as ThreeCanvas } from "./ThreeCanvas-ClZUMsir.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ce0JV_Ym.js";
import { c as Mesh, b as SphereGeometry, d as MeshStandardMaterial, V as Vector3, m as CylinderGeometry, n as ArrowHelper } from "./three.module-BCPhYjFQ.js";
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
const TET = 1 / Math.sqrt(3);
const SQRT3_2 = Math.sqrt(3) / 2;
const VSEPR_GEOMETRIES = {
  "2-0": {
    electronDomains: 2,
    bondPairs: 2,
    lonePairs: 0,
    domainGeometry: "Linear",
    molecularGeometry: "Linear",
    hybridization: "sp",
    idealAngle: "180°",
    bondDirs: [[1, 0, 0], [-1, 0, 0]],
    loneDirs: [],
    explanation: "Two bonding regions arrange opposite each other at 180° to minimize electrostatic repulsion."
  },
  "3-0": {
    electronDomains: 3,
    bondPairs: 3,
    lonePairs: 0,
    domainGeometry: "Trigonal planar",
    molecularGeometry: "Trigonal planar",
    hybridization: "sp²",
    idealAngle: "120°",
    bondDirs: [[0, 1, 0], [SQRT3_2, -0.5, 0], [-SQRT3_2, -0.5, 0]],
    loneDirs: [],
    explanation: "Three equivalent electron pairs occupy the corners of an equilateral triangle in one plane (120°)."
  },
  "3-1": {
    electronDomains: 3,
    bondPairs: 2,
    lonePairs: 1,
    domainGeometry: "Trigonal planar",
    molecularGeometry: "Bent (V-shaped)",
    hybridization: "sp²",
    idealAngle: "< 120° (~119° in SO₂)",
    bondDirs: [[SQRT3_2, -0.5, 0], [-SQRT3_2, -0.5, 0]],
    loneDirs: [[0, 1, 0]],
    explanation: "The lone pair occupies more angular space than a bonding pair (lp–bp > bp–bp repulsion), compressing the bond angle below 120°."
  },
  "4-0": {
    electronDomains: 4,
    bondPairs: 4,
    lonePairs: 0,
    domainGeometry: "Tetrahedral",
    molecularGeometry: "Tetrahedral",
    hybridization: "sp³",
    idealAngle: "109.5°",
    bondDirs: [[TET, TET, TET], [TET, -TET, -TET], [-TET, TET, -TET], [-TET, -TET, TET]],
    loneDirs: [],
    explanation: "Four bonding pairs point to the vertices of a regular tetrahedron for symmetric 3D repulsion (109.5°)."
  },
  "4-1": {
    electronDomains: 4,
    bondPairs: 3,
    lonePairs: 1,
    domainGeometry: "Tetrahedral",
    molecularGeometry: "Trigonal pyramidal",
    hybridization: "sp³",
    idealAngle: "< 109.5° (~107° in NH₃)",
    bondDirs: [[0.94, -0.34, 0], [-0.47, -0.34, 0.815], [-0.47, -0.34, -0.815]],
    loneDirs: [[0, 1, 0]],
    explanation: "One lone pair pushes the three bonding pairs together (lp–bp > bp–bp), reducing the bond angle from 109.5° to ~107° in NH₃."
  },
  "4-2": {
    electronDomains: 4,
    bondPairs: 2,
    lonePairs: 2,
    domainGeometry: "Tetrahedral",
    molecularGeometry: "Bent (Angular)",
    hybridization: "sp³",
    idealAngle: "< 109.5° (~104.5° in H₂O)",
    bondDirs: [[0.79, -0.61, 0], [-0.79, -0.61, 0]],
    loneDirs: [[0, 0.58, 0.81], [0, 0.58, -0.81]],
    explanation: "Two lone pairs create strong lp–lp and lp–bp repulsions, compressing the H–O–H bond angle to ~104.5°."
  },
  "5-0": {
    electronDomains: 5,
    bondPairs: 5,
    lonePairs: 0,
    domainGeometry: "Trigonal bipyramidal",
    molecularGeometry: "Trigonal bipyramidal",
    hybridization: "sp³d",
    idealAngle: "90° (axial) & 120° (equatorial)",
    bondDirs: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-0.5, 0, SQRT3_2], [-0.5, 0, -SQRT3_2]],
    loneDirs: [],
    explanation: "Three equatorial bonds lie in a plane at 120°; two axial bonds sit perpendicular at 90°. Axial bonds are slightly longer due to three 90° repulsions."
  },
  "5-1": {
    electronDomains: 5,
    bondPairs: 4,
    lonePairs: 1,
    domainGeometry: "Trigonal bipyramidal",
    molecularGeometry: "See-saw",
    hybridization: "sp³d",
    idealAngle: "< 90° & < 120°",
    bondDirs: [[0, 1, 0], [0, -1, 0], [-0.5, 0, SQRT3_2], [-0.5, 0, -SQRT3_2]],
    loneDirs: [[1, 0, 0]],
    explanation: "Lone pairs prefer equatorial positions (only two 90° interactions instead of three), giving a see-saw shape (e.g., SF₄)."
  },
  "5-2": {
    electronDomains: 5,
    bondPairs: 3,
    lonePairs: 2,
    domainGeometry: "Trigonal bipyramidal",
    molecularGeometry: "T-shaped",
    hybridization: "sp³d",
    idealAngle: "< 90° (~87.5° in ClF₃)",
    bondDirs: [[0, 1, 0], [0, -1, 0], [1, 0, 0]],
    loneDirs: [[-0.5, 0, SQRT3_2], [-0.5, 0, -SQRT3_2]],
    explanation: "Both lone pairs occupy equatorial positions, yielding a slightly bent T-shape (e.g., ClF₃)."
  },
  "5-3": {
    electronDomains: 5,
    bondPairs: 2,
    lonePairs: 3,
    domainGeometry: "Trigonal bipyramidal",
    molecularGeometry: "Linear",
    hybridization: "sp³d",
    idealAngle: "180°",
    bondDirs: [[0, 1, 0], [0, -1, 0]],
    loneDirs: [[1, 0, 0], [-0.5, 0, SQRT3_2], [-0.5, 0, -SQRT3_2]],
    explanation: "All three lone pairs sit symmetrically in the equatorial plane at 120°, leaving the two bonded atoms perfectly linear at 180° (e.g., XeF₂, I₃⁻)."
  },
  "6-0": {
    electronDomains: 6,
    bondPairs: 6,
    lonePairs: 0,
    domainGeometry: "Octahedral",
    molecularGeometry: "Octahedral",
    hybridization: "sp³d²",
    idealAngle: "90°",
    bondDirs: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
    loneDirs: [],
    explanation: "Six equivalent bonding pairs point along ±x, ±y, ±z at 90° to one another (regular octahedron)."
  },
  "6-1": {
    electronDomains: 6,
    bondPairs: 5,
    lonePairs: 1,
    domainGeometry: "Octahedral",
    molecularGeometry: "Square pyramidal",
    hybridization: "sp³d²",
    idealAngle: "< 90° (~84.8° in BrF₅)",
    bondDirs: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]],
    loneDirs: [[0, -1, 0]],
    explanation: "One lone pair pushes the four equatorial bonds slightly away from it, yielding a square pyramid."
  },
  "6-2": {
    electronDomains: 6,
    bondPairs: 4,
    lonePairs: 2,
    domainGeometry: "Octahedral",
    molecularGeometry: "Square planar",
    hybridization: "sp³d²",
    idealAngle: "90°",
    bondDirs: [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]],
    loneDirs: [[0, 1, 0], [0, -1, 0]],
    explanation: "Two lone pairs sit opposite each other (180° apart) to minimize lp–lp repulsion, placing all four bonded atoms in one square plane (e.g., XeF₄)."
  }
};
const MOLECULE_PRESETS = [
  { formula: "BeCl₂", name: "Beryllium Chloride", centralAtom: "Be", outerAtom: "Cl", centralColor: "#a3e635", outerColor: "#22c55e", bondPairs: 2, lonePairs: 0, actualAngle: "180° (gas phase)", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): two equal opposing Be–Cl dipoles cancel." },
  { formula: "BF₃", name: "Boron Trifluoride", centralAtom: "B", outerAtom: "F", centralColor: "#f59e0b", outerColor: "#84cc16", bondPairs: 3, lonePairs: 0, actualAngle: "120°", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): three symmetric B–F bond dipoles sum to zero." },
  { formula: "CH₄", name: "Methane", centralAtom: "C", outerAtom: "H", centralColor: "#64748b", outerColor: "#e2e8f0", bondPairs: 4, lonePairs: 0, actualAngle: "109.5°", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): symmetric tetrahedral cancellation." },
  { formula: "NH₃", name: "Ammonia", centralAtom: "N", outerAtom: "H", centralColor: "#3b82f6", outerColor: "#e2e8f0", bondPairs: 3, lonePairs: 1, actualAngle: "107.0°", polar: true, dipoleVector: [0, 1, 0], dipoleNote: "Polar (μ ≈ 1.47 D): bond dipoles and lone-pair dipole reinforce upward toward N." },
  { formula: "H₂O", name: "Water", centralAtom: "O", outerAtom: "H", centralColor: "#ef4444", outerColor: "#e2e8f0", bondPairs: 2, lonePairs: 2, actualAngle: "104.5°", polar: true, dipoleVector: [0, 1, 0], dipoleNote: "Polar (μ ≈ 1.85 D): bent geometry prevents cancellation of O–H dipoles." },
  { formula: "PCl₅", name: "Phosphorus Pentachloride", centralAtom: "P", outerAtom: "Cl", centralColor: "#f97316", outerColor: "#22c55e", bondPairs: 5, lonePairs: 0, actualAngle: "90° / 120°", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): axial dipoles cancel and equatorial dipoles cancel." },
  { formula: "SF₆", name: "Sulfur Hexafluoride", centralAtom: "S", outerAtom: "F", centralColor: "#eab308", outerColor: "#84cc16", bondPairs: 6, lonePairs: 0, actualAngle: "90°", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): perfectly symmetric octahedron." },
  { formula: "XeF₂", name: "Xenon Difluoride", centralAtom: "Xe", outerAtom: "F", centralColor: "#06b6d4", outerColor: "#84cc16", bondPairs: 2, lonePairs: 3, actualAngle: "180°", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): two axial Xe–F dipoles cancel across Xe." },
  { formula: "XeF₄", name: "Xenon Tetrafluoride", centralAtom: "Xe", outerAtom: "F", centralColor: "#06b6d4", outerColor: "#84cc16", bondPairs: 4, lonePairs: 2, actualAngle: "90°", polar: false, dipoleVector: null, dipoleNote: "Non-polar (μ = 0): four planar Xe–F dipoles cancel pairwise." }
];
function buildMoleculeScene(scene, bondPairs, lonePairs, centralColor, outerColor, showLonePairs, showDipole, dipoleVec) {
  const key = computeVseprKey(bondPairs, lonePairs);
  const spec = VSEPR_GEOMETRIES[key];
  if (!spec) return;
  const cHex = parseInt(centralColor.replace("#", ""), 16);
  const oHex = parseInt(outerColor.replace("#", ""), 16);
  scene.add(
    new Mesh(
      new SphereGeometry(0.55, 28, 28),
      new MeshStandardMaterial({ color: cHex, roughness: 0.25, metalness: 0.15 })
    )
  );
  const bondMat = new MeshStandardMaterial({ color: 13358561, roughness: 0.35 });
  const outerMat = new MeshStandardMaterial({ color: oHex, roughness: 0.28, metalness: 0.1 });
  spec.bondDirs.forEach((d) => {
    const dir = new Vector3(d[0], d[1], d[2]).normalize();
    const pos = dir.clone().multiplyScalar(1.9);
    const cyl = new Mesh(new CylinderGeometry(0.11, 0.11, 1.9, 16), bondMat);
    cyl.position.copy(dir.clone().multiplyScalar(0.95));
    cyl.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir);
    scene.add(cyl);
    const atom = new Mesh(new SphereGeometry(0.36, 24, 24), outerMat);
    atom.position.copy(pos);
    scene.add(atom);
  });
  if (showLonePairs) {
    const lpMat = new MeshStandardMaterial({
      color: 11032055,
      transparent: true,
      opacity: 0.48,
      roughness: 0.2
    });
    spec.loneDirs.forEach((d) => {
      const dir = new Vector3(d[0], d[1], d[2]).normalize();
      const lobe = new Mesh(new SphereGeometry(0.45, 20, 16), lpMat);
      lobe.scale.set(0.75, 1.25, 0.75);
      lobe.position.copy(dir.clone().multiplyScalar(1.15));
      lobe.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir);
      scene.add(lobe);
    });
  }
  if (showDipole && dipoleVec) {
    const dv = new Vector3(dipoleVec[0], dipoleVec[1], dipoleVec[2]).normalize();
    scene.add(new ArrowHelper(dv, new Vector3(0, -0.3, 0), 2.8, 15680580, 0.45, 0.28));
  }
}
function VseprExplorer(props) {
  const [bp, setBp] = reactExports.useState(2);
  const [lp, setLp] = reactExports.useState(2);
  const [presetName, setPresetName] = reactExports.useState("H₂O");
  const [centralColor, setCentralColor] = reactExports.useState("#ef4444");
  const [outerColor, setOuterColor] = reactExports.useState("#e2e8f0");
  const [showLonePairs, setShowLonePairs] = reactExports.useState(true);
  const [showDipole, setShowDipole] = reactExports.useState(true);
  const [compare, setCompare] = reactExports.useState(false);
  const [comparePreset, setComparePreset] = reactExports.useState("CH₄");
  const activePreset = MOLECULE_PRESETS.find((m) => m.formula === presetName);
  const compPreset = MOLECULE_PRESETS.find((m) => m.formula === comparePreset) ?? MOLECULE_PRESETS[2];
  const spec = VSEPR_GEOMETRIES[computeVseprKey(bp, lp)];
  const pickPreset = (formula) => {
    const p = MOLECULE_PRESETS.find((m) => m.formula === formula);
    if (!p) return;
    setPresetName(p.formula);
    setBp(p.bondPairs);
    setLp(p.lonePairs);
    setCentralColor(p.centralColor);
    setOuterColor(p.outerColor);
  };
  const reset = () => {
    pickPreset("H₂O");
    setShowLonePairs(true);
    setShowDipole(true);
    setCompare(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: "Common JEE Molecule Presets" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1.5", children: MOLECULE_PRESETS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => pickPreset(m.formula),
              className: `py-1.5 rounded-lg font-bold border cursor-pointer text-xs ${presetName === m.formula ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60"}`,
              children: m.formula
            },
            m.formula
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 pt-2 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: "Custom Steric Builder" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bond Pairs (BP)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bp })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [bp], min: 2, max: 6, step: 1, onValueChange: ([v]) => {
              setBp(v);
              setPresetName("Custom");
            } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Lone Pairs (LP)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: lp })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [lp], min: 0, max: 3, step: 1, onValueChange: ([v]) => {
              setLp(v);
              setPresetName("Custom");
            } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: centralColor, onChange: (e) => setCentralColor(e.target.value), className: "w-5 h-5 rounded cursor-pointer" }),
              "Central"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: outerColor, onChange: (e) => setOuterColor(e.target.value), className: "w-5 h-5 rounded cursor-pointer" }),
              "Outer"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-2 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Lone Pairs (Purple)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showLonePairs, onCheckedChange: setShowLonePairs })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Dipole Arrow (Red)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showDipole, onCheckedChange: setShowDipole })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-primary font-semibold", children: "Compare 2nd Geometry" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: compare, onCheckedChange: setCompare })
          ] }),
          compare && /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: comparePreset, onChange: (e) => setComparePreset(e.target.value), className: "w-full h-8 rounded-lg border border-border bg-background px-2 text-xs", children: MOLECULE_PRESETS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: m.formula, children: [
            m.formula,
            " (",
            m.name,
            ")"
          ] }, m.formula)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 lab-neu-inset space-y-1.5 text-xs", children: spec ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-bold text-primary", children: [
            "SN = ",
            spec.electronDomains,
            " · ",
            spec.hybridization
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Electron Geometry: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: spec.domainGeometry })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Molecular Shape: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: spec.molecularGeometry })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            "Bond Angle: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: activePreset ? activePreset.actualAngle : spec.idealAngle })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground pt-1", children: spec.explanation }),
          activePreset && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground pt-1 border-t border-border/40", children: [
            "Dipole: ",
            activePreset.dipoleNote
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-amber-500", children: [
          "Steric number BP + LP = ",
          bp + lp,
          " is outside standard VSEPR range (2–6). Adjust sliders."
        ] }) })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `grid gap-3 ${compare ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-muted-foreground px-1", children: [
            presetName,
            " — ",
            spec ? spec.molecularGeometry : "Unsupported SN"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ThreeCanvas,
            {
              cameraPosition: [3.6, 2.6, 4.8],
              className: "h-[440px] w-full",
              deps: [bp, lp, centralColor, outerColor, showLonePairs, showDipole, activePreset?.formula],
              buildScene: ({ scene }) => {
                buildMoleculeScene(
                  scene,
                  bp,
                  lp,
                  centralColor,
                  outerColor,
                  showLonePairs,
                  showDipole,
                  activePreset ? activePreset.dipoleVector : lp > 0 ? [0, 1, 0] : null
                );
              }
            }
          )
        ] }),
        compare && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-muted-foreground px-1", children: [
            compPreset.formula,
            " — ",
            VSEPR_GEOMETRIES[computeVseprKey(compPreset.bondPairs, compPreset.lonePairs)]?.molecularGeometry
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ThreeCanvas,
            {
              cameraPosition: [3.6, 2.6, 4.8],
              className: "h-[440px] w-full",
              deps: [comparePreset, showLonePairs, showDipole],
              buildScene: ({ scene }) => {
                buildMoleculeScene(
                  scene,
                  compPreset.bondPairs,
                  compPreset.lonePairs,
                  compPreset.centralColor,
                  compPreset.outerColor,
                  showLonePairs,
                  showDipole,
                  compPreset.dipoleVector
                );
              }
            }
          )
        ] })
      ] })
    }
  );
}
export {
  VseprExplorer as default
};
