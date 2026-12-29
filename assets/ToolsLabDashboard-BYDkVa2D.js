const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PeriodicTable3D-BincDxTS.js","assets/index--Tm2cokZ.js","assets/vendor-charts-B5yj8cA-.js","assets/vendor-firebase-C_hAKoH5.js","assets/index-Deq1tB89.css","assets/chemistryEngine-B3GxxMya.js","assets/arrow-right-BUgauLIS.js","assets/three.module-BCPhYjFQ.js","assets/OthersPage-DrZuKAYh.js","assets/QuestionsPage-CcpgvDhD.js","assets/vendor-math-DSzbeUdl.js","assets/vendor-math-FgDuFPbF.css","assets/zap-r3tpIcsS.js","assets/trash-2-DeYloQFv.js","assets/info-BhyW3RkB.js","assets/ellipsis-vertical-CPKQcOmG.js","assets/trophy-D1kJqVmV.js","assets/clock-BKk4wB0N.js","assets/circle-check-Borgi1zp.js","assets/circle-x-ClvDYPTT.js","assets/badge-C_PxDUTA.js","assets/refresh-cw-B1CYC6iL.js","assets/folder-open-BzcyrU8p.js","assets/download-BSDs5muN.js","assets/camera-Dzzxi_dL.js","assets/star-DPh5xEPD.js","assets/minimize-2-sKI_IQGL.js","assets/waves-B3ksWjpE.js","assets/VseprExplorer-BL1aiwAx.js","assets/label-ezsZD7eM.js","assets/index-BqLCdm72.js","assets/slider-DQmaP5pc.js","assets/ThreeCanvas-CaNy1XP4.js","assets/OrbitControls-DUhGC7mi.js","assets/OrbitalBondingLab-KXaYFO8x.js","assets/CoordinateGeometry3D-Dm-webCL.js","assets/geometryEngine-CfO48x5P.js","assets/CrystalLattice-DHGA5rSx.js","assets/ProjectileMotion-FaKEKS6S.js","assets/physicsEngine-Dq0skiwr.js","assets/RayOptics-D5m9n-7P.js","assets/WaveShm-CC0kd6Zh.js","assets/CircuitBuilder-BGswpGLC.js","assets/plus-DKxmWDvW.js","assets/OrganicReactionMap-jMAz2VEX.js","assets/FunctionGrapher-CePK9fZr.js","assets/zoom-out-Dj3rJaBl.js","assets/ConicSections-BDdNyluz.js"])))=>i.map(i=>d[i]);
import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, W as ArrowLeft, s as cn, l as Sparkles, aI as TriangleAlert, d as useAppContext, q as Lock, J as LoaderCircle, x as Search, I as Input, aM as Atom, m as motion, _ as __vitePreload } from "./index--Tm2cokZ.js";
import { b as reactExports, c as React } from "./vendor-charts-B5yj8cA-.js";
import { i as isCbtEligible } from "./QuestionsPage-CcpgvDhD.js";
import { y as katex } from "./vendor-math-DSzbeUdl.js";
import { T as Trophy } from "./trophy-D1kJqVmV.js";
import { R as RotateCcw, Z as Zap } from "./zap-r3tpIcsS.js";
import { C as Camera } from "./camera-Dzzxi_dL.js";
import { S as Star } from "./star-DPh5xEPD.js";
import { M as Minimize2, a as Maximize2 } from "./minimize-2-sKI_IQGL.js";
import { C as CircleCheck } from "./circle-check-Borgi1zp.js";
import { C as Clock } from "./clock-BKk4wB0N.js";
import { C as ChartLine, F as FlaskConical } from "./OthersPage-DrZuKAYh.js";
import { W as Waves } from "./waves-B3ksWjpE.js";
import { A as ArrowRight } from "./arrow-right-BUgauLIS.js";
const __iconNode$4 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M11 9h4a2 2 0 0 0 2-2V3", key: "1ve2rv" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "M7 21v-4a2 2 0 0 1 2-2h4", key: "1fwkro" }],
  ["circle", { cx: "15", cy: "15", r: "2", key: "3i40o0" }]
];
const CircuitBoard = createLucideIcon("circuit-board", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const Compass = createLucideIcon("compass", __iconNode$3);
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
];
const Grid3x3 = createLucideIcon("grid-3x3", __iconNode$2);
const __iconNode$1 = [
  ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
  ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
  ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
  ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
  ["path", { d: "M12 12V8", key: "2874zd" }]
];
const Network = createLucideIcon("network", __iconNode$1);
const __iconNode = [
  ["path", { d: "M20.341 6.484A10 10 0 0 1 10.266 21.85", key: "1enhxb" }],
  ["path", { d: "M3.659 17.516A10 10 0 0 1 13.74 2.152", key: "1crzgf" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
  ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }]
];
const Orbit = createLucideIcon("orbit", __iconNode);
const LAB_CATEGORIES = [
  { id: "all", label: "All Labs" },
  { id: "3d-science", label: "3D Science" },
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "mathematics", label: "Mathematics" }
];
const SIMULATOR_REGISTRY = [
  {
    id: "periodic-table",
    title: "Periodic Table & 3D Atom",
    shortDesc: "Neon 118-element grid with Size, Valency, EN, IE₁, EA + live 3D atom & orbital view.",
    category: "3d-science",
    subject: "Chemistry",
    topic: "Periodicity & Atomic Structure",
    difficulty: "JEE Main",
    recommended: true,
    tags: ["Size", "Valency", "Orbitals", "Trends"],
    accentColor: "#00e5ff",
    edu: {
      exploring: "Periodic trends and valence-shell structure.",
      concept: "Properties recur with valence electron configuration.",
      formulas: [
        { label: "Effective Nuclear Charge", expr: "Z_{\\mathrm{eff}} = Z - \\sigma" },
        { label: "Bohr Energy (H-like)", expr: "E_n = -13.6\\,\\frac{Z^2}{n^2}\\;\\mathrm{eV}" },
        { label: "Bohr Radius (H-like)", expr: "r_n = 0.529\\,\\frac{n^2}{Z}\\;\\text{\\AA}" }
      ],
      variables: ["Z: atomic number", "n: shell number", "\\sigma: shielding constant"],
      observations: [],
      applications: [],
      mistakes: [
        "Electron Affinity order: $\\mathrm{Cl > F > Br > I}$ (compact $2p$ repulsion lowers $\\mathrm{F}$).",
        "Bohr orbits are simplified shell models; real electrons occupy quantum orbitals."
      ],
      examNotes: [
        "Period 2 $\\mathrm{IE}_1$: $\\mathrm{Li < B < Be < C < O < N < F < Ne}$.",
        "Lanthanide contraction makes $\\mathrm{Zr \\approx Hf}$ and $\\mathrm{Nb \\approx Ta}$ in size.",
        "Aufbau exceptions: $\\mathrm{Cr}\\,[\\mathrm{Ar}]3d^5 4s^1$, $\\mathrm{Cu}\\,[\\mathrm{Ar}]3d^{10}4s^1$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "pt-1", prompt: "Select Electron Affinity view and find the highest element.", hint: "Check Group 17.", solutionNote: "Chlorine ($348.6\\;\\mathrm{kJ/mol}$) beats Fluorine ($328.2\\;\\mathrm{kJ/mol}$)." },
      { id: "pt-2", prompt: "Tap Cr ($Z=24$) and verify its M and N shell counts.", hint: "Half-filled $3d^5$ stability.", solutionNote: "M = 13, N = 1 ($[\\mathrm{Ar}]3d^5 4s^1$)." }
    ]
  },
  {
    id: "vsepr",
    title: "VSEPR & 3D Molecules",
    shortDesc: "3D shapes, lone-pair repulsion, bond angles, dipole vectors & compare mode.",
    category: "3d-science",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    difficulty: "JEE Main",
    recommended: true,
    tags: ["VSEPR", "Dipole", "Hybridization"],
    accentColor: "#a855f7",
    edu: {
      exploring: "Electron-domain vs molecular geometry.",
      concept: "Repulsion order: $\\text{lp–lp} > \\text{lp–bp} > \\text{bp–bp}$.",
      formulas: [
        { label: "Steric Number", expr: "\\mathrm{SN} = \\mathrm{BP} + \\mathrm{LP}" },
        { label: "Dipole Moment", expr: "\\vec{\\mu} = \\sum_i q_i\\,\\vec{d}_i" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "In $sp^3d$ ($\\mathrm{SN}=5$), lone pairs always take equatorial sites first.",
        "Confusing electron geometry (tetrahedral in $\\mathrm{H_2O}$) with shape (bent)."
      ],
      examNotes: [
        "$\\mathrm{CH_4}\\;(109.5^\\circ) > \\mathrm{NH_3}\\;(107^\\circ) > \\mathrm{H_2O}\\;(104.5^\\circ)$.",
        "$\\mu = 0$ for symmetric $\\mathrm{BeCl_2, BF_3, CH_4, PCl_5, SF_6, XeF_2, XeF_4}$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "vs-1", prompt: "Build $\\mathrm{BP}=4,\\,\\mathrm{LP}=2$ and identify electron vs molecular shape.", hint: "Check $\\mathrm{XeF_4}$.", solutionNote: "Octahedral domain, Square planar shape ($90^\\circ$)." }
    ]
  },
  {
    id: "orbital-bonding",
    title: "Sigma (σ) & Pi (π) Overlap Lab",
    shortDesc: "Interactive 3D s–s, s–p, p–p head-on σ & lateral π overlaps plus double (1σ+1π) & triple (1σ+2π) bonds.",
    category: "3d-science",
    subject: "Chemistry",
    topic: "Chemical Bonding (VBT)",
    difficulty: "JEE Main",
    recommended: true,
    tags: ["Sigma", "Pi", "Overlap", "Hybridization"],
    accentColor: "#6366f1",
    edu: {
      exploring: "Axial (σ) vs lateral (π) atomic orbital overlap and combined multiple bonds.",
      concept: "Greater overlap extent gives a stronger bond: $\\sigma > \\pi$ at comparable $n$.",
      formulas: [
        { label: "Bond Order", expr: "\\mathrm{BO} = 1\\;(\\sigma),\\quad 2\\;(1\\sigma+1\\pi),\\quad 3\\;(1\\sigma+2\\pi)" },
        { label: "Strength Order (same n)", expr: "p\\text{–}p\\,(\\sigma) > s\\text{–}p\\,(\\sigma) > s\\text{–}s\\,(\\sigma) > p\\text{–}p\\,(\\pi)" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "A $\\pi$ bond cannot exist independently without a $\\sigma$ bond holding the nuclei together.",
        "Rotation around a double bond ($1\\sigma+1\\pi$) is restricted, enabling cis–trans isomerism."
      ],
      examNotes: [
        "Ethene ($\\mathrm{C_2H_4}$): $sp^2$, $1\\sigma + 1\\pi$, bond length $\\approx 134\\;\\mathrm{pm}$.",
        "Ethyne ($\\mathrm{C_2H_2}$): $sp$, $1\\sigma + 2\\pi$ (orthogonal), bond length $\\approx 120\\;\\mathrm{pm}$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "ob-1", prompt: "Compare Triple Bond (1σ+2π) with Double Bond (1σ+1π) nodal planes.", hint: "Check orthogonal pᵧ and p_z clouds.", solutionNote: "Double bond has 1 nodal plane; triple bond has 2 orthogonal nodal planes." }
    ]
  },
  {
    id: "coordinate-geometry",
    title: "3D Coordinate Geometry",
    shortDesc: "3D lines, planes, angles, intersections & skew-line shortest distance.",
    category: "3d-science",
    subject: "Mathematics",
    topic: "Vectors & 3D",
    difficulty: "JEE Advanced",
    recommended: true,
    tags: ["Skew Lines", "Planes", "Angles"],
    accentColor: "#38bdf8",
    edu: {
      exploring: "Spatial geometry of lines and planes.",
      concept: "Direct vector formulas for angles, intersections, and distances.",
      formulas: [
        { label: "Angle (Lines / Planes)", expr: "\\cos\\theta = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|}" },
        { label: "Angle (Line & Plane)", expr: "\\sin\\theta = \\frac{|\\vec{d}\\cdot\\vec{n}|}{|\\vec{d}||\\vec{n}|}" },
        { label: "Skew-Line Distance", expr: "D = \\frac{|(\\vec{p}_2 - \\vec{p}_1)\\cdot(\\vec{d}_1\\times\\vec{d}_2)|}{|\\vec{d}_1\\times\\vec{d}_2|}" },
        { label: "Parallel Planes Dist.", expr: "D = \\frac{|d_1 - d_2'|}{\\sqrt{a^2+b^2+c^2}}" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Using $\\cos\\theta$ instead of $\\sin\\theta$ for line–plane angle.",
        "Subtracting $d_1 - d_2$ before making $(a,b,c)$ identical in parallel planes."
      ],
      examNotes: [
        "Lines are coplanar iff $(\\vec{p}_2 - \\vec{p}_1)\\cdot(\\vec{d}_1 \\times \\vec{d}_2) = 0$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "cg-1", prompt: "Set $L_1$: $(0,0,0)$ dir $(1,0,0)$ and $L_2$: $(0,0,4)$ dir $(0,1,0)$.", hint: "Read shortest distance.", solutionNote: "Skew, perpendicular ($90^\\circ$), $D = 4$." }
    ]
  },
  {
    id: "crystal-lattice",
    title: "Crystal Lattice (Solid State)",
    shortDesc: "3D SC, BCC, FCC & HCP unit cells with explode, slice & void highlights.",
    category: "3d-science",
    subject: "Chemistry",
    topic: "Solid State",
    difficulty: "JEE Main",
    tags: ["FCC", "BCC", "HCP", "Voids"],
    accentColor: "#f59e0b",
    edu: {
      exploring: "Unit-cell packing and voids.",
      concept: "Corner $=\\frac{1}{8}$, face $=\\frac{1}{2}$, edge $=\\frac{1}{4}$, body $=1$.",
      formulas: [
        { label: "SC / BCC / FCC", expr: "a=2r\\;(\\mathrm{SC}),\\quad \\sqrt{3}a=4r\\;(\\mathrm{BCC}),\\quad \\sqrt{2}a=4r\\;(\\mathrm{FCC})" },
        { label: "Crystal Density", expr: "\\rho = \\frac{Z\\,M}{N_A\\,a^3}" },
        { label: "Packing Efficiency", expr: "\\mathrm{SC}=52.4\\%,\\;\\mathrm{BCC}=68.0\\%,\\;\\mathrm{FCC/HCP}=74.0\\%" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Converting $a$ from $\\mathrm{pm}$ to $\\mathrm{cm}$: $1\\;\\mathrm{pm} = 10^{-10}\\;\\mathrm{cm}$."
      ],
      examNotes: [
        "For close-packed $Z$ atoms: Octahedral voids $= Z$, Tetrahedral voids $= 2Z$.",
        "Ideal HCP has $Z=6$, $\\mathrm{CN}=12$, and $c/a = \\sqrt{8/3} \\approx 1.633$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "cl-1", prompt: "In FCC, turn on both void types and verify their counts.", hint: "Check $Z$ vs $2Z$.", solutionNote: "$4$ octahedral voids, $8$ tetrahedral voids." }
    ]
  },
  {
    id: "projectile-motion",
    title: "Projectile Motion",
    shortDesc: "Live trajectory, velocity vectors, elevated launch $h_0$, compare & synced graphs.",
    category: "physics",
    subject: "Physics",
    topic: "2D Kinematics",
    difficulty: "JEE Main",
    recommended: true,
    tags: ["Kinematics", "Vectors", "Graphs"],
    accentColor: "#10b981",
    edu: {
      exploring: "2D motion under uniform gravity.",
      concept: "$a_x = 0$, $a_y = -g$ independently.",
      formulas: [
        { label: "Max Height", expr: "H = h_0 + \\frac{u^2\\sin^2\\theta}{2g}" },
        { label: "Time of Flight", expr: "T = \\frac{u\\sin\\theta + \\sqrt{u^2\\sin^2\\theta + 2gh_0}}{g}" },
        { label: "Range", expr: "R = u\\cos\\theta \\cdot T" },
        { label: "Trajectory", expr: "y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Never use $R = \\frac{u^2\\sin 2\\theta}{g}$ when $h_0 > 0$."
      ],
      examNotes: [
        "Equal height: complementary angles ($\\theta$ and $90^\\circ-\\theta$) give the same range.",
        "For $h_0 > 0$, max-range angle satisfies $\\tan\\theta = \\frac{u}{\\sqrt{u^2+2gh_0}} < 1$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "pm-1", prompt: "At $h_0 = 20\\;\\mathrm{m},\\, u = 20\\;\\mathrm{m/s}$, compare $30^\\circ$ vs $45^\\circ$.", hint: "Enable Compare Mode.", solutionNote: "$30^\\circ$ gives greater range than $45^\\circ$ from height." }
    ]
  },
  {
    id: "ray-optics",
    title: "Ray Optics Bench",
    shortDesc: "Draggable object, concave/convex mirrors & lenses with principal ray tracing.",
    category: "physics",
    subject: "Physics",
    topic: "Geometrical Optics",
    difficulty: "JEE Main",
    tags: ["Mirrors", "Lenses", "Rays"],
    accentColor: "#f97316",
    edu: {
      exploring: "Image formation via Cartesian sign convention.",
      concept: "Light travels left to right ($u < 0$ for real objects).",
      formulas: [
        { label: "Mirror Formula", expr: "\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u},\\quad m = -\\frac{v}{u}" },
        { label: "Thin Lens Formula", expr: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u},\\quad m = \\frac{v}{u}" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Sign flip between mirror ($+$) and lens ($-$) equations."
      ],
      examNotes: [
        "Concave mirror & lens: $f < 0$. Convex mirror & lens: $f > 0$.",
        "Minimum real object–image distance for a convex lens is $4f$ (at $u=-2f$)."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "ro-1", prompt: "For convex lens $f=12\\;\\mathrm{cm}$, drag object to $u=-24\\;\\mathrm{cm}$.", hint: "$2F$ case.", solutionNote: "$v=+24\\;\\mathrm{cm}$, $m=-1$ (real, inverted, same size)." }
    ]
  },
  {
    id: "waves-shm",
    title: "Waves & Organ Pipes",
    shortDesc: "Superposition, interference, beats, standing waves & open/closed pipe harmonics.",
    category: "physics",
    subject: "Physics",
    topic: "Waves & Sound",
    difficulty: "JEE Main",
    tags: ["Beats", "Interference", "Pipes"],
    accentColor: "#ec4899",
    edu: {
      exploring: "Superposition and acoustic standing waves.",
      concept: "Resultant wave $y = y_1 + y_2$.",
      formulas: [
        { label: "Wave Speed & Beats", expr: "v = f\\lambda,\\quad f_{\\mathrm{beat}} = |f_1 - f_2|" },
        { label: "Open Organ Pipe", expr: "f_n = \\frac{nv}{2L},\\quad n = 1,2,3,\\dots" },
        { label: "Closed Organ Pipe", expr: "f_n = \\frac{nv}{4L},\\quad n = 1,3,5,\\dots" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Distance between consecutive nodes (or antinodes) is $\\lambda/2$, not $\\lambda$."
      ],
      examNotes: [
        "Closed organ pipes produce only **odd** harmonics."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "ws-1", prompt: "Switch to Closed Pipe Mode 2 ($L=1\\;\\mathrm{m}, v=340\\;\\mathrm{m/s}$).", hint: "Odd harmonics only.", solutionNote: "3rd harmonic ($1^{\\text{st}}$ overtone): $f_3 = 255\\;\\mathrm{Hz}$." }
    ]
  },
  {
    id: "circuit-builder",
    title: "DC Circuit Solver",
    shortDesc: "Real node-connectivity MNA solver with R, C, switches, ammeter & voltmeter.",
    category: "physics",
    subject: "Physics",
    topic: "Current Electricity & Capacitors",
    difficulty: "JEE Advanced",
    recommended: true,
    tags: ["MNA", "Ohm's Law", "Capacitors"],
    accentColor: "#eab308",
    edu: {
      exploring: "Kirchhoff's laws in series, parallel & mixed DC networks.",
      concept: "In DC steady state, capacitors behave as open circuits while storing charge.",
      formulas: [
        { label: "Ohm's Law & Power", expr: "V = IR,\\quad P = VI = I^2R = \\frac{V^2}{R}" },
        { label: "Resistors", expr: "R_s = \\sum R_i,\\quad \\frac{1}{R_p} = \\sum \\frac{1}{R_i}" },
        { label: "Capacitors", expr: "Q = CV,\\quad U = \\tfrac{1}{2}CV^2,\\quad C_p = \\sum C_i" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Reversing series/parallel rules between $R$ and $C$."
      ],
      examNotes: [
        "Ideal ammeter: $R \\to 0$ (series). Ideal voltmeter: $R \\to \\infty$ (parallel)."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "cb-1", prompt: "Load Parallel RC preset ($12\\;\\mathrm{V}, 6\\,\\Omega\\parallel 3\\,\\Omega, 10\\;\\mu\\mathrm{F}$).", hint: "Check MNA summary.", solutionNote: "$R_{\\mathrm{eq}}=2\\,\\Omega,\\; I=6\\;\\mathrm{A},\\; Q=120\\;\\mu\\mathrm{C}$." }
    ]
  },
  {
    id: "organic-reactions",
    title: "Organic Reaction Map",
    shortDesc: "Clickable NCERT/JEE reaction network with reagents, bond changes & exceptions.",
    category: "chemistry",
    subject: "Chemistry",
    topic: "Organic Chemistry",
    difficulty: "JEE Main",
    recommended: true,
    tags: ["Reagents", "Mechanisms", "NCERT"],
    accentColor: "#14b8a6",
    edu: {
      exploring: "High-yield functional group interconversions.",
      concept: "Reagent conditions control regioselectivity, rearrangements, and oxidation stop points.",
      formulas: [
        { label: "Alcohol Dehydration", expr: "\\mathrm{C_2H_5OH} \\xrightarrow[443\\;\\mathrm{K}]{\\text{conc. }\\mathrm{H_2SO_4}} \\mathrm{C_2H_4 + H_2O}" },
        { label: "Controlled Oxidation", expr: "\\mathrm{RCH_2OH} \\xrightarrow{\\mathrm{PCC}/\\mathrm{CH_2Cl_2}} \\mathrm{RCHO}" },
        { label: "Esterification", expr: "\\mathrm{RCOOH + R'OH} \\xrightleftharpoons{\\mathrm{H^+}} \\mathrm{RCOOR' + H_2O}" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Fehling's test does NOT oxidize aromatic aldehydes (e.g. benzaldehyde).",
        "Gabriel synthesis fails for aryl and $3^\\circ$ alkyl halides."
      ],
      examNotes: [
        "Hydration comparison: $\\mathrm{H^+/H_2O}$ (rearr. M) vs $\\mathrm{Hg(OAc)_2/NaBH_4}$ (no rearr. M) vs $\\mathrm{BH_3/H_2O_2/OH^-}$ (Anti-M).",
        "In Fischer esterification, the acyl $\\mathrm{C\\text{–}OH}$ bond of the acid breaks."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "or-1", prompt: "Click Acid → Ester and check which bond breaks.", hint: "Check $^{18}\\mathrm{O}$ labeling note.", solutionNote: "Acyl $\\mathrm{C\\text{–}OH}$ bond of carboxylic acid breaks." }
    ]
  },
  {
    id: "function-grapher",
    title: "Function & Calculus Grapher",
    shortDesc: "Safe plotter with symbolic $f'(x)$, tangent slider, integrals, roots & extrema.",
    category: "mathematics",
    subject: "Mathematics",
    topic: "Calculus",
    difficulty: "JEE Main",
    recommended: true,
    tags: ["Graphs", "Derivatives", "Integrals"],
    accentColor: "#0ea5e9",
    edu: {
      exploring: "Visual link between $f(x)$, $f'(x)$, $f''(x)$, and $\\int_a^b f(x)\\,dx$.",
      concept: "Extrema occur at sign changes of $f'(x)$; inflections at sign changes of $f''(x)$.",
      formulas: [
        { label: "Tangent Line", expr: "y = f(x_0) + f'(x_0)(x - x_0)" },
        { label: "Definite Integral", expr: "\\int_a^b f(x)\\,dx = F(b) - F(a)" },
        { label: "Removable Limit", expr: "\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "$f'(x)=0$ does not guarantee an extremum (e.g. $x^3$ at $x=0$)."
      ],
      examNotes: [
        "Distinguish net signed area $\\int_a^b f(x)\\,dx$ from geometric area $\\int_a^b |f(x)|\\,dx$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "fg-1", prompt: "Plot $x^3 - 3x$ and read its local max and min.", hint: "Solve $3x^2 - 3 = 0$.", solutionNote: "Max $(-1, 2)$, Min $(1, -2)$, Inflection $(0, 0)$." }
    ]
  },
  {
    id: "conic-sections",
    title: "Conic Sections Explorer",
    shortDesc: "Circle, Ellipse, Parabola & Hyperbola with valid $a,b,e$, foci & directrices.",
    category: "mathematics",
    subject: "Mathematics",
    topic: "Conic Sections",
    difficulty: "JEE Main",
    tags: ["Ellipse", "Parabola", "Hyperbola"],
    accentColor: "#c084fc",
    edu: {
      exploring: "Eccentricity $e = PF / PM$ across all non-degenerate conics.",
      concept: "Algebraic constraints between $a$, $b$, and $e$ are strictly enforced.",
      formulas: [
        { label: "Ellipse ($0<e<1$)", expr: "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\quad b^2 = a^2(1 - e^2)" },
        { label: "Parabola ($e=1$)", expr: "y^2 = 4ax,\\quad \\mathrm{LR} = 4a" },
        { label: "Hyperbola ($e>1$)", expr: "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1,\\quad b^2 = a^2(e^2 - 1)" }
      ],
      variables: [],
      observations: [],
      applications: [],
      mistakes: [
        "Confusing directrix ($a/e$) with focus distance ($ae$)."
      ],
      examNotes: [
        "Ellipse: $PF_1 + PF_2 = 2a$. Hyperbola: $|PF_1 - PF_2| = 2a$."
      ]
    },
    learnSteps: [],
    challenges: [
      { id: "cs-1", prompt: "Set Ellipse $a=5,\\, e=0.6$. Verify $b$, $c$, and LR.", hint: "$\\mathrm{LR} = 2b^2/a$.", solutionNote: "$b=4,\\; c=3,\\; \\mathrm{LR}=6.4$." }
    ]
  }
];
function getSimulatorById(id) {
  return SIMULATOR_REGISTRY.find((s) => s.id === id);
}
const KEYS = {
  favourites: "jee_lab_favourites_v1",
  recents: "jee_lab_recents_v1",
  progress: "jee_lab_progress_v1"
};
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function writeJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
  }
}
function getLabFavourites() {
  return readJson(KEYS.favourites, []);
}
function toggleLabFavourite(id) {
  const cur = getLabFavourites();
  const next = cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur];
  writeJson(KEYS.favourites, next);
  return next;
}
function getLabRecents() {
  return readJson(KEYS.recents, []);
}
function recordLabRecent(id) {
  const cur = getLabRecents().filter((x) => x !== id);
  const next = [id, ...cur].slice(0, 6);
  writeJson(KEYS.recents, next);
  return next;
}
function getLabProgress() {
  return readJson(KEYS.progress, { explored: [], challengesCompleted: {} });
}
function markLabExplored(id) {
  const cur = getLabProgress();
  if (cur.explored.includes(id)) return cur;
  const next = { ...cur, explored: [...cur.explored, id] };
  writeJson(KEYS.progress, next);
  return next;
}
function markChallengeDone(simId, challengeId) {
  const cur = getLabProgress();
  const existing = cur.challengesCompleted[simId] ?? [];
  if (existing.includes(challengeId)) return cur;
  const next = {
    explored: cur.explored.includes(simId) ? cur.explored : [...cur.explored, simId],
    challengesCompleted: {
      ...cur.challengesCompleted,
      [simId]: [...existing, challengeId]
    }
  };
  writeJson(KEYS.progress, next);
  return next;
}
function LabMath({ tex, display = false, className = "" }) {
  const html = reactExports.useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false
      });
    } catch {
      return tex;
    }
  }, [tex, display]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className,
      dangerouslySetInnerHTML: { __html: html }
    }
  );
}
function SimulatorWorkspace({
  meta,
  isFavourite,
  onToggleFavourite,
  onBack,
  onReset,
  onExport,
  completedChallenges,
  onCompleteChallenge,
  controlsPanel,
  bottomExtra,
  fullWidthCanvas = false,
  children
}) {
  const rootRef = reactExports.useRef(null);
  const [isFullscreen, setIsFullscreen] = reactExports.useState(false);
  const [showChallenges, setShowChallenges] = reactExports.useState(false);
  const [revealed, setRevealed] = reactExports.useState({});
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && rootRef.current) {
        await rootRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: rootRef,
      className: cn(
        "p-4 sm:p-6 space-y-5 max-w-[1640px] mx-auto animate-in fade-in duration-200",
        isFullscreen && "bg-background overflow-y-auto h-screen p-5 sm:p-7"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: onBack,
                className: "rounded-xl shrink-0 gap-1.5 text-sm font-semibold hover:bg-muted",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                  "Labs"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-px bg-border/70 hidden sm:block" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg sm:text-xl font-bold tracking-tight text-foreground truncate", children: meta.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "px-2.5 py-0.5 rounded-full text-xs font-semibold border",
                  style: {
                    backgroundColor: `${meta.accentColor}1a`,
                    borderColor: `${meta.accentColor}45`,
                    color: meta.accentColor
                  },
                  children: meta.difficulty
                }
              )
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: [
            meta.challenges.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: showChallenges ? "default" : "outline",
                size: "sm",
                onClick: () => setShowChallenges((v) => !v),
                className: "rounded-xl text-xs font-semibold gap-1.5 h-9",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
                  "Challenge (",
                  completedChallenges.length,
                  "/",
                  meta.challenges.length,
                  ")"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", onClick: onReset, className: "rounded-xl text-xs font-semibold gap-1.5 h-9", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3.5 h-3.5" }),
              " Reset"
            ] }),
            onExport && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", onClick: onExport, className: "rounded-xl text-xs font-semibold gap-1.5 h-9", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3.5 h-3.5" }),
              " Export"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: onToggleFavourite,
                className: cn("rounded-xl h-9 w-9 p-0", isFavourite && "text-amber-500 border-amber-500/40 bg-amber-500/10"),
                title: isFavourite ? "Unfavourite" : "Favourite",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: cn("w-4 h-4", isFavourite && "fill-amber-500") })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: toggleFullscreen,
                className: "rounded-xl h-9 w-9 p-0",
                title: "Fullscreen",
                children: isFullscreen ? /* @__PURE__ */ jsxRuntimeExports.jsx(Minimize2, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        showChallenges && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lab-neu p-4 grid grid-cols-1 md:grid-cols-2 gap-3", children: meta.challenges.map((ch) => {
          const done = completedChallenges.includes(ch.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu-inset p-3.5 space-y-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-relaxed", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineTexText, { text: ch.prompt }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", className: "h-8 text-xs rounded-lg", onClick: () => setRevealed((p) => ({ ...p, [ch.id]: !p[ch.id] })), children: revealed[ch.id] ? "Hide Answer" : "Show Answer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: done ? "secondary" : "default",
                  className: "h-8 text-xs rounded-lg gap-1.5 ml-auto",
                  onClick: () => onCompleteChallenge(ch.id),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                    " ",
                    done ? "Done" : "Mark Done"
                  ]
                }
              )
            ] }),
            revealed[ch.id] && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-600 dark:text-emerald-300 bg-emerald-500/10 rounded-lg px-3 py-2 leading-relaxed", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineTexText, { text: ch.solutionNote }) })
          ] }, ch.id);
        }) }),
        fullWidthCanvas || !controlsPanel ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-12 gap-5 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "xl:col-span-8 space-y-4 min-w-0", children }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "xl:col-span-4 lab-neu p-5 space-y-4 text-sm xl:sticky xl:top-4 max-h-[84vh] overflow-y-auto", children: controlsPanel })
        ] }),
        bottomExtra && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: bottomExtra }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu p-5 sm:p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground", children: "JEE Main & Advanced — Key Formulas & Points" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5", children: meta.edu.formulas.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu-inset px-4 py-3.5 flex flex-col gap-1.5 overflow-x-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground", children: f.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LabMath, { tex: f.expr, className: "text-sm sm:text-[15px] text-foreground" })
          ] }, i)) }),
          (meta.edu.examNotes.length > 0 || meta.edu.mistakes.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-1", children: [
            meta.edu.examNotes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-primary/5 border border-primary/20 p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                " High-Yield JEE Points"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-sm text-foreground/90 leading-relaxed list-disc list-inside", children: meta.edu.examNotes.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineTexText, { text: n }) }, i)) })
            ] }),
            meta.edu.mistakes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-amber-500/5 border border-amber-500/20 p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4" }),
                " Common Traps"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-sm text-foreground/90 leading-relaxed list-disc list-inside", children: meta.edu.mistakes.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineTexText, { text: m }) }, i)) })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function InlineTexText({ text }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: parts.map((part, i) => {
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(LabMath, { tex: part.slice(1, -1) }, i);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(React.Fragment, { children: part }, i);
  }) });
}
const SIMULATOR_COMPONENTS = {
  "periodic-table": React.lazy(() => __vitePreload(() => import("./PeriodicTable3D-BincDxTS.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27]) : void 0)),
  "vsepr": React.lazy(() => __vitePreload(() => import("./VseprExplorer-BL1aiwAx.js"), true ? __vite__mapDeps([28,1,2,3,4,29,30,31,5,32,7,33,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "orbital-bonding": React.lazy(() => __vitePreload(() => import("./OrbitalBondingLab-KXaYFO8x.js"), true ? __vite__mapDeps([34,1,2,3,4,7,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "coordinate-geometry": React.lazy(() => __vitePreload(() => import("./CoordinateGeometry3D-Dm-webCL.js"), true ? __vite__mapDeps([35,1,2,3,4,29,30,36,32,7,33,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "crystal-lattice": React.lazy(() => __vitePreload(() => import("./CrystalLattice-DHGA5rSx.js"), true ? __vite__mapDeps([37,1,2,3,4,31,30,29,5,32,7,33,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "projectile-motion": React.lazy(() => __vitePreload(() => import("./ProjectileMotion-FaKEKS6S.js"), true ? __vite__mapDeps([38,1,2,3,4,31,30,29,39,12,9,10,11,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "ray-optics": React.lazy(() => __vitePreload(() => import("./RayOptics-D5m9n-7P.js"), true ? __vite__mapDeps([40,1,2,3,4,31,30,29,39,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "waves-shm": React.lazy(() => __vitePreload(() => import("./WaveShm-CC0kd6Zh.js"), true ? __vite__mapDeps([41,1,2,3,4,31,30,29,39,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "circuit-builder": React.lazy(() => __vitePreload(() => import("./CircuitBuilder-BGswpGLC.js"), true ? __vite__mapDeps([42,1,2,3,4,29,30,39,13,43,9,10,11,12,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "organic-reactions": React.lazy(() => __vitePreload(() => import("./OrganicReactionMap-jMAz2VEX.js"), true ? __vite__mapDeps([44,1,2,3,4,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "function-grapher": React.lazy(() => __vitePreload(() => import("./FunctionGrapher-CePK9fZr.js"), true ? __vite__mapDeps([45,1,2,3,4,31,30,29,46,43,13,9,10,11,12,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0)),
  "conic-sections": React.lazy(() => __vitePreload(() => import("./ConicSections-BDdNyluz.js"), true ? __vite__mapDeps([47,1,2,3,4,31,30,29,36,46,9,10,11,12,13,14,15,16,17,18,19,6,24,25,26,8,20,21,22,23,27]) : void 0))
};
const SIM_ICONS = {
  "periodic-table": Atom,
  "vsepr": FlaskConical,
  "orbital-bonding": Orbit,
  "coordinate-geometry": Compass,
  "crystal-lattice": Grid3x3,
  "projectile-motion": Zap,
  "ray-optics": Sparkles,
  "waves-shm": Waves,
  "circuit-builder": CircuitBoard,
  "organic-reactions": Network,
  "function-grapher": ChartLine,
  "conic-sections": Orbit
};
function ToolsLabDashboard({ onExit }) {
  const { selectedGoal, setGoalSelectionOpen } = useAppContext();
  const isEligible = reactExports.useMemo(() => isCbtEligible(selectedGoal), [selectedGoal]);
  const [activeSimId, setActiveSimId] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("all");
  const [favourites, setFavourites] = reactExports.useState(() => getLabFavourites());
  const [recents, setRecents] = reactExports.useState(() => getLabRecents());
  const [progress, setProgress] = reactExports.useState(() => getLabProgress());
  if (!isEligible) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[75vh] flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu max-w-md w-full p-8 text-center space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-500 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "JEE Tools Restricted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
          "Available for ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "JEE Class 11, Class 12, and Dropper" }),
          " students only."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2.5 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", onClick: onExit, className: "rounded-xl gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          " Back"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setGoalSelectionOpen(true), className: "rounded-xl text-sm font-semibold", children: "Switch Goal to JEE" })
      ] })
    ] }) });
  }
  const openSimulator = (id) => {
    setActiveSimId(id);
    setRecents(recordLabRecent(id));
    setProgress(markLabExplored(id));
  };
  if (activeSimId) {
    const meta = getSimulatorById(activeSimId);
    const Comp = SIMULATOR_COMPONENTS[activeSimId];
    if (meta && Comp) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        reactExports.Suspense,
        {
          fallback: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[60vh] flex flex-col items-center justify-center gap-3 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 animate-spin text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium", children: [
              "Loading ",
              meta.title,
              "..."
            ] })
          ] }),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Comp,
            {
              meta,
              isFavourite: favourites.includes(meta.id),
              onToggleFavourite: () => setFavourites(toggleLabFavourite(meta.id)),
              onBack: () => setActiveSimId(null),
              completedChallenges: progress.challengesCompleted[meta.id] ?? [],
              onCompleteChallenge: (chId) => setProgress(markChallengeDone(meta.id, chId))
            }
          )
        }
      );
    }
  }
  const filtered = SIMULATOR_REGISTRY.filter((s) => {
    if (category === "favourites" && !favourites.includes(s.id)) return false;
    if (category !== "all" && category !== "favourites" && s.category !== category) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${s.title} ${s.shortDesc} ${s.subject} ${s.topic} ${s.tags.join(" ")}`.toLowerCase().includes(q);
  });
  const recentSims = recents.map(getSimulatorById).filter(Boolean);
  const exploredPct = Math.round(progress.explored.length / SIMULATOR_REGISTRY.length * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-3d-stage p-5 sm:p-8 max-w-7xl mx-auto space-y-7 animate-in fade-in duration-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: onExit,
            className: "inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Others"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-foreground", children: "Interactive Learning Lab" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "Clean, JEE Main & Advanced visual tools — ",
          progress.explored.length,
          "/",
          SIMULATOR_REGISTRY.length,
          " explored (",
          exploredPct,
          "%)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full md:w-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Search tools...",
            className: "pl-10 h-11 rounded-2xl lab-neu-inset border-0 text-sm"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [
      LAB_CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setCategory(c.id),
          className: `px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${category === c.id ? "bg-primary text-primary-foreground shadow-sm" : "lab-neu text-foreground hover:border-primary/40"}`,
          children: c.label
        },
        c.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setCategory(category === "favourites" ? "all" : "favourites"),
          className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${category === "favourites" ? "bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-300" : "lab-neu text-foreground"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `w-4 h-4 ${category === "favourites" ? "fill-amber-500 text-amber-500" : ""}` }),
            "Saved (",
            favourites.length,
            ")"
          ]
        }
      )
    ] }),
    recentSims.length > 0 && category === "all" && !search && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 overflow-x-auto pb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
        " Recent"
      ] }),
      recentSims.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => openSimulator(s.id),
          className: "shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl lab-neu text-xs font-semibold text-foreground hover:border-primary/40 cursor-pointer",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full", style: { backgroundColor: s.accentColor } }),
            s.title
          ]
        },
        s.id
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: filtered.map((sim, idx) => {
      const Icon = SIM_ICONS[sim.id] ?? FlaskConical;
      const isFav = favourites.includes(sim.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.18, delay: idx * 0.025 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              onClick: () => openSimulator(sim.id),
              className: "lab-neu lab-neu-interactive h-full p-5 flex flex-col justify-between gap-4 cursor-pointer group",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-11 h-11 rounded-xl flex items-center justify-center border",
                        style: {
                          backgroundColor: `${sim.accentColor}1a`,
                          borderColor: `${sim.accentColor}40`
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5", style: { color: sim.accentColor } })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                          setFavourites(toggleLabFavourite(sim.id));
                        },
                        className: "p-2 rounded-xl hover:bg-muted transition-colors cursor-pointer",
                        title: isFav ? "Remove from saved" : "Save",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `w-4 h-4 ${isFav ? "fill-amber-500 text-amber-500" : "text-muted-foreground"}` })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-foreground group-hover:text-primary transition-colors", children: sim.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed line-clamp-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineTexText, { text: sim.shortDesc }) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border/50 text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    sim.subject,
                    " · ",
                    sim.difficulty
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-primary group-hover:translate-x-0.5 transition-transform", children: [
                    "Open ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                  ] })
                ] })
              ]
            }
          )
        },
        sim.id
      );
    }) }),
    filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lab-neu text-center py-12 text-sm text-muted-foreground", children: "No matching tools found." })
  ] });
}
const ToolsLabDashboard$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ToolsLabDashboard
}, Symbol.toStringTag, { value: "Module" }));
export {
  Grid3x3 as G,
  Orbit as O,
  SimulatorWorkspace as S,
  ToolsLabDashboard$1 as T
};
