import { c as createLucideIcon, d as useAppContext, j as jsxRuntimeExports, B as Button, I as Input, ak as Eye, aj as EyeOff } from "./index-QT2sRVcg.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { S as Slider } from "./slider-DJ3hAugD.js";
import { L as Label, S as Switch } from "./label-DM1MHAgk.js";
import { S as SimulatorWorkspace } from "./ToolsLabDashboard-Ip-kGABg.js";
import { a as ZoomIn, Z as ZoomOut } from "./zoom-out-BxyHrHSL.js";
import { P as Plus } from "./plus-d6nLbcZo.js";
import { T as Trash2 } from "./trash-2-BV5oMKIS.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./index-BqLCdm72.js";
import "./QuestionsPage-B5m4VCxx.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-D9N_Efwx.js";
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
const __iconNode = [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
  ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
  ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
];
const Move = createLucideIcon("move", __iconNode);
const CONSTANTS = {
  pi: Math.PI,
  e: Math.E,
  tau: Math.PI * 2
};
const FUNCTIONS = /* @__PURE__ */ new Set([
  "sin",
  "cos",
  "tan",
  "cot",
  "sec",
  "csc",
  "asin",
  "acos",
  "atan",
  "sinh",
  "cosh",
  "tanh",
  "ln",
  "log",
  "log10",
  "log2",
  "sqrt",
  "cbrt",
  "abs",
  "exp",
  "floor",
  "ceil",
  "round",
  "sign"
]);
function tokenize(raw) {
  const s = raw.replace(/\u2212/g, "-").replace(/\u00d7/g, "*").replace(/\u00f7/g, "/").replace(/\u03c0/g, "pi").trim();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let start = i;
      let dotCount = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === ".") dotCount++;
        if (dotCount > 1) throw new Error(`Invalid number near position ${i + 1}`);
        i++;
      }
      if (i < s.length && (s[i] === "e" || s[i] === "E")) {
        const next = s[i + 1];
        if (next && /[0-9+-]/.test(next)) {
          i++;
          if (s[i] === "+" || s[i] === "-") i++;
          while (i < s.length && /[0-9]/.test(s[i])) i++;
        }
      }
      const val = Number(s.slice(start, i));
      if (!Number.isFinite(val)) throw new Error(`Invalid number "${s.slice(start, i)}"`);
      tokens.push({ kind: "num", value: val });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let start = i;
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) i++;
      const ident = s.slice(start, i).toLowerCase();
      tokens.push({ kind: "ident", value: ident });
      continue;
    }
    if (ch === "(") {
      tokens.push({ kind: "lparen" });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ kind: "rparen" });
      i++;
      continue;
    }
    if ("+-*/^".includes(ch)) {
      tokens.push({ kind: "op", value: ch });
      i++;
      continue;
    }
    throw new Error(`Unexpected character "${ch}" at position ${i + 1}`);
  }
  const out = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const cur = tokens[idx];
    if (out.length > 0) {
      const prev = out[out.length - 1];
      const prevEndsValue = prev.kind === "num" || prev.kind === "rparen" || prev.kind === "ident" && !FUNCTIONS.has(prev.value);
      const curStartsValue = cur.kind === "num" || cur.kind === "lparen" || cur.kind === "ident";
      if (prevEndsValue && curStartsValue) {
        out.push({ kind: "op", value: "*" });
      }
    }
    out.push(cur);
  }
  return out;
}
function parseExpression(input) {
  if (!input || !input.trim()) {
    return { ok: false, error: "Expression cannot be empty." };
  }
  let tokens;
  try {
    tokens = tokenize(input);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invalid syntax." };
  }
  if (tokens.length === 0) {
    return { ok: false, error: "Expression cannot be empty." };
  }
  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];
  function parseAddSub() {
    let left = parseMulDiv();
    while (peek()?.kind === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseMulDiv();
      left = { type: "binary", op, left, right };
    }
    return left;
  }
  function parseMulDiv() {
    let left = parseUnary();
    while (peek()?.kind === "op" && (peek().value === "*" || peek().value === "/")) {
      const op = consume().value;
      const right = parseUnary();
      left = { type: "binary", op, left, right };
    }
    return left;
  }
  function parseUnary() {
    if (peek()?.kind === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const arg = parseUnary();
      return op === "+" ? arg : { type: "unary", op: "-", arg };
    }
    return parsePower();
  }
  function parsePower() {
    const base = parsePrimary();
    if (peek()?.kind === "op" && peek().value === "^") {
      consume();
      const exp = parseUnary();
      return { type: "binary", op: "^", left: base, right: exp };
    }
    return base;
  }
  function parsePrimary() {
    const tok = peek();
    if (!tok) throw new Error("Unexpected end of expression.");
    if (tok.kind === "num") {
      consume();
      return { type: "number", value: tok.value };
    }
    if (tok.kind === "lparen") {
      consume();
      const expr = parseAddSub();
      if (peek()?.kind !== "rparen") {
        throw new Error('Missing closing parenthesis ")".');
      }
      consume();
      return expr;
    }
    if (tok.kind === "ident") {
      consume();
      if (FUNCTIONS.has(tok.value)) {
        if (peek()?.kind !== "lparen") {
          throw new Error(`Function "${tok.value}" requires parentheses, e.g. ${tok.value}(x).`);
        }
        consume();
        const arg = parseAddSub();
        if (peek()?.kind !== "rparen") {
          throw new Error(`Missing closing parenthesis for ${tok.value}(...).`);
        }
        consume();
        return { type: "call", fn: tok.value, arg };
      }
      if (tok.value in CONSTANTS) {
        return { type: "number", value: CONSTANTS[tok.value] };
      }
      if (tok.value === "x") {
        return { type: "var", name: "x" };
      }
      throw new Error(`Unknown identifier "${tok.value}". Use x, pi, e, or supported functions.`);
    }
    throw new Error(`Unexpected token "${tok.kind === "op" ? tok.value : tok.kind}".`);
  }
  try {
    const ast = parseAddSub();
    if (pos < tokens.length) {
      throw new Error("Unexpected trailing characters in expression.");
    }
    return { ok: true, ast: simplifyAst(ast) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Failed to parse expression." };
  }
}
function evaluateAst(node, x) {
  switch (node.type) {
    case "number":
      return node.value;
    case "var":
      return x;
    case "unary":
      return node.op === "-" ? -evaluateAst(node.arg, x) : evaluateAst(node.arg, x);
    case "binary": {
      const l = evaluateAst(node.left, x);
      const r = evaluateAst(node.right, x);
      if (!Number.isFinite(l) || !Number.isFinite(r)) return NaN;
      switch (node.op) {
        case "+":
          return l + r;
        case "-":
          return l - r;
        case "*":
          return l * r;
        case "/":
          return Math.abs(r) < 1e-14 ? NaN : l / r;
        case "^": {
          const val = Math.pow(l, r);
          return Number.isFinite(val) ? val : NaN;
        }
      }
    }
    case "call": {
      const a = evaluateAst(node.arg, x);
      if (!Number.isFinite(a)) return NaN;
      switch (node.fn) {
        case "sin":
          return Math.sin(a);
        case "cos":
          return Math.cos(a);
        case "tan":
          return Math.abs(Math.cos(a)) < 1e-10 ? NaN : Math.tan(a);
        case "cot":
          return Math.abs(Math.sin(a)) < 1e-10 ? NaN : Math.cos(a) / Math.sin(a);
        case "sec":
          return Math.abs(Math.cos(a)) < 1e-10 ? NaN : 1 / Math.cos(a);
        case "csc":
          return Math.abs(Math.sin(a)) < 1e-10 ? NaN : 1 / Math.sin(a);
        case "asin":
          return Math.asin(a);
        case "acos":
          return Math.acos(a);
        case "atan":
          return Math.atan(a);
        case "sinh":
          return Math.sinh(a);
        case "cosh":
          return Math.cosh(a);
        case "tanh":
          return Math.tanh(a);
        case "ln":
          return a <= 0 ? NaN : Math.log(a);
        case "log":
        case "log10":
          return a <= 0 ? NaN : Math.log10(a);
        case "log2":
          return a <= 0 ? NaN : Math.log2(a);
        case "sqrt":
          return a < 0 ? NaN : Math.sqrt(a);
        case "cbrt":
          return Math.cbrt(a);
        case "abs":
          return Math.abs(a);
        case "exp":
          return Math.exp(a);
        case "floor":
          return Math.floor(a);
        case "ceil":
          return Math.ceil(a);
        case "round":
          return Math.round(a);
        case "sign":
          return Math.sign(a);
        default:
          return NaN;
      }
    }
  }
}
function compileExpression(input) {
  const res = parseExpression(input);
  if (!res.ok) return { ok: false, error: res.error };
  return {
    ok: true,
    ast: res.ast,
    fn: (x) => evaluateAst(res.ast, x)
  };
}
function isZero(n) {
  return n.type === "number" && Math.abs(n.value) < 1e-14;
}
function isOne(n) {
  return n.type === "number" && Math.abs(n.value - 1) < 1e-14;
}
function containsVar(n) {
  switch (n.type) {
    case "number":
      return false;
    case "var":
      return true;
    case "unary":
      return containsVar(n.arg);
    case "binary":
      return containsVar(n.left) || containsVar(n.right);
    case "call":
      return containsVar(n.arg);
  }
}
function simplifyAst(node) {
  if (node.type === "number" || node.type === "var") return node;
  if (node.type === "unary") {
    const arg = simplifyAst(node.arg);
    if (node.op === "+") return arg;
    if (arg.type === "number") return { type: "number", value: -arg.value };
    if (arg.type === "unary" && arg.op === "-") return arg.arg;
    return { type: "unary", op: "-", arg };
  }
  if (node.type === "call") {
    const arg = simplifyAst(node.arg);
    if (arg.type === "number") {
      const val = evaluateAst({ type: "call", fn: node.fn, arg }, 0);
      if (Number.isFinite(val)) return { type: "number", value: val };
    }
    return { type: "call", fn: node.fn, arg };
  }
  const left = simplifyAst(node.left);
  const right = simplifyAst(node.right);
  if (left.type === "number" && right.type === "number") {
    const val = evaluateAst({ type: "binary", op: node.op, left, right }, 0);
    if (Number.isFinite(val)) return { type: "number", value: val };
  }
  switch (node.op) {
    case "+":
      if (isZero(left)) return right;
      if (isZero(right)) return left;
      break;
    case "-":
      if (isZero(right)) return left;
      if (isZero(left)) return simplifyAst({ type: "unary", op: "-", arg: right });
      break;
    case "*":
      if (isZero(left) || isZero(right)) return { type: "number", value: 0 };
      if (isOne(left)) return right;
      if (isOne(right)) return left;
      if (left.type === "number" && left.value === -1) return simplifyAst({ type: "unary", op: "-", arg: right });
      if (right.type === "number" && right.value === -1) return simplifyAst({ type: "unary", op: "-", arg: left });
      break;
    case "/":
      if (isZero(left)) return { type: "number", value: 0 };
      if (isOne(right)) return left;
      break;
    case "^":
      if (isZero(right)) return { type: "number", value: 1 };
      if (isOne(right)) return left;
      if (isZero(left)) return { type: "number", value: 0 };
      if (isOne(left)) return { type: "number", value: 1 };
      break;
  }
  return { type: "binary", op: node.op, left, right };
}
function differentiateAst(node) {
  const zero = { type: "number", value: 0 };
  const one = { type: "number", value: 1 };
  switch (node.type) {
    case "number":
      return zero;
    case "var":
      return one;
    case "unary": {
      const da = differentiateAst(node.arg);
      if (!da) return null;
      return simplifyAst({ type: "unary", op: node.op, arg: da });
    }
    case "binary": {
      const u = node.left;
      const v = node.right;
      const du = differentiateAst(u);
      const dv = differentiateAst(v);
      switch (node.op) {
        case "+":
        case "-":
          if (!du || !dv) return null;
          return simplifyAst({ type: "binary", op: node.op, left: du, right: dv });
        case "*":
          if (!du || !dv) return null;
          return simplifyAst({
            type: "binary",
            op: "+",
            left: { type: "binary", op: "*", left: du, right: v },
            right: { type: "binary", op: "*", left: u, right: dv }
          });
        case "/":
          if (!du || !dv) return null;
          return simplifyAst({
            type: "binary",
            op: "/",
            left: {
              type: "binary",
              op: "-",
              left: { type: "binary", op: "*", left: du, right: v },
              right: { type: "binary", op: "*", left: u, right: dv }
            },
            right: { type: "binary", op: "^", left: v, right: { type: "number", value: 2 } }
          });
        case "^": {
          const uHas = containsVar(u);
          const vHas = containsVar(v);
          if (!uHas && !vHas) return zero;
          if (uHas && !vHas) {
            if (!du) return null;
            return simplifyAst({
              type: "binary",
              op: "*",
              left: {
                type: "binary",
                op: "*",
                left: v,
                right: {
                  type: "binary",
                  op: "^",
                  left: u,
                  right: simplifyAst({ type: "binary", op: "-", left: v, right: one })
                }
              },
              right: du
            });
          }
          if (!uHas && vHas) {
            if (!dv) return null;
            return simplifyAst({
              type: "binary",
              op: "*",
              left: {
                type: "binary",
                op: "*",
                left: node,
                right: { type: "call", fn: "ln", arg: u }
              },
              right: dv
            });
          }
          if (!du || !dv) return null;
          return simplifyAst({
            type: "binary",
            op: "*",
            left: node,
            right: {
              type: "binary",
              op: "+",
              left: { type: "binary", op: "*", left: dv, right: { type: "call", fn: "ln", arg: u } },
              right: {
                type: "binary",
                op: "/",
                left: { type: "binary", op: "*", left: v, right: du },
                right: u
              }
            }
          });
        }
      }
    }
    case "call": {
      const u = node.arg;
      const du = differentiateAst(u);
      if (!du) return null;
      const chain = (outer) => simplifyAst({ type: "binary", op: "*", left: outer, right: du });
      switch (node.fn) {
        case "sin":
          return chain({ type: "call", fn: "cos", arg: u });
        case "cos":
          return chain({ type: "unary", op: "-", arg: { type: "call", fn: "sin", arg: u } });
        case "tan":
          return chain({ type: "binary", op: "^", left: { type: "call", fn: "sec", arg: u }, right: { type: "number", value: 2 } });
        case "cot":
          return chain({ type: "unary", op: "-", arg: { type: "binary", op: "^", left: { type: "call", fn: "csc", arg: u }, right: { type: "number", value: 2 } } });
        case "sec":
          return chain({ type: "binary", op: "*", left: { type: "call", fn: "sec", arg: u }, right: { type: "call", fn: "tan", arg: u } });
        case "csc":
          return chain({ type: "unary", op: "-", arg: { type: "binary", op: "*", left: { type: "call", fn: "csc", arg: u }, right: { type: "call", fn: "cot", arg: u } } });
        case "asin":
          return chain({ type: "binary", op: "/", left: one, right: { type: "call", fn: "sqrt", arg: { type: "binary", op: "-", left: one, right: { type: "binary", op: "^", left: u, right: { type: "number", value: 2 } } } } });
        case "acos":
          return chain({ type: "binary", op: "/", left: { type: "number", value: -1 }, right: { type: "call", fn: "sqrt", arg: { type: "binary", op: "-", left: one, right: { type: "binary", op: "^", left: u, right: { type: "number", value: 2 } } } } });
        case "atan":
          return chain({ type: "binary", op: "/", left: one, right: { type: "binary", op: "+", left: one, right: { type: "binary", op: "^", left: u, right: { type: "number", value: 2 } } } });
        case "sinh":
          return chain({ type: "call", fn: "cosh", arg: u });
        case "cosh":
          return chain({ type: "call", fn: "sinh", arg: u });
        case "tanh":
          return chain({ type: "binary", op: "/", left: one, right: { type: "binary", op: "^", left: { type: "call", fn: "cosh", arg: u }, right: { type: "number", value: 2 } } });
        case "ln":
          return chain({ type: "binary", op: "/", left: one, right: u });
        case "log":
        case "log10":
          return chain({ type: "binary", op: "/", left: one, right: { type: "binary", op: "*", left: u, right: { type: "number", value: Math.LN10 } } });
        case "log2":
          return chain({ type: "binary", op: "/", left: one, right: { type: "binary", op: "*", left: u, right: { type: "number", value: Math.LN2 } } });
        case "exp":
          return chain({ type: "call", fn: "exp", arg: u });
        case "sqrt":
          return chain({ type: "binary", op: "/", left: one, right: { type: "binary", op: "*", left: { type: "number", value: 2 }, right: { type: "call", fn: "sqrt", arg: u } } });
        case "cbrt":
          return chain({ type: "binary", op: "/", left: one, right: { type: "binary", op: "*", left: { type: "number", value: 3 }, right: { type: "binary", op: "^", left: u, right: { type: "number", value: 2 / 3 } } } });
        case "abs":
          return chain({ type: "binary", op: "/", left: u, right: { type: "call", fn: "abs", arg: u } });
        default:
          return null;
      }
    }
  }
}
function prec(n) {
  if (n.type === "binary") {
    if (n.op === "+" || n.op === "-") return 1;
    if (n.op === "*" || n.op === "/") return 2;
    if (n.op === "^") return 4;
  }
  if (n.type === "unary") return 3;
  return 5;
}
function formatAst(node) {
  switch (node.type) {
    case "number": {
      if (Math.abs(node.value - Math.PI) < 1e-12) return "π";
      if (Math.abs(node.value - Math.E) < 1e-12) return "e";
      const r = Number(node.value.toFixed(4));
      return String(r);
    }
    case "var":
      return node.name;
    case "unary": {
      const inner = formatAst(node.arg);
      const wrap = prec(node.arg) < 3;
      return `${node.op}${wrap ? `(${inner})` : inner}`;
    }
    case "call":
      return `${node.fn}(${formatAst(node.arg)})`;
    case "binary": {
      const p = prec(node);
      const lp = prec(node.left);
      const rp = prec(node.right);
      const l = lp < p || node.op === "^" && lp === p ? `(${formatAst(node.left)})` : formatAst(node.left);
      const r = rp < p || (node.op === "-" || node.op === "/") && rp === p ? `(${formatAst(node.right)})` : formatAst(node.right);
      if (node.op === "^") return `${l}^${r}`;
      return `${l} ${node.op} ${r}`;
    }
  }
}
function numericalDerivative(fn, x, h = 1e-5) {
  const f1 = fn(x + h);
  const f2 = fn(x - h);
  if (!Number.isFinite(f1) || !Number.isFinite(f2)) return NaN;
  return (f1 - f2) / (2 * h);
}
function numericalSecondDerivative(fn, x, h = 1e-4) {
  const f1 = fn(x + h);
  const f0 = fn(x);
  const f2 = fn(x - h);
  if (!Number.isFinite(f1) || !Number.isFinite(f0) || !Number.isFinite(f2)) return NaN;
  return (f1 - 2 * f0 + f2) / (h * h);
}
function simpsonIntegral(fn, a, b, subintervals = 400) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return { value: NaN, valid: false, warning: "Invalid limits." };
  if (Math.abs(b - a) < 1e-12) return { value: 0, valid: true };
  const sign = b < a ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const n = subintervals % 2 === 0 ? subintervals : subintervals + 1;
  const h = (hi - lo) / n;
  let sum = 0;
  let badSamples = 0;
  for (let i = 0; i <= n; i++) {
    const x = lo + i * h;
    let y = fn(x);
    if (!Number.isFinite(y)) {
      const left = fn(x - h * 1e-3);
      const right = fn(x + h * 1e-3);
      if (Number.isFinite(left) && Number.isFinite(right)) {
        y = (left + right) / 2;
      } else {
        badSamples++;
        continue;
      }
    }
    const weight = i === 0 || i === n ? 1 : i % 2 === 1 ? 4 : 2;
    sum += weight * y;
  }
  if (badSamples > n * 0.25) {
    return { value: NaN, valid: false, warning: "Function undefined or singular on too much of [a, b]." };
  }
  const value = sign * (h / 3) * sum;
  return {
    value,
    valid: Number.isFinite(value),
    warning: badSamples > 0 ? "Numerical approximation skips singular/undefined points." : void 0
  };
}
function tryAntiderivative(raw) {
  const s = raw.replace(/\s+/g, "").toLowerCase();
  const table = {
    "x": "x²/2 + C",
    "x^2": "x³/3 + C",
    "x^3": "x⁴/4 + C",
    "x^4": "x⁵/5 + C",
    "x^3-3x": "x⁴/4 - (3/2)x² + C",
    "x^3-3*x": "x⁴/4 - (3/2)x² + C",
    "sin(x)": "-cos(x) + C",
    "cos(x)": "sin(x) + C",
    "e^x": "e^x + C",
    "exp(x)": "e^x + C",
    "1/x": "ln|x| + C",
    "ln(x)": "x·ln(x) - x + C",
    "tan(x)": "-ln|cos(x)| + C",
    "sec(x)^2": "tan(x) + C",
    "sqrt(x)": "(2/3)x^(3/2) + C",
    "sin(x)/x": "Si(x) + C (non-elementary)"
  };
  if (table[s]) return table[s];
  const mono = s.match(/^([+-]?\d*\.?\d*)\*?x(?:\^([+-]?\d+))?$/);
  if (mono) {
    const cStr = mono[1];
    const c = cStr === "" || cStr === "+" ? 1 : cStr === "-" ? -1 : Number(cStr);
    const p = mono[2] ? Number(mono[2]) : 1;
    if (p === -1) return `${c === 1 ? "" : c}ln|x| + C`;
    const newP = p + 1;
    const coeff = Number((c / newP).toFixed(4));
    return `${coeff}x^${newP} + C`;
  }
  return null;
}
function bisectRoot(fn, a, b, iter = 36) {
  let lo = a;
  let hi = b;
  let flo = fn(lo);
  let fhi = fn(hi);
  if (!Number.isFinite(flo) || !Number.isFinite(fhi)) return null;
  if (Math.abs(flo) < 1e-10) return lo;
  if (Math.abs(fhi) < 1e-10) return hi;
  if (flo * fhi > 0) return null;
  for (let i = 0; i < iter; i++) {
    const mid = (lo + hi) / 2;
    const fmid = fn(mid);
    if (!Number.isFinite(fmid)) return null;
    if (Math.abs(fmid) < 1e-10) return mid;
    if (flo * fmid <= 0) {
      hi = mid;
      fhi = fmid;
    } else {
      lo = mid;
      flo = fmid;
    }
  }
  const root = (lo + hi) / 2;
  return Math.abs(fn(root)) < 0.01 ? root : null;
}
function findRoots(fn, xMin, xMax, samples = 320) {
  const roots = [];
  const step = (xMax - xMin) / samples;
  let prevX = xMin;
  let prevY = fn(prevX);
  for (let i = 1; i <= samples; i++) {
    const x = xMin + i * step;
    const y = fn(x);
    if (Number.isFinite(prevY) && Number.isFinite(y)) {
      if (Math.abs(y) < 1e-8) {
        roots.push(x);
      } else if (prevY * y < 0 && Math.abs(prevY - y) < 1e4) {
        const r = bisectRoot(fn, prevX, x);
        if (r !== null && Math.abs(fn(r)) < 0.05) roots.push(r);
      }
    }
    prevX = x;
    prevY = y;
  }
  return dedupeSorted(roots, Math.max(1e-3, (xMax - xMin) * 5e-3));
}
function findCriticalPoints(fn, dfn, xMin, xMax) {
  const xs = findRoots(dfn, xMin, xMax, 300);
  const out = [];
  for (const x of xs) {
    const y = fn(x);
    if (!Number.isFinite(y)) continue;
    const h = Math.max(1e-4, (xMax - xMin) * 1e-4);
    const leftSlope = dfn(x - h);
    const rightSlope = dfn(x + h);
    if (!Number.isFinite(leftSlope) || !Number.isFinite(rightSlope)) continue;
    let kind = "saddle";
    if (leftSlope > 0 && rightSlope < 0) kind = "local_max";
    else if (leftSlope < 0 && rightSlope > 0) kind = "local_min";
    out.push({ x, y, kind });
  }
  return out;
}
function findInflectionPoints(fn, d2fn, xMin, xMax) {
  const xs = findRoots(d2fn, xMin, xMax, 260);
  return xs.map((x) => ({ x, y: fn(x) })).filter((pt) => Number.isFinite(pt.y));
}
function findIntersections(f1, f2, xMin, xMax) {
  const xs = findRoots((x) => f1(x) - f2(x), xMin, xMax, 300);
  return xs.map((x) => ({ x, y: f1(x) })).filter((pt) => Number.isFinite(pt.y) && Math.abs(pt.y - f2(xApprox(pt.x))) < 0.05);
}
function xApprox(x) {
  return x;
}
function analyzeIntervals(dfn, xMin, xMax, samples = 160) {
  const step = (xMax - xMin) / samples;
  const increasing = [];
  const decreasing = [];
  let mode = "none";
  let start = xMin;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + i * step;
    const d = dfn(x);
    const nextMode = !Number.isFinite(d) || Math.abs(d) < 1e-4 ? "none" : d > 0 ? "inc" : "dec";
    if (nextMode !== mode) {
      if (mode === "inc" && x - step > start) increasing.push([start, x - step]);
      if (mode === "dec" && x - step > start) decreasing.push([start, x - step]);
      mode = nextMode;
      start = x;
    }
  }
  if (mode === "inc" && xMax > start) increasing.push([start, xMax]);
  if (mode === "dec" && xMax > start) decreasing.push([start, xMax]);
  return { increasing, decreasing };
}
function dedupeSorted(vals, eps) {
  const sorted = [...vals].sort((a, b) => a - b);
  const out = [];
  for (const v of sorted) {
    if (out.length === 0 || Math.abs(v - out[out.length - 1]) > eps) {
      out.push(v);
    }
  }
  return out;
}
const DEFAULT_FUNCS = [
  { id: "f1", expr: "x^3 - 3x", color: "#0ea5e9", visible: true },
  { id: "f2", expr: "sin(x)", color: "#f97316", visible: true }
];
const PALETTE = ["#0ea5e9", "#f97316", "#10b981", "#a855f7", "#ef4444", "#eab308"];
const PRESETS = ["x^3 - 3x", "sin(x)/x", "x^2", "e^x", "ln(x)", "tan(x)", "cos(2x)*e^(-0.2*x)"];
function FunctionGrapher(props) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const canvasRef = reactExports.useRef(null);
  const [funcs, setFuncs] = reactExports.useState(DEFAULT_FUNCS);
  const [activeId, setActiveId] = reactExports.useState("f1");
  const [xMin, setXMin] = reactExports.useState(-6);
  const [xMax, setXMax] = reactExports.useState(6);
  const [yMin, setYMin] = reactExports.useState(-5);
  const [yMax, setYMax] = reactExports.useState(5);
  const [showGrid, setShowGrid] = reactExports.useState(true);
  const [showDerivative, setShowDerivative] = reactExports.useState(true);
  const [showSecondDeriv, setShowSecondDeriv] = reactExports.useState(false);
  const [showTangent, setShowTangent] = reactExports.useState(true);
  const [tangentX, setTangentX] = reactExports.useState(0.5);
  const [showIntegral, setShowIntegral] = reactExports.useState(false);
  const [intA, setIntA] = reactExports.useState(-1);
  const [intB, setIntB] = reactExports.useState(2);
  const dragRef = reactExports.useRef(null);
  const compiled = reactExports.useMemo(() => {
    return funcs.map((f) => {
      const c = compileExpression(f.expr);
      const dAst = c.ok && c.ast ? differentiateAst(c.ast) : null;
      const d2Ast = dAst ? differentiateAst(dAst) : null;
      const fn = c.fn;
      const dfn = dAst ? (x) => evaluateAst(dAst, x) : fn ? (x) => numericalDerivative(fn, x) : void 0;
      const d2fn = d2Ast ? (x) => evaluateAst(d2Ast, x) : fn ? (x) => numericalSecondDerivative(fn, x) : void 0;
      return {
        ...f,
        ok: c.ok,
        error: c.error,
        fn,
        dfn,
        d2fn,
        dLabel: dAst ? formatAst(dAst) : "Numerical central diff",
        d2Label: d2Ast ? formatAst(d2Ast) : "Numerical 2nd diff",
        isSymbolic: Boolean(dAst),
        antiderivative: tryAntiderivative(f.expr)
      };
    });
  }, [funcs]);
  const active = compiled.find((c) => c.id === activeId) ?? compiled[0];
  const analysis = reactExports.useMemo(() => {
    if (!active?.ok || !active.fn || !active.dfn || !active.d2fn) return null;
    const roots = findRoots(active.fn, xMin, xMax);
    const crits = findCriticalPoints(active.fn, active.dfn, xMin, xMax);
    const inflections = findInflectionPoints(active.fn, active.d2fn, xMin, xMax);
    const intervals = analyzeIntervals(active.dfn, xMin, xMax);
    const yIntercept = active.fn(0);
    const integral = showIntegral ? simpsonIntegral(active.fn, intA, intB) : null;
    const others = compiled.filter((c) => c.id !== active.id && c.visible && c.ok && c.fn);
    const intersections = others.flatMap(
      (o) => findIntersections(active.fn, o.fn, xMin, xMax).map((pt) => ({ ...pt, withExpr: o.expr }))
    );
    return { roots, crits, inflections, intervals, yIntercept, integral, intersections };
  }, [active, compiled, xMin, xMax, showIntegral, intA, intB]);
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
    const toPxX = (x) => (x - xMin) / (xMax - xMin) * w;
    const toPxY = (y) => (yMax - y) / (yMax - yMin) * h;
    const spanX = xMax - xMin;
    const step = spanX > 25 ? 5 : spanX > 12 ? 2 : spanX > 4 ? 1 : 0.5;
    if (showGrid) {
      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.14)" : "rgba(14,116,144,0.12)";
      ctx.lineWidth = 1;
      for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
        const px = toPxX(x);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.stroke();
      }
      for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
        const py = toPxY(y);
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = isDark ? "rgba(226,232,240,0.45)" : "rgba(15,23,42,0.5)";
    ctx.lineWidth = 1.5;
    if (yMin <= 0 && yMax >= 0) {
      const py = toPxY(0);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      const px = toPxX(0);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
      ctx.stroke();
    }
    ctx.fillStyle = isDark ? "rgba(148,163,184,0.8)" : "rgba(30,41,59,0.7)";
    ctx.font = "10px monospace";
    const axisY = Math.min(h - 14, Math.max(12, toPxY(0) + 12));
    for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      ctx.fillText(Number(x.toFixed(1)).toString(), toPxX(x) + 2, axisY);
    }
    const axisX = Math.min(w - 28, Math.max(4, toPxX(0) + 4));
    for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      ctx.fillText(Number(y.toFixed(1)).toString(), axisX, toPxY(y) - 2);
    }
    if (showIntegral && active?.ok && active.fn) {
      const lo = Math.min(intA, intB);
      const hi = Math.max(intA, intB);
      const samples = 180;
      ctx.fillStyle = "rgba(14,165,233,0.22)";
      ctx.beginPath();
      ctx.moveTo(toPxX(lo), toPxY(0));
      for (let i = 0; i <= samples; i++) {
        const x = lo + (hi - lo) * i / samples;
        const y = active.fn(x);
        if (Number.isFinite(y)) {
          ctx.lineTo(toPxX(x), toPxY(Math.max(yMin - 2, Math.min(yMax + 2, y))));
        }
      }
      ctx.lineTo(toPxX(hi), toPxY(0));
      ctx.closePath();
      ctx.fill();
    }
    const plotCurve = (fn, color, width, dashed = false) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([6, 4]);
      ctx.beginPath();
      let penDown = false;
      let prevY = 0;
      const steps = Math.max(400, w);
      for (let i = 0; i <= steps; i++) {
        const x = xMin + (xMax - xMin) * i / steps;
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > 1e5) {
          penDown = false;
          continue;
        }
        const py = toPxY(y);
        if (!penDown || Math.abs(y - prevY) > (yMax - yMin) * 1.5) {
          ctx.moveTo(toPxX(x), py);
          penDown = true;
        } else {
          ctx.lineTo(toPxX(x), py);
        }
        prevY = y;
      }
      ctx.stroke();
      ctx.restore();
    };
    for (const c of compiled) {
      if (c.visible && c.ok && c.fn) {
        plotCurve(c.fn, c.color, c.id === active?.id ? 2.6 : 1.9);
      }
    }
    if (active?.ok && active.dfn && showDerivative) {
      plotCurve(active.dfn, "#a855f7", 1.7, true);
    }
    if (active?.ok && active.d2fn && showSecondDeriv) {
      plotCurve(active.d2fn, "#10b981", 1.4, true);
    }
    if (showTangent && active?.ok && active.fn && active.dfn) {
      const y0 = active.fn(tangentX);
      const slope = active.dfn(tangentX);
      if (Number.isFinite(y0) && Number.isFinite(slope)) {
        plotCurve((x) => y0 + slope * (x - tangentX), "#f59e0b", 1.8);
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(toPxX(tangentX), toPxY(y0), 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
    if (analysis) {
      const drawDot = (x, y, color, label) => {
        const px = toPxX(x);
        const py = toPxY(y);
        if (px < -10 || px > w + 10 || py < -10 || py > h + 10) return;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
        if (label) {
          ctx.fillStyle = isDark ? "#e2e8f0" : "#0f172a";
          ctx.font = "bold 10px monospace";
          ctx.fillText(label, px + 6, py - 6);
        }
      };
      analysis.roots.forEach((r) => drawDot(r, 0, "#ef4444"));
      analysis.crits.forEach(
        (cp) => drawDot(cp.x, cp.y, cp.kind === "local_max" ? "#10b981" : "#3b82f6", cp.kind === "local_max" ? "max" : cp.kind === "local_min" ? "min" : "")
      );
      analysis.intersections.forEach((pt) => drawDot(pt.x, pt.y, "#f43f5e", "∩"));
    }
  }, [compiled, active, analysis, xMin, xMax, yMin, yMax, showGrid, showDerivative, showSecondDeriv, showTangent, tangentX, showIntegral, intA, intB, isDark]);
  const handleReset = () => {
    setFuncs(DEFAULT_FUNCS);
    setActiveId("f1");
    setXMin(-6);
    setXMax(6);
    setYMin(-5);
    setYMax(5);
    setTangentX(0.5);
    setIntA(-1);
    setIntB(2);
    setShowDerivative(true);
    setShowSecondDeriv(false);
    setShowIntegral(false);
  };
  const handleZoom = (factor) => {
    const cx = (xMin + xMax) / 2;
    const cy = (yMin + yMax) / 2;
    const hx = (xMax - xMin) / 2 * factor;
    const hy = (yMax - yMin) / 2 * factor;
    setXMin(cx - hx);
    setXMax(cx + hx);
    setYMin(cy - hy);
    setYMax(cy + hy);
  };
  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "function-graph.png";
    a.click();
  };
  const slopeNow = active?.ok && active.dfn ? active.dfn(tangentX) : NaN;
  const valNow = active?.ok && active.fn ? active.fn(tangentX) : NaN;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SimulatorWorkspace,
    {
      ...props,
      onReset: handleReset,
      onExport: handleExport,
      controlsPanel: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "Functions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-8 text-xs rounded-lg gap-1",
                onClick: () => {
                  const id = `f${Date.now()}`;
                  const color = PALETTE[funcs.length % PALETTE.length];
                  setFuncs([...funcs, { id, expr: "cos(x)", color, visible: true }]);
                  setActiveId(id);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }),
                  " Add"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: compiled.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              onClick: () => setActiveId(f.id),
              className: `p-2 rounded-xl border transition-all space-y-1 cursor-pointer ${active?.id === f.id ? "border-primary bg-primary/5" : "border-border/70 bg-muted/20"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-full shrink-0", style: { backgroundColor: f.color } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: f.expr,
                      onChange: (e) => setFuncs((prev) => prev.map((x) => x.id === f.id ? { ...x, expr: e.target.value } : x)),
                      className: "h-7 font-mono text-xs bg-background",
                      placeholder: "e.g. sin(x)/x"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      onClick: (e) => {
                        e.stopPropagation();
                        setFuncs((prev) => prev.map((x) => x.id === f.id ? { ...x, visible: !x.visible } : x));
                      },
                      className: "p-1 text-muted-foreground hover:text-foreground",
                      title: "Toggle visibility",
                      children: f.visible ? /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  funcs.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      onClick: (e) => {
                        e.stopPropagation();
                        setFuncs((prev) => prev.filter((x) => x.id !== f.id));
                      },
                      className: "p-1 text-muted-foreground hover:text-red-500",
                      title: "Remove",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                !f.ok && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-500", children: f.error })
              ]
            },
            f.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 pt-1", children: PRESETS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setFuncs((prev) => prev.map((x) => x.id === active?.id ? { ...x, expr: p } : x)),
              className: "px-2 py-0.5 rounded-md bg-muted hover:bg-primary/15 text-xs font-mono text-foreground cursor-pointer",
              children: p
            },
            p
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 pt-3 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground block", children: "Calculus Overlays (Active f)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Show Grid" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showGrid, onCheckedChange: setShowGrid })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-purple-500 font-semibold", children: "Show f'(x) (Derivative)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showDerivative, onCheckedChange: setShowDerivative })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-emerald-500 font-semibold", children: "Show f''(x) (2nd Deriv.)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showSecondDeriv, onCheckedChange: setShowSecondDeriv })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-amber-500 font-semibold", children: "Tangent Line at x₀" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showTangent, onCheckedChange: setShowTangent })
          ] }),
          showTangent && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-mono text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "x₀ = ",
                tangentX.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "f(x₀) = ",
                Number.isFinite(valNow) ? valNow.toFixed(3) : "undef"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { value: [tangentX], min: xMin, max: xMax, step: 0.05, onValueChange: ([v]) => setTangentX(v) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-mono text-amber-600 dark:text-amber-400", children: [
              "Slope f'(x₀) = ",
              Number.isFinite(slopeNow) ? slopeNow.toFixed(4) : "undef"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-sky-500 font-semibold", children: "Definite Integral ∫[a,b]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: showIntegral, onCheckedChange: setShowIntegral })
          ] }),
          showIntegral && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Lower (a)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", step: "0.5", value: intA, onChange: (e) => setIntA(Number(e.target.value)), className: "h-8 text-xs font-mono" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Upper (b)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", step: "0.5", value: intB, onChange: (e) => setIntB(Number(e.target.value)), className: "h-8 text-xs font-mono" })
            ] })
          ] })
        ] }),
        active?.ok && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-3 border-t border-border/60 font-mono text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-purple-500/10 border border-purple-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-purple-600 dark:text-purple-300", children: [
              "f'(x) ",
              active.isSymbolic ? "(Symbolic)" : "(Numerical fallback)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "break-all text-foreground", children: active.dLabel })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-emerald-600 dark:text-emerald-300", children: "f''(x)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "break-all text-foreground", children: active.d2Label })
          ] }),
          showIntegral && analysis?.integral && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-sky-600 dark:text-sky-300", children: [
              "∫(",
              intA,
              "→",
              intB,
              ") f(x) dx (Simpson numerical)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-black text-foreground", children: analysis.integral.valid ? analysis.integral.value.toFixed(5) : "Undefined" }),
            active.antiderivative && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              "F(x) = ",
              active.antiderivative
            ] }),
            analysis.integral.warning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-amber-500", children: analysis.integral.warning })
          ] })
        ] })
      ] }),
      bottomExtra: analysis && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl border border-border/80 bg-card space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: "Roots & Intercepts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-muted-foreground", children: [
            "y-int: ",
            Number.isFinite(analysis.yIntercept) ? `(0, ${analysis.yIntercept.toFixed(2)})` : "undef"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-red-500", children: [
            "Roots: ",
            analysis.roots.length ? analysis.roots.map((r) => r.toFixed(2)).join(", ") : "None in view"
          ] }),
          analysis.intersections.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-rose-500", children: [
            "∩: ",
            analysis.intersections.map((p) => `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`).join(", ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl border border-border/80 bg-card space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: "Extrema & Inflections" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-muted-foreground space-y-0.5", children: [
            analysis.crits.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "No critical points in view" }) : analysis.crits.slice(0, 4).map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              c.kind === "local_max" ? "Local Max" : c.kind === "local_min" ? "Local Min" : "Saddle",
              ": (",
              c.x.toFixed(2),
              ", ",
              c.y.toFixed(2),
              ")"
            ] }, i)),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              "Inflection: ",
              analysis.inflections.length ? analysis.inflections.slice(0, 3).map((p) => `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`).join(", ") : "None"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl border border-border/80 bg-card space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-foreground", children: "Monotonicity Intervals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-emerald-600 dark:text-emerald-400", children: [
            "↑ ",
            analysis.intervals.increasing.length ? analysis.intervals.increasing.map(([a, b]) => `[${a.toFixed(1)}, ${b.toFixed(1)}]`).join(" ") : "—"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-amber-600 dark:text-amber-400", children: [
            "↓ ",
            analysis.intervals.decreasing.length ? analysis.intervals.decreasing.map(([a, b]) => `[${a.toFixed(1)}, ${b.toFixed(1)}]`).join(" ") : "—"
          ] })
        ] })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl border border-border/80 overflow-hidden bg-card shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 z-10 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", size: "sm", className: "h-7 w-7 p-0 rounded-lg", onClick: () => handleZoom(0.75), title: "Zoom in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", size: "sm", className: "h-7 w-7 p-0 rounded-lg", onClick: () => handleZoom(1.33), title: "Zoom out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomOut, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "secondary",
              size: "sm",
              className: "h-7 px-2 text-xs rounded-lg",
              onClick: () => {
                setXMin(-6);
                setXMax(6);
                setYMin(-5);
                setYMax(5);
              },
              children: "Reset View"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-card/80 backdrop-blur border border-border/60 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Move, { className: "w-3 h-3" }),
          " Drag to pan · x∈[",
          xMin.toFixed(1),
          ", ",
          xMax.toFixed(1),
          "]"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "canvas",
          {
            ref: canvasRef,
            className: "w-full h-[460px] cursor-grab active:cursor-grabbing block touch-none",
            onPointerDown: (e) => {
              e.target.setPointerCapture(e.pointerId);
              dragRef.current = { x: e.clientX, y: e.clientY, xMin, xMax, yMin, yMax };
            },
            onPointerMove: (e) => {
              const d = dragRef.current;
              if (!d || !canvasRef.current) return;
              const rect = canvasRef.current.getBoundingClientRect();
              const dx = (e.clientX - d.x) / rect.width * (d.xMax - d.xMin);
              const dy = (e.clientY - d.y) / rect.height * (d.yMax - d.yMin);
              setXMin(d.xMin - dx);
              setXMax(d.xMax - dx);
              setYMin(d.yMin + dy);
              setYMax(d.yMax + dy);
            },
            onPointerUp: () => {
              dragRef.current = null;
            }
          }
        )
      ] })
    }
  );
}
export {
  FunctionGrapher as default
};
