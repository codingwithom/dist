import { d as useAppContext, j as jsxRuntimeExports, x as Search, I as Input, aI as TriangleAlert, l as Sparkles } from "./index-CD1F3kke.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-DqGBT1aO.js";
import "./vendor-firebase-C_hAKoH5.js";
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
const REACTION_NODES = [
  { id: "alkane", label: "Alkane", formula: "R–H", group: "Hydrocarbon", x: 90, y: 120, color: "#64748b", oxidationNote: "Lowest C oxidation state (-4 in CH₄)" },
  { id: "haloalkane", label: "Haloalkane", formula: "R–X", group: "Haloalkane", x: 250, y: 55, color: "#8b5cf6", oxidationNote: "Electrophilic α-carbon" },
  { id: "alkene", label: "Alkene", formula: "R–CH=CH₂", group: "Hydrocarbon", x: 250, y: 210, color: "#06b6d4", oxidationNote: "π-bond rich nucleophile" },
  { id: "alcohol", label: "Alcohol", formula: "R–OH", group: "Alcohol / Phenol / Ether", x: 455, y: 210, color: "#10b981", oxidationNote: "1° → Aldehyde/Acid, 2° → Ketone" },
  { id: "ketone", label: "Ketone", formula: "R–CO–R'", group: "Aldehyde / Ketone", x: 455, y: 375, color: "#f59e0b", oxidationNote: "Resists mild oxidation" },
  { id: "aldehyde", label: "Aldehyde", formula: "R–CHO", group: "Aldehyde / Ketone", x: 645, y: 210, color: "#f97316", oxidationNote: "Gives Tollens' & Fehling's tests" },
  { id: "acid", label: "Carboxylic Acid", formula: "R–COOH", group: "Carboxylic Acid", x: 810, y: 210, color: "#ef4444", oxidationNote: "Highest common org. C state (+3)" },
  { id: "ester", label: "Ester", formula: "R–COOR'", group: "Ester", x: 810, y: 375, color: "#ec4899", oxidationNote: "Acid derivative (fruity odor)" },
  { id: "amine", label: "Amine", formula: "R–NH₂", group: "Amine", x: 90, y: 350, color: "#3b82f6", oxidationNote: "Basic Lewis base" }
];
const ORGANIC_REACTIONS = [
  {
    id: "alkane-to-haloalkane",
    from: "alkane",
    to: "haloalkane",
    name: "Free Radical Halogenation",
    reactant: "Alkane (R–H)",
    product: "Alkyl Halide (R–X)",
    reagents: "Cl₂ / Br₂",
    conditions: "UV light (hν) or Δ (250–400 °C)",
    reactionType: "Substitution",
    mechanism: "Free-radical chain substitution (Initiation, Propagation, Termination)",
    equation: "CH₄ + Cl₂ —(hν)→ CH₃Cl + HCl",
    bondsBroken: "C–H, X–X",
    bondsFormed: "C–X, H–X",
    exceptions: "F₂ reacts explosively; I₂ is reversible/unfavorable without oxidizing agents (HIO₃/HNO₃). Br₂ is far more regioselective (3° > 2° > 1°) than Cl₂.",
    jeeNote: "Classic NCERT Hydrocarbon reaction: rate of abstraction follows radical stability (allylic/benzylic > 3° > 2° > 1°).",
    group: "Hydrocarbon"
  },
  {
    id: "haloalkane-to-alkene",
    from: "haloalkane",
    to: "alkene",
    name: "β-Elimination (Dehydrohalogenation)",
    reactant: "Haloalkane (R–CH₂–CH₂–X)",
    product: "Alkene (R–CH=CH₂)",
    reagents: "Alcoholic KOH (alc. KOH)",
    conditions: "Heat (Δ)",
    reactionType: "Elimination",
    mechanism: "E2 concerted anti-periplanar elimination",
    equation: "CH₃–CH₂–Br + alc. KOH —(Δ)→ CH₂=CH₂ + KBr + H₂O",
    bondsBroken: "Cα–X, Cβ–H",
    bondsFormed: "C=C (π), O–H",
    exceptions: "Bulky base (t-BuOK) or poor leaving group (F⁻) favors Hofmann (less substituted) product over Zaitsev (more substituted) product.",
    jeeNote: "Do not confuse alc. KOH (elimination → alkene) with aq. KOH (SN2 substitution → alcohol).",
    group: "Haloalkane"
  },
  {
    id: "haloalkane-to-alcohol",
    from: "haloalkane",
    to: "alcohol",
    name: "Nucleophilic Substitution (Hydrolysis)",
    reactant: "Haloalkane (R–X)",
    product: "Alcohol (R–OH)",
    reagents: "Aqueous KOH / NaOH (or moist Ag₂O)",
    conditions: "Warm / Δ",
    reactionType: "Substitution",
    mechanism: "SN2 (1° halides, Walden inversion) or SN1 (3° halides, racemization)",
    equation: "R–CH₂–Cl + aq. KOH —(Δ)→ R–CH₂–OH + KCl",
    bondsBroken: "C–X",
    bondsFormed: "C–OH",
    exceptions: "Aryl and vinyl halides resist SN1/SN2 under mild conditions due to partial double-bond character from resonance.",
    jeeNote: "Polar aprotic solvents (DMSO, acetone) accelerate SN2; polar protic solvents accelerate SN1.",
    group: "Haloalkane"
  },
  {
    id: "alkene-to-alkane",
    from: "alkene",
    to: "alkane",
    name: "Catalytic Hydrogenation",
    reactant: "Alkene (R–CH=CH₂)",
    product: "Alkane (R–CH₂–CH₃)",
    reagents: "H₂",
    conditions: "Ni / Pd / Pt catalyst (Raney Ni at 200 °C or Pd/Pt at RT)",
    reactionType: "Addition (Reduction)",
    mechanism: "Heterogeneous syn-addition on metal surface",
    equation: "CH₂=CH₂ + H₂ —(Ni/Δ)→ CH₃–CH₃",
    bondsBroken: "C=C (π), H–H",
    bondsFormed: "Two C–H bonds (syn)",
    exceptions: "Strongly hindered alkenes react slower. Lindlar's catalyst stops alkynes at cis-alkene rather than alkane.",
    jeeNote: "Exothermic reaction — heat of hydrogenation is inversely proportional to alkene stability (hyperconjugation).",
    group: "Hydrocarbon"
  },
  {
    id: "alkene-to-alcohol",
    from: "alkene",
    to: "alcohol",
    name: "Hydration of Alkenes",
    reactant: "Alkene",
    product: "Alcohol",
    reagents: "H₂O / H₂SO₄ (acid-cat.) OR BH₃·THF then H₂O₂/OH⁻",
    conditions: "Dilute H₂SO₄ (Markovnikov) or Hydroboration-Oxidation (Anti-Markovnikov)",
    reactionType: "Addition",
    mechanism: "Electrophilic addition (carbocation, rearrangement possible) vs concerted syn-HBO (no rearrangement)",
    equation: "CH₃–CH=CH₂ + H₂O —(H⁺)→ CH₃–CH(OH)–CH₃",
    bondsBroken: "C=C (π), H–OH",
    bondsFormed: "C–H, C–OH",
    exceptions: "Acid-catalyzed hydration undergoes 1,2-hydride/methyl shifts. Use Oxymercuration-Demercuration (Hg(OAc)₂/H₂O then NaBH₄) for Markovnikov WITHOUT rearrangement.",
    jeeNote: "Top JEE favorite comparison: H⁺/H₂O (rearranged M) vs Hg(OAc)₂/NaBH₄ (no rearr. M) vs BH₃/H₂O₂/OH⁻ (syn Anti-M).",
    group: "Hydrocarbon"
  },
  {
    id: "alcohol-to-alkene",
    from: "alcohol",
    to: "alkene",
    name: "Acid-Catalyzed Dehydration",
    reactant: "Alcohol (R–CH₂–CH₂–OH)",
    product: "Alkene",
    reagents: "Conc. H₂SO₄ or H₃PO₄ (or Al₂O₃)",
    conditions: "170 °C (443 K) for 1° alcohols; lower T for 2°/3°",
    reactionType: "Elimination",
    mechanism: "E1 (via carbocation, rearrangement possible) for 2°/3°; E2/E1 for 1°",
    equation: "CH₃–CH₂–OH —(conc. H₂SO₄, 443 K)→ CH₂=CH₂ + H₂O",
    bondsBroken: "Cα–O, Cβ–H",
    bondsFormed: "C=C (π), H–OH",
    exceptions: "At 140 °C (413 K), ethanol gives diethyl ether (Williamson-like SN2 dehydration) instead of ethene!",
    jeeNote: "Ease of dehydration follows carbocation stability: 3° > 2° > 1°. Watch out for ring expansion (e.g. 5→6 membered).",
    group: "Alcohol / Phenol / Ether"
  },
  {
    id: "alcohol-to-aldehyde",
    from: "alcohol",
    to: "aldehyde",
    name: "Controlled Oxidation (1° Alcohol)",
    reactant: "1° Alcohol (R–CH₂–OH)",
    product: "Aldehyde (R–CHO)",
    reagents: "PCC (Pyridinium Chlorochromate) in CH₂Cl₂",
    conditions: "Anhydrous conditions, room temperature",
    reactionType: "Oxidation",
    mechanism: "Chromate ester formation followed by E2-like elimination",
    equation: "R–CH₂–OH —(PCC / CH₂Cl₂)→ R–CHO",
    bondsBroken: "O–H, Cα–H",
    bondsFormed: "C=O (π)",
    exceptions: "Using aqueous strong oxidants (KMnO₄, Jones CrO₃/H₂SO₄, K₂Cr₂O₇/H⁺) over-oxidizes 1° alcohols all the way to carboxylic acids.",
    jeeNote: "Cu/573 K (catalytic dehydrogenation) also converts 1° alcohols → aldehydes and 2° → ketones, while 3° dehydrates to alkenes.",
    group: "Alcohol / Phenol / Ether"
  },
  {
    id: "alcohol-to-ketone",
    from: "alcohol",
    to: "ketone",
    name: "Oxidation of 2° Alcohol",
    reactant: "2° Alcohol (R–CH(OH)–R')",
    product: "Ketone (R–CO–R')",
    reagents: "PCC, CrO₃, or K₂Cr₂O₇ / H₂SO₄",
    conditions: "Room temp to gentle warming",
    reactionType: "Oxidation",
    mechanism: "Chromate ester elimination",
    equation: "CH₃–CH(OH)–CH₃ —(CrO₃)→ CH₃–CO–CH₃",
    bondsBroken: "O–H, Cα–H",
    bondsFormed: "C=O (π)",
    exceptions: "3° alcohols lack an α-hydrogen and do not oxidize under mild conditions.",
    jeeNote: "Methyl ketones (CH₃–CO–R) and ethanol/2-alkanols (CH₃–CH(OH)–R) give positive yellow Iodoform test (I₂/NaOH → CHI₃).",
    group: "Alcohol / Phenol / Ether"
  },
  {
    id: "aldehyde-to-acid",
    from: "aldehyde",
    to: "acid",
    name: "Aldehyde Oxidation",
    reactant: "Aldehyde (R–CHO)",
    product: "Carboxylic Acid (R–COOH)",
    reagents: "KMnO₄/H⁺, K₂Cr₂O₇/H⁺, Tollens' [Ag(NH₃)₂]⁺, or Fehling's Cu²⁺",
    conditions: "Warming",
    reactionType: "Oxidation",
    mechanism: "Hydrate oxidation / single-electron or hydride transfer",
    equation: "R–CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R–COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O",
    bondsBroken: "C–H (aldehydic)",
    bondsFormed: "C–O (hydroxyl)",
    exceptions: "Fehling's solution oxidizes aliphatic aldehydes but does NOT oxidize aromatic aldehydes (like benzaldehyde).",
    jeeNote: "Tollens' test gives a silver mirror with both aliphatic and aromatic aldehydes (and HCOOH), distinguishing them from ketones.",
    group: "Aldehyde / Ketone"
  },
  {
    id: "acid-to-ester",
    from: "acid",
    to: "ester",
    name: "Fischer Esterification",
    reactant: "Carboxylic Acid + Alcohol",
    product: "Ester + Water",
    reagents: "R'–OH, catalytic conc. H₂SO₄",
    conditions: "Reflux (Δ); equilibrium-controlled",
    reactionType: "Nucleophilic Acyl Substitution (Condensation)",
    mechanism: "Tetrahedral intermediate formation + proton transfers + H₂O loss",
    equation: "CH₃COOH + C₂H₅OH ⇌(H⁺, Δ) CH₃COOC₂H₅ + H₂O",
    bondsBroken: "C–OH (from acid!), O–H (from alcohol!)",
    bondsFormed: "C–OR', H–OH",
    exceptions: "Sterically hindered alcohols or acids react slowly. Confirmed by ¹⁸O isotopic labeling: the ¹⁸O from R'–¹⁸OH ends up in the ester.",
    jeeNote: "JEE frequently tests the mechanism question: which bond breaks? The acyl C–OH bond of the acid breaks, NOT the alcohol C–O bond.",
    group: "Carboxylic Acid"
  },
  {
    id: "haloalkane-to-amine",
    from: "haloalkane",
    to: "amine",
    name: "Gabriel Phthalimide / Ammonolysis",
    reactant: "1° Haloalkane (R–X)",
    product: "1° Amine (R–NH₂)",
    reagents: "Potassium phthalimide → aq. NaOH (Gabriel) or excess NH₃",
    conditions: "Heat (Δ)",
    reactionType: "Nucleophilic Substitution (SN2)",
    mechanism: "SN2 displacement followed by hydrolysis",
    equation: "R–X + excess NH₃ —(Δ)→ R–NH₂ + NH₄X",
    bondsBroken: "C–X, N–H",
    bondsFormed: "C–N",
    exceptions: "Gabriel synthesis yields pure 1° aliphatic amines only — aryl halides (e.g. bromobenzene) and 3° alkyl halides do NOT work.",
    jeeNote: "Direct ammonolysis with limited NH₃ produces a mixture of 1°, 2°, 3° amines and quaternary ammonium salt.",
    group: "Amine"
  },
  {
    id: "amine-to-alcohol",
    from: "amine",
    to: "alcohol",
    name: "Diazotization & Hydrolysis (1° Aliphatic Amine)",
    reactant: "1° Aliphatic Amine (R–NH₂)",
    product: "Alcohol (R–OH) + N₂↑",
    reagents: "NaNO₂ + dil. HCl (HNO₂)",
    conditions: "0–5 °C then warm",
    reactionType: "Diazotization / Substitution",
    mechanism: "Unstable alkyl diazonium ion loses N₂ → carbocation → trapped by H₂O",
    equation: "R–NH₂ + HNO₂ → R–OH + N₂↑ + H₂O",
    bondsBroken: "C–N",
    bondsFormed: "C–O, N≡N",
    exceptions: "Carbocation rearrangements can occur! Contrast with aniline (Ph–NH₂), which forms a stable benzene diazonium salt (PhN₂⁺Cl⁻) at 0–5 °C.",
    jeeNote: "Classic NCERT test to distinguish aliphatic 1° amines (effervescence of N₂) from aromatic 1° amines (dye test after coupling).",
    group: "Amine"
  }
];
function OrganicReactionMap(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const [selected, setSelected] = reactExports.useState(ORGANIC_REACTIONS[4]);
  const [query, setQuery] = reactExports.useState("");
  const [groupFilter, setGroupFilter] = reactExports.useState("All");
  const filtered = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORGANIC_REACTIONS.filter((r) => {
      if (groupFilter !== "All" && r.group !== groupFilter) return false;
      if (!q) return true;
      return `${r.name} ${r.reactant} ${r.product} ${r.reagents} ${r.mechanism} ${r.group}`.toLowerCase().includes(q);
    });
  }, [query, groupFilter]);
  const nodeMap = reactExports.useMemo(() => new Map(REACTION_NODES.map((n) => [n.id, n])), []);
  const reset = () => {
    setQuery("");
    setGroupFilter("All");
    setSelected(ORGANIC_REACTIONS[4]);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3.5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold uppercase text-primary", children: selected.reactionType }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-black text-foreground", children: selected.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs bg-card p-2 rounded-lg border border-border/60 break-words", children: selected.equation }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Reactant:" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: selected.reactant })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Product:" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: selected.product })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Reagents:" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: selected.reagents })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Conditions:" }),
            " ",
            selected.conditions
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Mechanism:" }),
            " ",
            selected.mechanism
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-1.5 pt-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-red-500/10 border border-red-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-red-500", children: "Bonds Broken" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono", children: selected.bondsBroken })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-emerald-600 dark:text-emerald-400", children: "Bonds Formed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono", children: selected.bondsFormed })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-0.5 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
            " Exceptions & Regioselectivity"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/90 leading-relaxed", children: selected.exceptions })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-card border border-border/60 space-y-0.5 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-bold text-primary flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
            " NCERT / JEE Note"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: selected.jeeNote })
        ] })
      ] }) }),
      bottomExtra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: query,
                onChange: (e) => setQuery(e.target.value),
                placeholder: "Search by reagent (PCC, KOH), reaction, or group...",
                className: "pl-8 h-8 text-xs"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: groupFilter,
              onChange: (e) => setGroupFilter(e.target.value),
              className: "h-8 rounded-lg border border-border bg-background px-2 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: "All Functional Groups" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Hydrocarbon", children: "Hydrocarbons" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Haloalkane", children: "Haloalkanes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Alcohol / Phenol / Ether", children: "Alcohols, Phenols & Ethers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Aldehyde / Ketone", children: "Aldehydes & Ketones" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Carboxylic Acid", children: "Carboxylic Acids" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Amine", children: "Amines" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2", children: filtered.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => setSelected(r),
            className: `text-left p-2.5 rounded-xl border transition-all cursor-pointer text-xs ${selected.id === r.id ? "border-primary bg-primary/10" : "border-border/70 bg-muted/20 hover:border-primary/40"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground truncate", children: r.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                r.reactant,
                " → ",
                r.product
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-mono text-primary truncate mt-0.5", children: r.reagents })
            ]
          },
          r.id
        )) })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu overflow-hidden shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 border-b border-border/60 text-xs text-muted-foreground", children: "Click any reaction arrow to inspect verified reagents, mechanisms, bond changes & exceptions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 900 460", className: "w-full h-[430px] block", style: { background: isDark ? "#07131d" : "#f7fbff" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("marker", { id: "org-arrow", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#64748b" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("marker", { id: "org-arrow-active", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#0ea5e9" }) })
          ] }),
          ORGANIC_REACTIONS.map((r) => {
            const a = nodeMap.get(r.from);
            const b = nodeMap.get(r.to);
            if (!a || !b) return null;
            const isSel = selected.id === r.id;
            const hasReverse = ORGANIC_REACTIONS.some((x) => x.from === r.to && x.to === r.from);
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const len = Math.max(1, Math.hypot(dx, dy));
            const ux = dx / len;
            const uy = dy / len;
            const curve = hasReverse ? 28 : 0;
            const mx = (a.x + b.x) / 2 - uy * curve;
            const my = (a.y + b.y) / 2 + ux * curve;
            const sx = a.x + ux * 46;
            const sy = a.y + uy * 26;
            const ex = b.x - ux * 48;
            const ey = b.y - uy * 28;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "cursor-pointer", onClick: () => setSelected(r), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`,
                  fill: "none",
                  stroke: isSel ? "#0ea5e9" : isDark ? "#475569" : "#94a3b8",
                  strokeWidth: isSel ? 3.5 : 2,
                  markerEnd: isSel ? "url(#org-arrow-active)" : "url(#org-arrow)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`, fill: "none", stroke: "transparent", strokeWidth: 18 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: mx - 36, y: my - 9, width: 72, height: 17, rx: 5, fill: isSel ? "#0ea5e9" : isDark ? "#0f172a" : "#ffffff", stroke: isSel ? "#0ea5e9" : "#64748b", strokeWidth: 0.9 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: mx, y: my + 3, textAnchor: "middle", fontSize: 8.5, fontWeight: "bold", fill: isSel ? "#ffffff" : isDark ? "#cbd5e1" : "#334155", children: r.reagents.split(" ")[0].slice(0, 12) })
            ] }, r.id);
          }),
          REACTION_NODES.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "rect",
              {
                x: n.x - 52,
                y: n.y - 26,
                width: 104,
                height: 52,
                rx: 12,
                fill: isDark ? "#0f172a" : "#ffffff",
                stroke: n.color,
                strokeWidth: 2.4
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: n.x, y: n.y - 4, textAnchor: "middle", fontSize: 11, fontWeight: "bold", fill: n.color, children: n.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: n.x, y: n.y + 13, textAnchor: "middle", fontSize: 10, fontFamily: "monospace", fill: isDark ? "#cbd5e1" : "#334155", children: n.formula })
          ] }, n.id))
        ] })
      ] })
    }
  );
}
export {
  OrganicReactionMap as default
};
