const EPS = 1e-9;
const vecAdd = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
const vecSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const vecScale = (a, s) => ({ x: a.x * s, y: a.y * s, z: a.z * s });
const vecDot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const vecCross = (a, b) => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x
});
const vecNorm = (a) => Math.sqrt(vecDot(a, a));
const vecNormalize = (a) => {
  const n = vecNorm(a);
  return n < EPS ? { x: 0, y: 0, z: 0 } : vecScale(a, 1 / n);
};
function fmtNum(n, digits = 3) {
  if (!Number.isFinite(n)) return "undefined";
  const r = Math.abs(n) < 1e-10 ? 0 : n;
  return Number(r.toFixed(digits)).toString();
}
function fmtVec(v, digits = 2) {
  return `(${fmtNum(v.x, digits)}, ${fmtNum(v.y, digits)}, ${fmtNum(v.z, digits)})`;
}
function acuteAngleDeg(a, b) {
  const na = vecNorm(a);
  const nb = vecNorm(b);
  if (na < EPS || nb < EPS) return NaN;
  const cos = Math.min(1, Math.max(-1, Math.abs(vecDot(a, b)) / (na * nb)));
  return Math.acos(cos) * 180 / Math.PI;
}
function analyzeLineLine(l1, l2) {
  const d1 = l1.dir;
  const d2 = l2.dir;
  const n1 = vecNorm(d1);
  const n2 = vecNorm(d2);
  if (n1 < EPS || n2 < EPS) {
    return {
      valid: false,
      error: "Direction vector cannot be the zero vector (0, 0, 0)."
    };
  }
  const p21 = vecSub(l2.point, l1.point);
  const cross = vecCross(d1, d2);
  const crossNorm = vecNorm(cross);
  const angleDeg = acuteAngleDeg(d1, d2);
  const isPerpendicular = Math.abs(vecDot(d1, d2)) < 1e-6 * n1 * n2;
  const steps = [
    `d₁ = ${fmtVec(d1)}, |d₁| = ${fmtNum(n1)}`,
    `d₂ = ${fmtVec(d2)}, |d₂| = ${fmtNum(n2)}`,
    `d₁ · d₂ = ${fmtNum(vecDot(d1, d2))}`,
    `cos θ = |d₁ · d₂| / (|d₁| |d₂|) ⇒ θ = ${fmtNum(angleDeg)}°`,
    `p₂ - p₁ = ${fmtVec(p21)}`,
    `d₁ × d₂ = ${fmtVec(cross)}, |d₁ × d₂| = ${fmtNum(crossNorm)}`
  ];
  if (crossNorm < 1e-6 * n1 * n2) {
    const dist = vecNorm(vecCross(p21, d1)) / n1;
    const isCoincident = dist < 1e-5;
    steps.push(
      isCoincident ? `|(p₂ - p₁) × d₁| / |d₁| = 0 ⇒ Lines are coincident.` : `d = |(p₂ - p₁) × d₁| / |d₁| = ${fmtNum(dist)} (parallel lines).`
    );
    const closest1 = l1.point;
    const t2 = vecDot(vecSub(closest1, l2.point), d2) / (n2 * n2);
    const closest2 = vecAdd(l2.point, vecScale(d2, t2));
    return {
      valid: true,
      relation: isCoincident ? "coincident" : "parallel",
      angleDeg,
      isParallel: true,
      isPerpendicular: false,
      shortestDistance: isCoincident ? 0 : dist,
      intersection: null,
      closestPoints: isCoincident ? null : [closest1, closest2],
      steps
    };
  }
  const a = vecDot(d1, d1);
  const b = vecDot(d1, d2);
  const c = vecDot(d2, d2);
  const d = vecDot(d1, p21);
  const e = vecDot(d2, p21);
  const denom = a * c - b * b;
  const t = (d * c - b * e) / denom;
  const s = (b * d - a * e) / denom;
  const q1 = vecAdd(l1.point, vecScale(d1, t));
  const q2 = vecAdd(l2.point, vecScale(d2, s));
  const shortestDistance = Math.abs(vecDot(p21, cross)) / crossNorm;
  if (shortestDistance < 1e-5) {
    const mid = vecScale(vecAdd(q1, q2), 0.5);
    steps.push(`(p₂ - p₁) · (d₁ × d₂) = 0 ⇒ Lines intersect at ${fmtVec(mid)} (t = ${fmtNum(t)}, s = ${fmtNum(s)}).`);
    return {
      valid: true,
      relation: "intersecting",
      angleDeg,
      isParallel: false,
      isPerpendicular,
      shortestDistance: 0,
      intersection: mid,
      closestPoints: null,
      steps
    };
  }
  steps.push(
    `Shortest distance = |(p₂ - p₁) · (d₁ × d₂)| / |d₁ × d₂| = ${fmtNum(Math.abs(vecDot(p21, cross)))} / ${fmtNum(crossNorm)} = ${fmtNum(shortestDistance)}`,
    `Closest point on L₁: ${fmtVec(q1)} (t = ${fmtNum(t)})`,
    `Closest point on L₂: ${fmtVec(q2)} (s = ${fmtNum(s)})`
  );
  return {
    valid: true,
    relation: "skew",
    angleDeg,
    isParallel: false,
    isPerpendicular,
    shortestDistance,
    intersection: null,
    closestPoints: [q1, q2],
    steps
  };
}
function analyzePlanePlane(p1, p2) {
  const n1 = { x: p1.a, y: p1.b, z: p1.c };
  const n2 = { x: p2.a, y: p2.b, z: p2.c };
  const len1 = vecNorm(n1);
  const len2 = vecNorm(n2);
  if (len1 < EPS || len2 < EPS) {
    return { valid: false, error: "Plane normal vector cannot be (0, 0, 0)." };
  }
  const cross = vecCross(n1, n2);
  const crossNorm = vecNorm(cross);
  const angleDeg = acuteAngleDeg(n1, n2);
  const isPerpendicular = Math.abs(vecDot(n1, n2)) < 1e-6 * len1 * len2;
  const steps = [
    `n₁ = ${fmtVec(n1)}, |n₁| = ${fmtNum(len1)}`,
    `n₂ = ${fmtVec(n2)}, |n₂| = ${fmtNum(len2)}`,
    `n₁ · n₂ = ${fmtNum(vecDot(n1, n2))}`,
    `cos θ = |n₁ · n₂| / (|n₁| |n₂|) ⇒ θ = ${fmtNum(angleDeg)}°`
  ];
  if (crossNorm < 1e-6 * len1 * len2) {
    const k = vecDot(n1, n2) / (len2 * len2);
    const d2Scaled = p2.d * k;
    const dist = Math.abs(p1.d - d2Scaled) / len1;
    const isCoincident = dist < 1e-5;
    steps.push(
      isCoincident ? `Scaled equations match ⇒ Planes are coincident.` : `Distance = |d₁ - d₂'| / |n₁| = |${fmtNum(p1.d)} - ${fmtNum(d2Scaled)}| / ${fmtNum(len1)} = ${fmtNum(dist)}`
    );
    return {
      valid: true,
      relation: isCoincident ? "coincident" : "parallel",
      angleDeg,
      isParallel: true,
      isPerpendicular: false,
      distance: isCoincident ? 0 : dist,
      intersectionLine: null,
      steps
    };
  }
  const c1 = -p1.d;
  const c2 = -p2.d;
  const denom = crossNorm * crossNorm;
  const pt = vecScale(
    vecAdd(
      vecScale(vecCross(n2, cross), c1),
      vecScale(vecCross(cross, n1), c2)
    ),
    1 / denom
  );
  steps.push(
    `Line of intersection direction: d = n₁ × n₂ = ${fmtVec(cross)}`,
    `Point on intersection line: ${fmtVec(pt)}`
  );
  return {
    valid: true,
    relation: "intersecting",
    angleDeg,
    isParallel: false,
    isPerpendicular,
    distance: 0,
    intersectionLine: { point: pt, dir: vecNormalize(cross) },
    steps
  };
}
function analyzeLinePlane(l, p) {
  const n = { x: p.a, y: p.b, z: p.c };
  const nLen = vecNorm(n);
  const dLen = vecNorm(l.dir);
  if (nLen < EPS) return { valid: false, error: "Plane normal cannot be (0, 0, 0)." };
  if (dLen < EPS) return { valid: false, error: "Line direction cannot be (0, 0, 0)." };
  const dn = vecDot(l.dir, n);
  const sinTheta = Math.min(1, Math.max(0, Math.abs(dn) / (dLen * nLen)));
  const angleDeg = Math.asin(sinTheta) * 180 / Math.PI;
  const pVal = vecDot(n, l.point) + p.d;
  const isPerpendicular = Math.abs(vecNorm(vecCross(l.dir, n))) < 1e-6 * dLen * nLen;
  const steps = [
    `d = ${fmtVec(l.dir)}, n = ${fmtVec(n)}`,
    `d · n = ${fmtNum(dn)}`,
    `sin θ = |d · n| / (|d| |n|) = ${fmtNum(sinTheta)} ⇒ θ = ${fmtNum(angleDeg)}°`
  ];
  if (Math.abs(dn) < 1e-6 * dLen * nLen) {
    const dist = Math.abs(pVal) / nLen;
    const isLying = dist < 1e-5;
    steps.push(
      isLying ? `d · n = 0 and line point satisfies plane equation ⇒ Line lies inside the plane.` : `d · n = 0 ⇒ Line is parallel to plane at distance |ax₁+by₁+cz₁+d|/|n| = ${fmtNum(dist)}.`
    );
    return {
      valid: true,
      relation: isLying ? "lying_in_plane" : "parallel",
      angleDeg: 0,
      isParallel: true,
      isPerpendicular: false,
      distance: isLying ? 0 : dist,
      intersection: null,
      steps
    };
  }
  const t = -pVal / dn;
  const intersection = vecAdd(l.point, vecScale(l.dir, t));
  steps.push(
    `t = -(n · p₁ + d) / (n · d) = -(${fmtNum(pVal)}) / (${fmtNum(dn)}) = ${fmtNum(t)}`,
    `Intersection point: ${fmtVec(intersection)}`
  );
  return {
    valid: true,
    relation: "intersecting",
    angleDeg,
    isParallel: false,
    isPerpendicular,
    distance: 0,
    intersection,
    steps
  };
}
function parseSymmetricLine(expr) {
  const parts = expr.split("=").map((s) => s.trim());
  if (parts.length !== 3) {
    return { ok: false, error: "Use format: (x - x1)/a = (y - y1)/b = (z - z1)/c" };
  }
  const vars = ["x", "y", "z"];
  const point = { x: 0, y: 0, z: 0 };
  const dir = { x: 1, y: 1, z: 1 };
  for (let i = 0; i < 3; i++) {
    const v = vars[i];
    const part = parts[i].replace(/\s+/g, "");
    const re = new RegExp(`^\\(?${v}([+-]\\d*\\.?\\d+)?\\)?(?:/([+-]?\\d*\\.?\\d+))?$`, "i");
    const m = part.match(re);
    if (!m) {
      return { ok: false, error: `Could not parse "${parts[i]}" for coordinate ${v}.` };
    }
    const shift = m[1] ? Number(m[1]) : 0;
    const denom = m[2] ? Number(m[2]) : 1;
    if (!Number.isFinite(shift) || !Number.isFinite(denom) || Math.abs(denom) < EPS) {
      return { ok: false, error: `Invalid denominator for ${v} (must be non-zero).` };
    }
    point[v] = shift === 0 ? 0 : -shift;
    dir[v] = denom;
  }
  return { ok: true, line: { point, dir } };
}
function parsePlaneString(expr) {
  const sides = expr.split("=");
  if (sides.length !== 2) {
    return { ok: false, error: "Plane equation must contain '=', e.g. 2x - y + z - 3 = 0" };
  }
  const parseSide = (s) => {
    const clean = s.replace(/\s+/g, "").replace(/-/g, "+-");
    const terms = clean.split("+").filter(Boolean);
    let a = 0, b = 0, c = 0, d = 0;
    for (const t of terms) {
      const m = t.match(/^([+-]?\d*\.?\d*)([xyz])?$/i);
      if (!m) throw new Error(`Invalid term "${t}" in plane equation.`);
      const coefStr = m[1];
      const coef = coefStr === "" || coefStr === "+" ? 1 : coefStr === "-" ? -1 : Number(coefStr);
      if (!Number.isFinite(coef)) throw new Error(`Invalid coefficient "${coefStr}".`);
      const v = m[2]?.toLowerCase();
      if (v === "x") a += coef;
      else if (v === "y") b += coef;
      else if (v === "z") c += coef;
      else d += coef;
    }
    return { a, b, c, d };
  };
  try {
    const lhs = parseSide(sides[0]);
    const rhs = parseSide(sides[1]);
    const plane = {
      a: lhs.a - rhs.a,
      b: lhs.b - rhs.b,
      c: lhs.c - rhs.c,
      d: lhs.d - rhs.d
    };
    if (vecNorm({ x: plane.a, y: plane.b, z: plane.c }) < EPS) {
      return { ok: false, error: "At least one of a, b, c must be non-zero." };
    }
    return { ok: true, plane };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invalid plane equation." };
  }
}
function computeConicMetrics(params) {
  const { h, k, orientation } = params;
  const isH = orientation === "horizontal";
  const a = Math.max(0.25, params.a);
  if (params.type === "circle") {
    const r = a;
    const hStr2 = h === 0 ? "x²" : `(x ${h > 0 ? "-" : "+"} ${fmtNum(Math.abs(h), 2)})²`;
    const kStr2 = k === 0 ? "y²" : `(y ${k > 0 ? "-" : "+"} ${fmtNum(Math.abs(k), 2)})²`;
    return {
      type: "circle",
      a: r,
      b: r,
      e: 0,
      c: 0,
      foci: [{ x: h, y: k }],
      vertices: [
        { x: h + r, y: k },
        { x: h - r, y: k },
        { x: h, y: k + r },
        { x: h, y: k - r }
      ],
      coVertices: [],
      directrices: [],
      latusRectum: 2 * r,
      equation: `${hStr2} + ${kStr2} = ${fmtNum(r * r, 2)}`,
      constraintNote: "Circle requires e = 0 and a = b = radius (directrix at ∞)."
    };
  }
  if (params.type === "parabola") {
    const p = a;
    const hStr2 = h === 0 ? "x" : `(x ${h > 0 ? "-" : "+"} ${fmtNum(Math.abs(h), 2)})`;
    const kStr2 = k === 0 ? "y" : `(y ${k > 0 ? "-" : "+"} ${fmtNum(Math.abs(k), 2)})`;
    return {
      type: "parabola",
      a: p,
      b: p,
      e: 1,
      c: p,
      foci: [isH ? { x: h + p, y: k } : { x: h, y: k + p }],
      vertices: [{ x: h, y: k }],
      coVertices: [],
      directrices: [{ axis: isH ? "x" : "y", value: isH ? h - p : k - p }],
      latusRectum: Math.abs(4 * p),
      equation: isH ? `${kStr2}² = ${fmtNum(4 * p, 2)}${hStr2}` : `${hStr2}² = ${fmtNum(4 * p, 2)}${kStr2}`,
      constraintNote: "Parabola strictly enforces e = 1 (distance to focus = distance to directrix)."
    };
  }
  if (params.type === "ellipse") {
    const e2 = Math.min(0.97, Math.max(0.05, params.e));
    const b2 = a * Math.sqrt(1 - e2 * e2);
    const c2 = a * e2;
    const hStr2 = h === 0 ? "x²" : `(x ${h > 0 ? "-" : "+"} ${fmtNum(Math.abs(h), 2)})²`;
    const kStr2 = k === 0 ? "y²" : `(y ${k > 0 ? "-" : "+"} ${fmtNum(Math.abs(k), 2)})²`;
    return {
      type: "ellipse",
      a,
      b: b2,
      e: e2,
      c: c2,
      foci: isH ? [{ x: h + c2, y: k }, { x: h - c2, y: k }] : [{ x: h, y: k + c2 }, { x: h, y: k - c2 }],
      vertices: isH ? [{ x: h + a, y: k }, { x: h - a, y: k }] : [{ x: h, y: k + a }, { x: h, y: k - a }],
      coVertices: isH ? [{ x: h, y: k + b2 }, { x: h, y: k - b2 }] : [{ x: h + b2, y: k }, { x: h - b2, y: k }],
      directrices: [
        { axis: isH ? "x" : "y", value: (isH ? h : k) + a / e2 },
        { axis: isH ? "x" : "y", value: (isH ? h : k) - a / e2 }
      ],
      latusRectum: 2 * b2 * b2 / a,
      equation: isH ? `${hStr2}/${fmtNum(a * a, 2)} + ${kStr2}/${fmtNum(b2 * b2, 2)} = 1` : `${hStr2}/${fmtNum(b2 * b2, 2)} + ${kStr2}/${fmtNum(a * a, 2)} = 1`,
      constraintNote: "Ellipse enforces 0 < e < 1 and b² = a²(1 − e²)."
    };
  }
  const e = Math.max(1.05, params.e);
  const b = a * Math.sqrt(e * e - 1);
  const c = a * e;
  const hStr = h === 0 ? "x²" : `(x ${h > 0 ? "-" : "+"} ${fmtNum(Math.abs(h), 2)})²`;
  const kStr = k === 0 ? "y²" : `(y ${k > 0 ? "-" : "+"} ${fmtNum(Math.abs(k), 2)})²`;
  return {
    type: "hyperbola",
    a,
    b,
    e,
    c,
    foci: isH ? [{ x: h + c, y: k }, { x: h - c, y: k }] : [{ x: h, y: k + c }, { x: h, y: k - c }],
    vertices: isH ? [{ x: h + a, y: k }, { x: h - a, y: k }] : [{ x: h, y: k + a }, { x: h, y: k - a }],
    coVertices: isH ? [{ x: h, y: k + b }, { x: h, y: k - b }] : [{ x: h + b, y: k }, { x: h - b, y: k }],
    directrices: [
      { axis: isH ? "x" : "y", value: (isH ? h : k) + a / e },
      { axis: isH ? "x" : "y", value: (isH ? h : k) - a / e }
    ],
    latusRectum: 2 * b * b / a,
    equation: isH ? `${hStr}/${fmtNum(a * a, 2)} − ${kStr}/${fmtNum(b * b, 2)} = 1` : `${kStr}/${fmtNum(a * a, 2)} − ${hStr}/${fmtNum(b * b, 2)} = 1`,
    constraintNote: "Hyperbola enforces e > 1 and b² = a²(e² − 1)."
  };
}
export {
  parsePlaneString as a,
  analyzeLineLine as b,
  analyzePlanePlane as c,
  analyzeLinePlane as d,
  fmtVec as e,
  fmtNum as f,
  computeConicMetrics as g,
  parseSymmetricLine as p
};
