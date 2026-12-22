function computeProjectileMetrics(p) {
  const g = Math.max(0.1, p.g);
  const h0 = Math.max(0, p.h0);
  const rad = p.angleDeg * Math.PI / 180;
  const vx = p.u * Math.cos(rad);
  const vy0 = p.u * Math.sin(rad);
  const disc = Math.max(0, vy0 * vy0 + 2 * g * h0);
  const timeOfFlight = (vy0 + Math.sqrt(disc)) / g;
  const timeToPeak = vy0 > 0 ? vy0 / g : 0;
  const maxHeight = vy0 > 0 ? h0 + vy0 * vy0 / (2 * g) : h0;
  const range = vx * timeOfFlight;
  const vyImpact = vy0 - g * timeOfFlight;
  const impactSpeed = Math.hypot(vx, vyImpact);
  const impactAngleDeg = Math.atan2(vyImpact, vx) * 180 / Math.PI;
  const equalHeightTime = Math.max(0, 2 * vy0 / g);
  const equalHeightRange = p.u * p.u * Math.sin(2 * rad) / g;
  return {
    vx,
    vy0,
    timeOfFlight,
    maxHeight,
    timeToPeak,
    range,
    impactSpeed,
    impactAngleDeg,
    equalHeightRange,
    equalHeightTime
  };
}
function sampleProjectileAt(p, t) {
  const g = Math.max(0.1, p.g);
  const h0 = Math.max(0, p.h0);
  const rad = p.angleDeg * Math.PI / 180;
  const vx = p.u * Math.cos(rad);
  const vy0 = p.u * Math.sin(rad);
  const clampedT = Math.max(0, t);
  const x = vx * clampedT;
  const y = Math.max(0, h0 + vy0 * clampedT - 0.5 * g * clampedT * clampedT);
  const vy = vy0 - g * clampedT;
  return {
    t: clampedT,
    x,
    y,
    vx,
    vy,
    speed: Math.hypot(vx, vy),
    ax: 0,
    ay: -g
  };
}
function generateProjectileSeries(p, steps = 80) {
  const { timeOfFlight } = computeProjectileMetrics(p);
  if (timeOfFlight <= 1e-6) return [sampleProjectileAt(p, 0)];
  const out = [];
  for (let i = 0; i <= steps; i++) {
    out.push(sampleProjectileAt(p, timeOfFlight * i / steps));
  }
  return out;
}
function computeOptics(p) {
  const fMag = Math.max(0.5, Math.abs(p.focalLength));
  const uMag = Math.max(0.5, Math.abs(p.objectDist));
  const ho = p.objectHeight;
  const u = -uMag;
  const isMirror = p.element === "concave_mirror" || p.element === "convex_mirror";
  const f = p.element === "concave_mirror" || p.element === "concave_lens" ? -fMag : fMag;
  const invV = isMirror ? 1 / f - 1 / u : 1 / f + 1 / u;
  const atInfinity = Math.abs(invV) < 1e-4;
  if (atInfinity) {
    return {
      element: p.element,
      isMirror,
      u,
      f,
      v: null,
      m: null,
      imageHeight: null,
      atInfinity: true,
      nature: "at_infinity",
      orientation: "undefined",
      size: "undefined",
      equationUsed: isMirror ? "1/f = 1/v + 1/u" : "1/f = 1/v - 1/u",
      magnificationFormula: isMirror ? "m = -v/u" : "m = v/u",
      notes: "Object is at the focal point (u = -|f|). Emerging rays are parallel, forming a highly enlarged image at infinity."
    };
  }
  const v = 1 / invV;
  const m = isMirror ? -v / u : v / u;
  const hi = m * ho;
  const isReal = isMirror ? v < 0 : v > 0;
  const absM = Math.abs(m);
  const size = Math.abs(absM - 1) < 0.03 ? "same" : absM > 1 ? "enlarged" : "diminished";
  let notes = "";
  if (p.element === "concave_mirror") {
    if (uMag > 2 * fMag) notes = "Beyond C: real, inverted, diminished image between F and C.";
    else if (Math.abs(uMag - 2 * fMag) < 0.25) notes = "At C: real, inverted, same-size image at C.";
    else if (uMag > fMag) notes = "Between F and C: real, inverted, enlarged image beyond C.";
    else notes = "Between P and F: virtual, erect, enlarged image behind the mirror (shaving mirror case).";
  } else if (p.element === "convex_mirror") {
    notes = "Always forms a virtual, erect, diminished image between P and F behind the mirror.";
  } else if (p.element === "convex_lens") {
    if (uMag > 2 * fMag) notes = "Beyond 2F: real, inverted, diminished image between F and 2F.";
    else if (Math.abs(uMag - 2 * fMag) < 0.25) notes = "At 2F: real, inverted, same-size image at 2F.";
    else if (uMag > fMag) notes = "Between F and 2F: real, inverted, enlarged image beyond 2F.";
    else notes = "Inside F: virtual, erect, enlarged image on the same side (magnifying glass case).";
  } else {
    notes = "Always forms a virtual, erect, diminished image between O and F on the object side.";
  }
  return {
    element: p.element,
    isMirror,
    u,
    f,
    v,
    m,
    imageHeight: hi,
    atInfinity: false,
    nature: isReal ? "real" : "virtual",
    orientation: m >= 0 ? "erect" : "inverted",
    size,
    equationUsed: isMirror ? "1/f = 1/v + 1/u" : "1/f = 1/v - 1/u",
    magnificationFormula: isMirror ? "m = -v/u" : "m = v/u",
    notes
  };
}
function waveDisplacement(w, x, t) {
  const k = 2 * Math.PI / Math.max(0.1, w.wavelength);
  const omega = 2 * Math.PI * w.frequency;
  const phi = w.phaseDeg * Math.PI / 180;
  return w.amplitude * Math.sin(k * x - w.direction * omega * t + phi);
}
function computeOrganPipe(type, length, soundSpeed, modeIndex) {
  const L = Math.max(0.1, length);
  const v = Math.max(50, soundSpeed);
  const mode = Math.max(1, Math.floor(modeIndex));
  if (type === "open") {
    const n2 = mode;
    const fundamentalHz2 = v / (2 * L);
    const frequencyHz2 = n2 * fundamentalHz2;
    const wavelength2 = 2 * L / n2;
    const nodes2 = [];
    const antinodes2 = [];
    for (let i = 0; i <= n2; i++) {
      antinodes2.push(i * L / n2);
      if (i < n2) nodes2.push((i + 0.5) * L / n2);
    }
    return {
      type,
      length: L,
      soundSpeed: v,
      harmonic: n2,
      fundamentalHz: fundamentalHz2,
      frequencyHz: frequencyHz2,
      wavelength: wavelength2,
      nodes: nodes2,
      antinodes: antinodes2,
      formula: `f_${n2} = ${n2}v / (2L) = ${frequencyHz2.toFixed(1)} Hz`
    };
  }
  const n = 2 * mode - 1;
  const fundamentalHz = v / (4 * L);
  const frequencyHz = n * fundamentalHz;
  const wavelength = 4 * L / n;
  const nodes = [];
  const antinodes = [];
  for (let i = 0; i < mode; i++) {
    nodes.push(2 * i * L / n);
    antinodes.push((2 * i + 1) * L / n);
  }
  return {
    type,
    length: L,
    soundSpeed: v,
    harmonic: n,
    fundamentalHz,
    frequencyHz,
    wavelength,
    nodes,
    antinodes,
    formula: `f_${n} = ${n}v / (4L) = ${frequencyHz.toFixed(1)} Hz`
  };
}
class UnionFind {
  parent = /* @__PURE__ */ new Map();
  find(x) {
    if (!this.parent.has(x)) this.parent.set(x, x);
    let r = x;
    while (this.parent.get(r) !== r) r = this.parent.get(r);
    let c = x;
    while (this.parent.get(c) !== r) {
      const next = this.parent.get(c);
      this.parent.set(c, r);
      c = next;
    }
    return r;
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }
}
function solveLinearSystem(A, b) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let best = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > best) {
        best = Math.abs(M[r][col]);
        pivot = r;
      }
    }
    if (best < 1e-12) return null;
    if (pivot !== col) {
      [M[col], M[pivot]] = [M[pivot], M[col]];
    }
    const diag = M[col][col];
    for (let r = col + 1; r < n; r++) {
      const factor = M[r][col] / diag;
      for (let c = col; c <= n; c++) {
        M[r][c] -= factor * M[col][c];
      }
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = M[i][n];
    for (let c = i + 1; c < n; c++) sum -= M[i][c] * x[c];
    x[i] = sum / M[i][i];
  }
  return x.every(Number.isFinite) ? x : null;
}
function solveCircuitGraph(items) {
  const uf = new UnionFind();
  for (const c of items) {
    uf.find(c.nodeA);
    uf.find(c.nodeB);
    if (c.type === "wire") {
      uf.union(c.nodeA, c.nodeB);
    }
  }
  const batteries = items.filter((c) => c.type === "battery");
  if (batteries.length === 0) {
    return {
      ok: false,
      error: "Add at least one battery to energize the circuit.",
      nodeVoltages: {},
      components: {},
      totalCurrent: 0,
      totalVoltage: 0,
      equivalentResistance: null,
      totalPower: 0,
      totalCapacitanceMicroF: null
    };
  }
  const gnd = uf.find(batteries[0].nodeB);
  const allSuperNodes = Array.from(new Set(items.flatMap((c) => [uf.find(c.nodeA), uf.find(c.nodeB)])));
  const nonGroundNodes = allSuperNodes.filter((n) => n !== gnd);
  const nodeIndex = /* @__PURE__ */ new Map();
  nonGroundNodes.forEach((n, i) => nodeIndex.set(n, i));
  const N = nonGroundNodes.length;
  const M = batteries.length;
  const size = N + M;
  const A = Array.from({ length: size }, () => new Array(size).fill(0));
  const rhs = new Array(size).fill(0);
  const conductanceOf = (c) => {
    if (c.type === "resistor") return 1 / Math.max(0.01, c.value);
    if (c.type === "ammeter") return 1 / 1e-3;
    if (c.type === "switch") return c.closed ? 1 / 1e-3 : 0;
    if (c.type === "voltmeter") return 1 / 1e9;
    return 0;
  };
  for (const c of items) {
    const g = conductanceOf(c);
    if (g <= 0) continue;
    const ra = uf.find(c.nodeA);
    const rb = uf.find(c.nodeB);
    if (ra === rb) continue;
    const ia = nodeIndex.get(ra);
    const ib = nodeIndex.get(rb);
    if (ia !== void 0) A[ia][ia] += g;
    if (ib !== void 0) A[ib][ib] += g;
    if (ia !== void 0 && ib !== void 0) {
      A[ia][ib] -= g;
      A[ib][ia] -= g;
    }
  }
  for (let i = 0; i < N; i++) {
    A[i][i] += 1e-11;
  }
  batteries.forEach((b, k) => {
    const row = N + k;
    const ra = uf.find(b.nodeA);
    const rb = uf.find(b.nodeB);
    const ia = nodeIndex.get(ra);
    const ib = nodeIndex.get(rb);
    if (ia !== void 0) {
      A[ia][row] += 1;
      A[row][ia] += 1;
    }
    if (ib !== void 0) {
      A[ib][row] -= 1;
      A[row][ib] -= 1;
    }
    rhs[row] = b.value;
  });
  const sol = solveLinearSystem(A, rhs);
  if (!sol) {
    return {
      ok: false,
      error: "Short circuit or invalid loop detected (e.g. battery terminals directly wired together).",
      nodeVoltages: {},
      components: {},
      totalCurrent: 0,
      totalVoltage: batteries[0].value,
      equivalentResistance: null,
      totalPower: 0,
      totalCapacitanceMicroF: null
    };
  }
  const nodeVoltages = {};
  for (const c of items) {
    for (const raw of [c.nodeA, c.nodeB]) {
      const r = uf.find(raw);
      nodeVoltages[raw] = r === gnd ? 0 : sol[nodeIndex.get(r)];
    }
  }
  const compResults = {};
  let totalSuppliedPower = 0;
  batteries.forEach((b, k) => {
    const vDrop = (nodeVoltages[b.nodeA] ?? 0) - (nodeVoltages[b.nodeB] ?? 0);
    const iOut = -sol[N + k];
    const power = -vDrop * iOut;
    if (vDrop * iOut > 0) totalSuppliedPower += vDrop * iOut;
    compResults[b.id] = {
      id: b.id,
      voltageDrop: vDrop,
      current: iOut,
      power
    };
  });
  for (const c of items) {
    if (c.type === "battery") continue;
    const vDrop = (nodeVoltages[c.nodeA] ?? 0) - (nodeVoltages[c.nodeB] ?? 0);
    const g = conductanceOf(c);
    const i = g > 0 ? vDrop * g : 0;
    const res = {
      id: c.id,
      voltageDrop: vDrop,
      current: i,
      power: vDrop * i
    };
    if (c.type === "capacitor") {
      const capUF = Math.max(0, c.value);
      res.chargeMicroC = capUF * Math.abs(vDrop);
      res.energyMicroJ = 0.5 * capUF * vDrop * vDrop;
    }
    compResults[c.id] = res;
  }
  const primaryBattery = batteries[0];
  const totalCurrent = Math.abs(compResults[primaryBattery.id].current);
  const totalVoltage = primaryBattery.value;
  const equivalentResistance = totalCurrent > 1e-6 ? Math.abs(totalVoltage) / totalCurrent : null;
  const caps = items.filter((c) => c.type === "capacitor");
  const totalCapacitanceMicroF = caps.length > 0 && Math.abs(totalVoltage) > 1e-6 ? caps.reduce((acc, c) => acc + (compResults[c.id]?.chargeMicroC ?? 0), 0) / Math.abs(totalVoltage) : null;
  return {
    ok: true,
    nodeVoltages,
    components: compResults,
    totalCurrent,
    totalVoltage,
    equivalentResistance,
    totalPower: totalSuppliedPower,
    totalCapacitanceMicroF
  };
}
export {
  computeOptics as a,
  computeOrganPipe as b,
  computeProjectileMetrics as c,
  solveCircuitGraph as d,
  generateProjectileSeries as g,
  sampleProjectileAt as s,
  waveDisplacement as w
};
