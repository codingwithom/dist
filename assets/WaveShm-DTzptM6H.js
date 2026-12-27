import { d as useAppContext, j as jsxRuntimeExports, B as Button, P as Pause, f as Play } from "./index-QT2sRVcg.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { S as Slider } from "./slider-DJ3hAugD.js";
import { S as Switch, L as Label } from "./label-DM1MHAgk.js";
import { b as computeOrganPipe, w as waveDisplacement } from "./physicsEngine-Dq0skiwr.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ip-kGABg.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./QuestionsPage-B5m4VCxx.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-D9N_Efwx.js";
import "./trash-2-BV5oMKIS.js";
import "./info-z7ZZ4zSN.js";
import "./ellipsis-vertical-DLYlaCV6.js";
import "./trophy-e8bIPI-E.js";
import "./clock-ojw7Ckg3.js";
import "./circle-check-BM6xFHTb.js";
import "./circle-x-CyJOMOlE.js";
import "./arrow-right-B1vSl28U.js";
import "./camera-CTAWEMkB.js";
import "./star-B4m7qQ94.js";
import "./minimize-2-C42oanpK.js";
import "./OthersPage-CC-gsyj2.js";
import "./badge-D6LoTEtz.js";
import "./refresh-cw-CINz4M-f.js";
import "./folder-open-CX8IoCwS.js";
import "./download-CQ7IMoes.js";
import "./waves-q2xMJjBC.js";
function WaveShm(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const canvasRef = reactExports.useRef(null);
  const [tab, setTab] = reactExports.useState("superposition");
  const [w1, setW1] = reactExports.useState({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: 1 });
  const [w2, setW2] = reactExports.useState({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: 1 });
  const [showW1, setShowW1] = reactExports.useState(true);
  const [showW2, setShowW2] = reactExports.useState(true);
  const [playing, setPlaying] = reactExports.useState(true);
  const [t, setT] = reactExports.useState(0);
  const [pipeType, setPipeType] = reactExports.useState("open");
  const [pipeLength, setPipeLength] = reactExports.useState(1);
  const [soundSpeed, setSoundSpeed] = reactExports.useState(340);
  const [modeIndex, setModeIndex] = reactExports.useState(1);
  const pipeMetrics = reactExports.useMemo(
    () => computeOrganPipe(pipeType, pipeLength, soundSpeed, modeIndex),
    [pipeType, pipeLength, soundSpeed, modeIndex]
  );
  reactExports.useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      setT((p) => p + dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(260, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = isDark ? "#07131d" : "#f7fbff";
    ctx.fillRect(0, 0, w, h);
    const midY = h / 2;
    if (tab === "superposition") {
      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.28)" : "rgba(30,41,59,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();
      const scaleY = 26;
      const xRange = 12;
      const draw = (fn, color, lw, dashed = false) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 260; i++) {
          const x = i / 260 * xRange;
          const px = i / 260 * w;
          const py = midY - fn(x) * scaleY;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      };
      if (showW1) draw((x) => waveDisplacement(w1, x, t), "#0ea5e9", 1.7, true);
      if (showW2) draw((x) => waveDisplacement(w2, x, t), "#f97316", 1.7, true);
      draw((x) => waveDisplacement(w1, x, t) + waveDisplacement(w2, x, t), "#10b981", 3);
      const partX = xRange / 2;
      const partY = waveDisplacement(w1, partX, t) + waveDisplacement(w2, partX, t);
      ctx.fillStyle = "#eab308";
      ctx.beginPath();
      ctx.arc(w / 2, midY - partY * scaleY, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const padX = 64;
      const pipeW = w - padX * 2;
      const pipeH = 120;
      const topY = midY - pipeH / 2;
      ctx.fillStyle = isDark ? "rgba(56,189,248,0.08)" : "rgba(14,165,233,0.1)";
      ctx.fillRect(padX, topY, pipeW, pipeH);
      ctx.strokeStyle = isDark ? "#cbd5e1" : "#0f172a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(padX, topY);
      ctx.lineTo(padX + pipeW, topY);
      ctx.moveTo(padX, topY + pipeH);
      ctx.lineTo(padX + pipeW, topY + pipeH);
      if (pipeType === "closed") {
        ctx.moveTo(padX, topY);
        ctx.lineTo(padX, topY + pipeH);
      }
      ctx.stroke();
      const k = 2 * Math.PI / pipeMetrics.wavelength;
      const osc = Math.cos(t * 2 * Math.PI * 0.9);
      const drawStanding = (factor, color, lw) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const xNorm = i / 180 * pipeMetrics.length;
          const spatial = pipeType === "open" ? Math.cos(k * xNorm) : Math.sin(k * xNorm);
          const px = padX + i / 180 * pipeW;
          const py = midY - spatial * factor * (pipeH * 0.42);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      };
      drawStanding(1, "rgba(14,165,233,0.35)", 1.5);
      drawStanding(-1, "rgba(14,165,233,0.35)", 1.5);
      drawStanding(osc, "#10b981", 3);
      pipeMetrics.nodes.forEach((nx) => {
        const px = padX + nx / pipeMetrics.length * pipeW;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(px, midY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 11px monospace";
        ctx.fillText("N", px - 4, topY - 10);
      });
      pipeMetrics.antinodes.forEach((ax) => {
        const px = padX + ax / pipeMetrics.length * pipeW;
        ctx.fillStyle = "#0ea5e9";
        ctx.beginPath();
        ctx.arc(px, midY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 11px monospace";
        ctx.fillText("A", px - 4, topY + pipeH + 18);
      });
    }
  }, [tab, w1, w2, showW1, showW2, t, pipeType, pipeMetrics, isDark]);
  const applyDemo = (demo) => {
    setTab("superposition");
    if (demo === "constructive") {
      setW1({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: 1 });
      setW2({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: 1 });
    } else if (demo === "destructive") {
      setW1({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: 1 });
      setW2({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 180, direction: 1 });
    } else if (demo === "beats") {
      setW1({ amplitude: 1.8, frequency: 1, wavelength: 3.6, phaseDeg: 0, direction: 1 });
      setW2({ amplitude: 1.8, frequency: 1.25, wavelength: 2.9, phaseDeg: 0, direction: 1 });
    } else if (demo === "standing") {
      setW1({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: 1 });
      setW2({ amplitude: 2, frequency: 1, wavelength: 4, phaseDeg: 0, direction: -1 });
    }
  };
  const reset = () => {
    setTab("superposition");
    applyDemo("constructive");
    setPipeType("open");
    setPipeLength(1);
    setSoundSpeed(340);
    setModeIndex(1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: reset,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab("superposition"), className: `py-2 rounded-xl font-bold border cursor-pointer ${tab === "superposition" ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60"}`, children: "Wave Superposition" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab("organ-pipe"), className: `py-2 rounded-xl font-bold border cursor-pointer ${tab === "organ-pipe" ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60"}`, children: "Organ Pipe" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "outline", className: "w-full rounded-xl gap-1.5 h-8", onClick: () => setPlaying((v) => !v), children: [
          playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5" }),
          playing ? "Pause Animation" : "Resume Animation"
        ] }),
        tab === "superposition" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: ["constructive", "destructive", "beats", "standing"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => applyDemo(d), className: "py-1.5 rounded-lg bg-muted hover:bg-primary/15 text-xs font-bold capitalize cursor-pointer", children: d }, d)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-2.5 rounded-xl border border-sky-500/30 bg-sky-500/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sky-500", children: "Wave 1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showW1, onCheckedChange: setShowW1 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Amplitude A₁" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: w1.amplitude.toFixed(1) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w1.amplitude], min: 0, max: 3, step: 0.1, onValueChange: ([v]) => setW1((c) => ({ ...c, amplitude: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Frequency f₁" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                w1.frequency.toFixed(2),
                " Hz"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w1.frequency], min: 0.2, max: 3, step: 0.05, onValueChange: ([v]) => setW1((c) => ({ ...c, frequency: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Wavelength λ₁" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                w1.wavelength.toFixed(1),
                " m"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w1.wavelength], min: 1, max: 10, step: 0.2, onValueChange: ([v]) => setW1((c) => ({ ...c, wavelength: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Phase φ₁" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                w1.phaseDeg,
                "°"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w1.phaseDeg], min: 0, max: 360, step: 15, onValueChange: ([v]) => setW1((c) => ({ ...c, phaseDeg: v })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-2.5 rounded-xl border border-orange-500/30 bg-orange-500/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-orange-500", children: "Wave 2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showW2, onCheckedChange: setShowW2 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Amplitude A₂" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: w2.amplitude.toFixed(1) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w2.amplitude], min: 0, max: 3, step: 0.1, onValueChange: ([v]) => setW2((c) => ({ ...c, amplitude: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Frequency f₂" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                w2.frequency.toFixed(2),
                " Hz"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w2.frequency], min: 0.2, max: 3, step: 0.05, onValueChange: ([v]) => setW2((c) => ({ ...c, frequency: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Phase φ₂" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                w2.phaseDeg,
                "°"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [w2.phaseDeg], min: 0, max: 360, step: 15, onValueChange: ([v]) => setW2((c) => ({ ...c, phaseDeg: v })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Opposite direction (Standing Wave)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: w2.direction === -1, onCheckedChange: (c) => setW2((prev) => ({ ...prev, direction: c ? -1 : 1 })) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5 lab-neu-inset font-mono text-xs space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "v₁ = ",
              (w1.frequency * w1.wavelength).toFixed(2),
              " m/s · v₂ = ",
              (w2.frequency * w2.wavelength).toFixed(2),
              " m/s"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "f_beat = |f₁ − f₂| = ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                Math.abs(w1.frequency - w2.frequency).toFixed(2),
                " Hz"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Δφ = ",
              Math.abs(w1.phaseDeg - w2.phaseDeg),
              "°"
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPipeType("open"), className: `py-1.5 rounded-lg font-bold border cursor-pointer ${pipeType === "open" ? "bg-primary text-primary-foreground border-primary" : "border-border/60"}`, children: "Open Pipe" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPipeType("closed"), className: `py-1.5 rounded-lg font-bold border cursor-pointer ${pipeType === "closed" ? "bg-primary text-primary-foreground border-primary" : "border-border/60"}`, children: "Closed Pipe" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mode (Overtone + 1)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Mode ",
                modeIndex,
                " (n=",
                pipeMetrics.harmonic,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [modeIndex], min: 1, max: 5, step: 1, onValueChange: ([v]) => setModeIndex(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Pipe Length L" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                pipeLength.toFixed(2),
                " m"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [pipeLength], min: 0.4, max: 2.5, step: 0.1, onValueChange: ([v]) => setPipeLength(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sound Speed v" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                soundSpeed,
                " m/s"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [soundSpeed], min: 300, max: 360, step: 2, onValueChange: ([v]) => setSoundSpeed(v) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 lab-neu-inset font-mono text-xs space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-primary", children: pipeMetrics.formula }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Fundamental f₁ = ",
              pipeMetrics.fundamentalHz.toFixed(1),
              " Hz"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Wavelength λ = ",
              pipeMetrics.wavelength.toFixed(2),
              " m"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Nodes: ",
              pipeMetrics.nodes.length,
              " · Antinodes: ",
              pipeMetrics.antinodes.length
            ] })
          ] })
        ] })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lab-neu overflow-hidden shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "w-full h-[380px] block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 border-t border-border/60 flex flex-wrap gap-4 text-xs text-muted-foreground", children: tab === "superposition" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-0.5 border-t-2 border-dashed border-sky-500" }),
            " Wave 1"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-0.5 border-t-2 border-dashed border-orange-500" }),
            " Wave 2"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-0.5 bg-emerald-500" }),
            " Resultant (y₁+y₂)"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-red-500" }),
            " Node (N)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-sky-500" }),
            " Antinode (A)"
          ] })
        ] }) })
      ] })
    }
  );
}
export {
  WaveShm as default
};
