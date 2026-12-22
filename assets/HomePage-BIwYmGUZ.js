import { c as createLucideIcon, u as useLocalStorage, a as useTagsContext, j as jsxRuntimeExports, C as Card, L as Link, m as motion, b as useStreakContext, A as AnimatePresence, F as Flame, T as TARGET_SECONDS, X, d as useAppContext, V as Volume2, e as ChevronUp, P as Pause, f as Play, I as Input, g as ChevronDown, B as Button, h as useSeasonContext, i as useLocation, S as Sparkles, k as BookOpen, l as FileText, n as CalendarDays, o as useLockdown, p as Lock, q as Check } from "./index-BOULlPxO.js";
import { b as reactExports, d as reactDomExports } from "./vendor-charts-CW5CsxqW.js";
import { C as Clock } from "./clock-DxyIFg2S.js";
import { A as ArrowRight } from "./arrow-right-CFzdBxXq.js";
import { C as CircleCheck } from "./circle-check-B48ID7SR.js";
import { C as CircleX } from "./circle-x-DHT6Yqt1.js";
import { Z as Zap, R as RotateCcw, T as Target } from "./zap-DKnzuAV3.js";
import { T as Timer, M as MapPin } from "./timer-ha2PZ1tO.js";
import { T as Trash2 } from "./trash-2-CSRmWSCy.js";
import { P as Plus } from "./plus-G3iMZoQ6.js";
import { W as WebGLRenderer, S as Scene, P as PerspectiveCamera, A as AmbientLight, D as DirectionalLight, a as PointLight, G as Group, b as SphereGeometry, M as MeshBasicMaterial, c as Mesh, d as MeshStandardMaterial, I as InstancedMesh, O as Object3D, T as TorusGeometry, B as BufferGeometry, e as BufferAttribute, f as PointsMaterial, g as Points, C as Clock$1, h as MOUSE } from "./three.module-DyhZ3SHm.js";
import { O as OrbitControls } from "./OrbitControls-kgZtiHxh.js";
import { g as gsapWithCSS } from "./index-DuE_I50E.js";
import { P as Pencil } from "./pencil-DqOocca9.js";
import "./vendor-firebase-C_hAKoH5.js";
const __iconNode$6 = [
  ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
  ["path", { d: "M12 9v4l2 2", key: "1c63tq" }],
  ["path", { d: "M5 3 2 6", key: "18tl5t" }],
  ["path", { d: "m22 6-3-3", key: "1opdir" }],
  ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
  ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }]
];
const AlarmClock = createLucideIcon("alarm-clock", __iconNode$6);
const __iconNode$5 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
      key: "kmsa83"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const CirclePlay = createLucideIcon("circle-play", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
      key: "1jaruq"
    }
  ]
];
const Flag = createLucideIcon("flag", __iconNode$3);
const __iconNode$2 = [
  ["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }],
  ["path", { d: "M12 18V2l7 4", key: "g04rme" }]
];
const Music2 = createLucideIcon("music-2", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",
      key: "139s4v"
    }
  ],
  ["path", { d: "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4", key: "1dlkgp" }],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Sprout = createLucideIcon("sprout", __iconNode$1);
const __iconNode = [
  ["path", { d: "M12 10v2.2l1.6 1", key: "n3r21l" }],
  [
    "path",
    { d: "m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05", key: "18k57s" }
  ],
  ["path", { d: "m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05", key: "16ny36" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }]
];
const Watch = createLucideIcon("watch", __iconNode);
function getTodayStr() {
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function formatTime(isoString) {
  const d = new Date(isoString);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}
function CalendarWidget() {
  const [events] = useLocalStorage("jee_cal_events", []);
  const [markedEvents, setMarkedEvents] = useLocalStorage("jee_today_marked", []);
  const { getTag } = useTagsContext();
  const today = getTodayStr();
  const getTodayStatus = (eventId) => {
    const found = [...markedEvents].reverse().find((m) => m.eventId === eventId && new Date(m.timestamp).toISOString().slice(0, 10) === today);
    return found ? found.status : null;
  };
  const todayEvents = events.filter((ev) => new Date(ev.start).toISOString().slice(0, 10) === today).sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  const handleMark = (eventId, status) => {
    const current = getTodayStatus(eventId);
    setMarkedEvents((prev) => {
      const filtered = prev.filter(
        (m) => !(m.eventId === eventId && new Date(m.timestamp).toISOString().slice(0, 10) === today)
      );
      if (current === status) return filtered;
      return [...filtered, { eventId, status, timestamp: Date.now() }];
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lab-neu p-5 sm:p-6 flex flex-col h-full min-h-[260px] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lab-neu-inset h-8 w-8 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-foreground tracking-tight", children: "Today's Schedule" }),
        todayEvents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary", children: todayEvents.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { href: "/calendar", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-semibold text-muted-foreground hover:text-primary flex items-center gap-1 cursor-pointer transition-colors px-2 py-1 rounded-lg hover:bg-muted/60", children: [
        "Calendar",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto space-y-2.5 pr-0.5", children: todayEvents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-8 text-muted-foreground h-full gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lab-neu-inset h-11 w-11 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 text-primary/60" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground/70", children: "Clear schedule today" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { href: "/calendar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary hover:underline cursor-pointer", children: "+ Add event" }) })
    ] }) : todayEvents.map((ev, idx) => {
      const startTime = formatTime(ev.start);
      const endTime = formatTime(ev.end);
      const dotColor = ev.tags?.includes("tag_pw") ? "#ef4444" : ev.color;
      const status = getTodayStatus(ev.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 6 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: idx * 0.04 },
          className: `lab-neu-inset px-3.5 py-3 flex items-center gap-3 group hover:border-primary/35 transition-all ${status === "done" ? "opacity-85" : status === "cancel" ? "opacity-65" : ""}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-full shrink-0",
                style: { backgroundColor: status === "done" ? "#10b981" : status === "cancel" ? "#ef4444" : dotColor, boxShadow: `0 0 8px ${dotColor}66` }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-sm font-semibold text-foreground truncate leading-snug ${status === "done" ? "text-emerald-600 dark:text-emerald-400" : status === "cancel" ? "line-through text-muted-foreground" : ""}`,
                    children: ev.title
                  }
                ),
                status === "done" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400", children: "Done" }),
                status === "cancel" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/15 text-red-500", children: "Cancelled" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mt-0.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tabular-nums", children: [
                  startTime,
                  " – ",
                  endTime
                ] }),
                ev.tags?.slice(0, 2).map((tagId) => {
                  const tag = getTag(tagId);
                  return tag ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-medium opacity-85", style: { color: tag.color }, children: [
                    "#",
                    tag.name
                  ] }, tagId) : null;
                })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-1 transition-opacity shrink-0 ${status ? "opacity-100" : "opacity-70 sm:opacity-0 sm:group-hover:opacity-100"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => handleMark(ev.id, "done"),
                  className: `p-1.5 rounded-lg transition-colors cursor-pointer ${status === "done" ? "bg-emerald-500/20 text-emerald-500" : "hover:bg-emerald-500/15 text-emerald-500"}`,
                  title: status === "done" ? "Undo done" : "Mark done",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => handleMark(ev.id, "cancel"),
                  className: `p-1.5 rounded-lg transition-colors cursor-pointer ${status === "cancel" ? "bg-red-500/20 text-red-500" : "hover:bg-red-500/15 text-red-500"}`,
                  title: status === "cancel" ? "Undo cancelled" : "Cancel",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" })
                }
              )
            ] })
          ]
        },
        ev.id
      );
    }) })
  ] });
}
const ClockWidget = reactExports.memo(function ClockWidget2() {
  const [time, setTime] = reactExports.useState("");
  const [period, setPeriod] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [is24Hour, setIs24Hour] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const updateClock = () => {
      const now = /* @__PURE__ */ new Date();
      const hours = is24Hour ? now.getHours() : now.getHours() % 12 || 12;
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      setTime(`${hours.toString().padStart(2, "0")}:${minutes}:${seconds}`);
      setPeriod(is24Hour ? "24H" : now.getHours() >= 12 ? "PM" : "AM");
      setDate(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric"
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1e3);
    return () => clearInterval(interval);
  }, [is24Hour]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "studio-card p-6 flex flex-col items-center justify-center min-h-80 h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-cyan-500/5 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-2 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "p-1.5 rounded-lg bg-primary/10 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Live Clock" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center space-y-3 flex-1 flex flex-col items-center justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl md:text-6xl font-mono font-extrabold text-foreground tabular-nums tracking-tight", children: time || "00:00:00" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md", children: period })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base font-medium text-muted-foreground", children: date || "Loading..." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center p-1 rounded-xl bg-muted/70 border border-border/60 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setIs24Hour(false),
            className: `px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${!is24Hour ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            children: "12H"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setIs24Hour(true),
            className: `px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${is24Hour ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            children: "24H"
          }
        )
      ] })
    ] })
  ] });
});
function FireIcon({
  active,
  size = "md"
}) {
  const cls = {
    xs: "h-3.5 w-3.5",
    sm: "h-5 w-5",
    md: "h-6 w-6",
    lg: "h-9 w-9",
    xl: "h-14 w-14"
  };
  if (!active) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: `${cls[size]} text-muted-foreground/35` });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      animate: { scale: [1, 1.14, 0.96, 1.08, 1], rotate: [-4, 4, -2, 3, 0] },
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Flame,
        {
          className: cls[size],
          style: {
            color: "#f97316",
            filter: "drop-shadow(0 0 6px rgba(249,115,22,0.8)) drop-shadow(0 0 14px rgba(234,179,8,0.45))"
          }
        }
      )
    }
  );
}
function WeekGrid({ compact = false }) {
  const { streakData, todaySession } = useStreakContext();
  const today = /* @__PURE__ */ new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const dayOfWeek = today.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  const weekDates = labels.map((_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex gap-1.5 justify-between ${compact ? "mt-0" : "mt-4"}`, children: labels.map((lbl, i) => {
    const dateStr = weekDates[i];
    const record = streakData.records.find((r) => r.date === dateStr);
    const isToday = dateStr === todayStr;
    const isFuture = dateStr > todayStr;
    const isEarned = record?.type === "earned" || isToday && todaySession.streakEarned;
    const isExtended = record?.type === "extended";
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `${compact ? "text-[8px]" : "text-[9px]"} font-bold uppercase tracking-wider ${isToday ? "text-orange-500" : "text-muted-foreground"}`,
          children: lbl
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `${compact ? "w-6 h-6 border" : "w-8 h-8 border-2"} rounded-full flex items-center justify-center transition-all
                ${isEarned ? "border-orange-400 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-950/50 dark:to-amber-950/50 shadow-md shadow-orange-200 dark:shadow-orange-900/30" : isExtended ? "border-blue-400 bg-blue-50 dark:bg-blue-950/40" : isToday ? "border-primary/60 bg-primary/10" : isFuture ? "border-border/25 bg-transparent" : "border-border/40 bg-muted/30"}`,
          children: isEarned ? isToday ? /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: { scale: [1, 1.15, 1] }, transition: { duration: 1.6, repeat: Infinity, delay: i * 0.12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: compact ? "h-3 w-3" : "h-4 w-4", style: { color: "#f97316", filter: "drop-shadow(0 0 4px rgba(249,115,22,0.6))" } }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: compact ? "h-3 w-3" : "h-4 w-4", style: { color: "#f97316" } }) : isExtended ? /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: compact ? "h-3 w-3 text-blue-400" : "h-3.5 w-3.5 text-blue-400" }) : isToday ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "w-2 h-2 rounded-full bg-primary",
              animate: { scale: [1, 1.4, 1] },
              transition: { duration: 1.5, repeat: Infinity }
            }
          ) : null
        }
      )
    ] }, i);
  }) });
}
function fmtDate(dateStr) {
  const d = /* @__PURE__ */ new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}
function fmtTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}
function StreakModal({ onClose }) {
  const { streakData, todaySession, todayProgress, extendStreak, canExtend, extendsLeft } = useStreakContext();
  const [extended, setExtended] = reactExports.useState(false);
  const handleExtend = () => {
    const ok = extendStreak();
    if (ok) setExtended(true);
  };
  const secsLeft = Math.max(0, TARGET_SECONDS - todaySession.seconds);
  const minsLeft = Math.ceil(secsLeft / 60);
  const sortedRecords = [...streakData.records].sort(
    (a, b) => (b.date || "").localeCompare(a.date || "")
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute inset-0 bg-black/50 backdrop-blur-sm",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: onClose
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.88, y: 24 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.88, y: 24 },
        transition: { type: "spring", stiffness: 300, damping: 22 },
        className: "relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-sm z-10 overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-orange-950/40 dark:via-amber-950/30 dark:to-yellow-950/20 px-5 pt-5 pb-4 border-b border-orange-200/50 dark:border-orange-800/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: onClose,
                className: "absolute top-3 right-3 h-7 w-7 flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-muted-foreground transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.span,
                  {
                    initial: { scale: 0.7, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    className: "text-7xl font-black leading-none",
                    style: {
                      color: "#f97316",
                      textShadow: "3px 3px 0px rgba(234, 88, 12, 0.25)",
                      WebkitTextStroke: "1.5px rgba(234, 88, 12, 0.35)"
                    },
                    children: streakData.currentStreak
                  },
                  streakData.currentStreak
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FireIcon, { active: todaySession.streakEarned, size: "sm" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground leading-tight", children: "Days Streak!!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Every day counts!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Keep the momentum going!" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(WeekGrid, {})
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: "Today's Progress" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                fmtTime(todaySession.seconds),
                " / 10m"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: `h-full rounded-full transition-colors ${todaySession.streakEarned ? "bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400" : "bg-primary"}`,
                initial: { width: 0 },
                animate: { width: `${todayProgress}%` },
                transition: { duration: 0.8, ease: "easeOut" }
              }
            ) }),
            todaySession.streakEarned ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-orange-500 font-semibold mt-1", children: "✓ Today's streak earned!" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-1", children: [
              minsLeft,
              " min left to earn today's streak"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: "Extend Streak" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
                  extendsLeft,
                  " / 5 uses remaining this month"
                ] }),
                extended && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0, y: -4 },
                    animate: { opacity: 1, y: 0 },
                    className: "text-[10px] text-blue-500 font-medium mt-0.5",
                    children: "✓ Streak extended for today!"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: handleExtend,
                  disabled: !canExtend || extended,
                  className: `shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all
                ${canExtend && !extended ? "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md hover:shadow-orange-500/30 active:scale-95" : "bg-muted text-muted-foreground cursor-not-allowed"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3" }),
                    "Extend"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mt-2", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-1 flex-1 rounded-full transition-colors ${i < extendsLeft ? "bg-orange-400" : "bg-muted"}`
              },
              i
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-48 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2", children: "History" }),
            sortedRecords.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-8 w-8 mx-auto text-muted-foreground/20 mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No records yet — start your streak!" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: sortedRecords.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -8 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: i * 0.04 },
                className: "flex items-center gap-2",
                children: [
                  r.type === "earned" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Flame,
                    {
                      className: "h-3.5 w-3.5 flex-shrink-0",
                      style: { color: "#f97316" }
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5 text-blue-400 flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground flex-1 truncate", children: fmtDate(r.date) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-[9px] px-2 py-0.5 rounded-full font-semibold whitespace-nowrap
                        ${r.type === "earned" ? "bg-orange-500/15 text-orange-600 dark:text-orange-400" : "bg-blue-500/15 text-blue-600 dark:text-blue-400"}`,
                      children: r.type === "earned" ? "Streak Earned" : "Extended"
                    }
                  )
                ]
              },
              i
            )) })
          ] }) })
        ]
      }
    )
  ] });
}
function StreakCard() {
  const { streakData, todaySession, todayProgress } = useStreakContext();
  const [showModal, setShowModal] = reactExports.useState(false);
  const todayDone = todaySession.streakEarned;
  const todayMins = Math.floor(todaySession.seconds / 60);
  const todaySecs = todaySession.seconds % 60;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: `relative flex h-full flex-col justify-between gap-3 overflow-hidden rounded-2xl border p-4 sm:p-5 shadow-sm transition-colors ${todayDone ? "border-orange-300/70 bg-gradient-to-br from-orange-50/80 via-amber-50/50 to-card dark:border-orange-800/50 dark:from-orange-950/30 dark:via-amber-950/15 dark:to-card" : "border-border bg-gradient-to-br from-card via-card to-muted/50"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: `absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl ${todayDone ? "bg-orange-400/20" : "bg-primary/10"}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowModal(true),
              className: `relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform hover:scale-105 active:scale-95 ${todayDone ? "border-orange-400/40 bg-orange-500/10 shadow-md shadow-orange-500/10" : "border-border bg-background/70 hover:border-primary/40"}`,
              title: "View streak details",
              "aria-label": `View ${streakData.currentStreak} day prep streak details`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FireIcon, { active: todayDone, size: "md" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground", children: "Prep Streak" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-2xl font-bold leading-tight tabular-nums text-foreground", children: [
              streakData.currentStreak,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-muted-foreground", children: streakData.currentStreak === 1 ? "day" : "days" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${todayDone ? "border-orange-400/30 bg-orange-500/10 text-orange-600 dark:text-orange-300" : "border-primary/20 bg-primary/5 text-muted-foreground"}`, children: todayDone ? "Earned" : "Today" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative space-y-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[10px] font-medium text-muted-foreground", children: todayDone ? "Daily study goal complete" : `${todayMins}m ${todaySecs.toString().padStart(2, "0")}s of 10 min` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-bold tabular-nums text-foreground", children: [
            todayProgress,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            role: "progressbar",
            "aria-label": "Today's prep streak progress",
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": todayProgress,
            className: "h-2 overflow-hidden rounded-full bg-muted/80",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "h-full rounded-full bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400",
                initial: { width: 0 },
                animate: { width: `${todayProgress}%` },
                transition: { duration: 0.6, ease: "easeOut" }
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative border-t border-border/60 pt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WeekGrid, { compact: true }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showModal && /* @__PURE__ */ jsxRuntimeExports.jsx(StreakModal, { onClose: () => setShowModal(false) }) })
  ] });
}
let audioCtx = null;
let _volume = 0.7;
function setBeepVolume(v) {
  _volume = Math.max(0, Math.min(1, v));
}
function getBeepVolume() {
  return _volume;
}
function getCtx() {
  if (!audioCtx || audioCtx.state === "closed") {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}
function beep(freq, startTime, duration, gain = 0.4) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.connect(g);
  g.connect(ctx.destination);
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startTime);
  const scaledGain = gain * _volume;
  g.gain.setValueAtTime(0, startTime);
  g.gain.linearRampToValueAtTime(scaledGain, startTime + 0.01);
  g.gain.exponentialRampToValueAtTime(1e-4, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}
function playTimerDone() {
  try {
    if (_volume === 0) return;
    const ctx = getCtx();
    const t = ctx.currentTime;
    beep(880, t, 0.18);
    beep(880, t + 0.22, 0.18);
    beep(1100, t + 0.44, 0.35, 0.5);
  } catch {
  }
}
function playAlarmRing() {
  try {
    if (_volume === 0) return;
    const ctx = getCtx();
    const t = ctx.currentTime;
    for (let i = 0; i < 5; i++) {
      beep(960, t + i * 0.28, 0.18);
      beep(760, t + i * 0.28 + 0.12, 0.1, 0.3);
    }
  } catch {
  }
}
const DAY_NAMES = ["S", "M", "T", "W", "T", "F", "S"];
const SOUNDS = ["Chime", "Bells", "Beep", "Alert"];
const STORAGE_TIMERS = "jee_tm_timers";
const STORAGE_ALARMS = "jee_tm_alarms";
function fmtSecs(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor(s % 3600 / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
function fmtMs(ms) {
  const h = Math.floor(ms / 36e5);
  const m = Math.floor(ms % 36e5 / 6e4);
  const s = Math.floor(ms % 6e4 / 1e3);
  const cs = Math.floor(ms % 1e3 / 10);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}
function timeUntil(h12, m, isPM) {
  const now = /* @__PURE__ */ new Date();
  const targetHour = isPM ? h12 === 12 ? 12 : h12 + 12 : h12 === 12 ? 0 : h12;
  const target = new Date(now);
  target.setHours(targetHour, m, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  const diff = target.getTime() - now.getTime();
  const totalMins = Math.floor(diff / 6e4);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hours === 0) return `in ${mins}m`;
  if (mins === 0) return `in ${hours}h`;
  return `in ${hours}h ${mins}m`;
}
function loadTimers() {
  try {
    const raw = localStorage.getItem(STORAGE_TIMERS);
    if (raw) return JSON.parse(raw).map((t) => ({ ...t, running: false }));
  } catch {
  }
  return [];
}
function loadAlarms() {
  try {
    const raw = localStorage.getItem(STORAGE_ALARMS);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return [];
}
function SpinInput({
  value,
  min,
  max,
  wrap = false,
  onChange,
  className
}) {
  const [raw, setRaw] = reactExports.useState(String(value).padStart(2, "0"));
  reactExports.useEffect(() => {
    setRaw(String(value).padStart(2, "0"));
  }, [value]);
  const clamp = (n) => {
    if (wrap) {
      const range = max - min + 1;
      return ((n - min) % range + range) % range + min;
    }
    return Math.min(max, Math.max(min, n));
  };
  const commit = (raw2) => {
    const n = parseInt(raw2, 10);
    onChange(isNaN(n) ? value : clamp(n));
  };
  const onWheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onChange(clamp(value + (e.deltaY > 0 ? 1 : -1)));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type: "text",
      inputMode: "numeric",
      value: raw,
      onChange: (e) => setRaw(e.target.value),
      onBlur: () => commit(raw),
      onKeyDown: (e) => {
        if (e.key === "Enter") commit(raw);
        if (e.key === "ArrowUp") {
          e.preventDefault();
          onChange(clamp(value + 1));
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          onChange(clamp(value - 1));
        }
      },
      onWheel,
      className,
      style: { cursor: "ns-resize" }
    }
  );
}
function VolumeControl({ isDark }) {
  const [vol, setVol] = reactExports.useState(() => getBeepVolume());
  const barRef = reactExports.useRef(null);
  const dragging = reactExports.useRef(false);
  const applyVol = (v) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVol(clamped);
    setBeepVolume(clamped);
  };
  const posToVol = (clientX) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return vol;
    return (clientX - rect.left) / rect.width;
  };
  const onMouseDown = (e) => {
    if (e.button !== 0) return;
    dragging.current = true;
    applyVol(posToVol(e.clientX));
    e.preventDefault();
  };
  const applyVolRef = reactExports.useRef(applyVol);
  applyVolRef.current = applyVol;
  const posToVolRef = reactExports.useRef(posToVol);
  posToVolRef.current = posToVol;
  reactExports.useEffect(() => {
    const onMove = (e) => {
      if (dragging.current) applyVolRef.current(posToVolRef.current(e.clientX));
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);
  const onWheel = (e) => {
    e.preventDefault();
    applyVol(vol + (e.deltaY > 0 ? -0.05 : 0.05));
  };
  const mc = isDark ? "text-gray-400" : "text-gray-500";
  const trackBg = isDark ? "bg-white/10" : "bg-gray-200";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-[140px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: `h-4 w-4 shrink-0 ${mc}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: barRef,
        onMouseDown,
        onWheel,
        className: `relative h-2 flex-1 rounded-full ${trackBg} cursor-pointer select-none`,
        title: `Beep volume: ${Math.round(vol * 100)}%`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full rounded-full bg-blue-500 pointer-events-none transition-none",
              style: { width: `${vol * 100}%` }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400 border-2 border-white shadow pointer-events-none",
              style: { left: `calc(${vol * 100}% - 6px)` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-[10px] font-medium tabular-nums w-7 text-right ${mc}`, children: [
      Math.round(vol * 100),
      "%"
    ] })
  ] });
}
function ProgressRing({ remaining, total, size = 120 }) {
  const r = size / 2 - 8;
  const circ = 2 * Math.PI * r;
  const pct = total > 0 ? remaining / total : 0;
  const offset = circ * (1 - pct);
  const done = remaining === 0 && total > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, className: "absolute inset-0", style: { transform: "rotate(-90deg)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: size / 2, cy: size / 2, r, fill: "none", strokeWidth: 5, stroke: "currentColor", className: "text-border/40" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "circle",
      {
        cx: size / 2,
        cy: size / 2,
        r,
        fill: "none",
        strokeWidth: 5,
        stroke: done ? "#22c55e" : "#3b82f6",
        strokeDasharray: circ,
        strokeDashoffset: offset,
        strokeLinecap: "round",
        style: { transition: "stroke-dashoffset 0.9s linear, stroke 0.3s" }
      }
    )
  ] });
}
function TimersSection({ isDark }) {
  const [timers, setTimers] = reactExports.useState(loadTimers);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("Timer");
  const [h, setH] = reactExports.useState(0);
  const [m, setM] = reactExports.useState(5);
  const [s, setS] = reactExports.useState(0);
  reactExports.useEffect(() => {
    localStorage.setItem(STORAGE_TIMERS, JSON.stringify(timers));
  }, [timers]);
  const hasRunningTimer = timers.some((t) => t.running);
  reactExports.useEffect(() => {
    if (!hasRunningTimer) return;
    const interval = setInterval(() => {
      setTimers(
        (prev) => prev.map((t) => {
          if (!t.running) return t;
          if (t.remaining <= 1) {
            playTimerDone();
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification(`⏰ "${t.name}" finished!`);
            }
            if (t.totalSecs >= 1500) {
              try {
                const currentPlants = JSON.parse(localStorage.getItem("jee_tm_garden") || "[]");
                const types = ["🌲", "🌳", "🌵", "🪴", "🌴", "🌻", "🍁", "🍄", "🌺"];
                const plantType = types[Math.floor(Math.random() * types.length)];
                currentPlants.push({ id: Date.now(), name: t.name, date: (/* @__PURE__ */ new Date()).toISOString(), type: plantType });
                localStorage.setItem("jee_tm_garden", JSON.stringify(currentPlants));
                window.dispatchEvent(new Event("jee-garden-updated"));
              } catch {
              }
            }
            return { ...t, running: false, remaining: 0 };
          }
          return { ...t, remaining: t.remaining - 1 };
        })
      );
    }, 1e3);
    return () => clearInterval(interval);
  }, [hasRunningTimer]);
  const openAdd = () => {
    setEditing(null);
    setName("Timer");
    setH(0);
    setM(5);
    setS(0);
    setModalOpen(true);
  };
  const openEdit = (t) => {
    setEditing(t);
    setName(t.name);
    setH(Math.floor(t.totalSecs / 3600));
    setM(Math.floor(t.totalSecs % 3600 / 60));
    setS(t.totalSecs % 60);
    setModalOpen(true);
  };
  const save = () => {
    const totalSecs = h * 3600 + m * 60 + s;
    if (totalSecs <= 0) return;
    if (editing) {
      setTimers((prev) => prev.map(
        (t) => t.id === editing.id ? { ...t, name, totalSecs, remaining: totalSecs, running: false } : t
      ));
    } else {
      setTimers((prev) => [...prev, { id: Date.now().toString(), name, totalSecs, remaining: totalSecs, running: false }]);
    }
    setModalOpen(false);
  };
  const toggle = (id) => setTimers((prev) => prev.map((t) => t.id === id && t.remaining > 0 ? { ...t, running: !t.running } : t));
  const reset = (id) => setTimers((prev) => prev.map((t) => t.id === id ? { ...t, remaining: t.totalSecs, running: false } : t));
  const del = (id) => setTimers((prev) => prev.filter((t) => t.id !== id));
  const tc = isDark ? "text-white" : "text-gray-900";
  const mc = isDark ? "text-gray-400" : "text-gray-500";
  const cardBg = isDark ? "bg-muted/20" : "bg-gray-50";
  const modalBg = isDark ? "bg-card border-white/10" : "bg-white border-gray-200";
  const addBg = isDark ? "bg-white/5 hover:bg-white/10 border-white/10" : "bg-gray-50 hover:bg-gray-100 border-gray-200";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-2", children: [
      timers.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardBg} rounded-xl p-4 border border-border/30 flex flex-col items-center gap-3`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-semibold ${tc} truncate flex-1`, children: t.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => openEdit(t), className: `${mc} hover:text-primary p-1.5 rounded`, title: "Edit", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3 w-3" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => del(t.id), className: `${mc} hover:text-destructive p-1.5 rounded`, title: "Delete", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { width: 120, height: 120 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressRing, { remaining: t.remaining, total: t.totalSecs, size: 120 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xl font-mono font-bold ${tc} tabular-nums`, children: fmtSecs(t.remaining) }),
            t.remaining === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-green-500 font-medium", children: "Done!" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => toggle(t.id),
              disabled: t.remaining === 0,
              className: "h-9 w-9 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center disabled:opacity-40 shadow-md shadow-blue-500/20 transition-all",
              children: t.running ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 ml-0.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => reset(t.id),
              className: `h-9 w-9 rounded-full border border-border ${isDark ? "hover:bg-white/10" : "hover:bg-gray-100"} ${mc} flex items-center justify-center transition-all`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
            }
          )
        ] })
      ] }, t.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: openAdd,
          className: `${addBg} border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 min-h-[11rem] transition-colors`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: `h-6 w-6 ${mc}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm ${mc}`, children: "Add Timer" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: modalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4",
        onClick: (e) => e.target === e.currentTarget && setModalOpen(false),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.9, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            exit: { scale: 0.9, opacity: 0 },
            className: `${modalBg} border rounded-2xl p-6 w-full max-w-sm`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: `text-lg font-bold ${tc}`, children: editing ? "Edit Timer" : "New Timer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setModalOpen(false), className: mc, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: name, onChange: (e) => setName(e.target.value), placeholder: "Timer Name", className: "mb-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-4 mb-6", children: [{ val: h, set: setH, min: 0, max: 23, label: "HH" }, { val: m, set: setM, min: 0, max: 59, label: "MM" }, { val: s, set: setS, min: 0, max: 59, label: "SS" }].map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => item.set((v) => Math.min(item.max, v + 1)), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SpinInput,
                  {
                    value: item.val,
                    min: item.min,
                    max: item.max,
                    onChange: (v) => item.set(v),
                    className: `text-3xl font-mono font-bold bg-transparent border-none outline-none text-center tabular-nums w-12 ${tc}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => item.set((v) => Math.max(0, v - 1)), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] ${mc} font-medium`, children: item.label })
              ] }, idx)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "flex-1", onClick: () => setModalOpen(false), children: "Cancel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "flex-1", onClick: save, children: "Save Timer" })
              ] })
            ]
          }
        )
      }
    ) })
  ] });
}
function StopwatchSection({ isDark }) {
  const [running, setRunning] = reactExports.useState(false);
  const [laps, setLaps] = reactExports.useState([]);
  const startRef = reactExports.useRef(null);
  const baseRef = reactExports.useRef(0);
  const rafRef = reactExports.useRef(0);
  const displayRef = reactExports.useRef(null);
  const currentElapsedRef = reactExports.useRef(0);
  const tick = reactExports.useCallback(() => {
    if (startRef.current !== null) {
      const current = baseRef.current + (Date.now() - startRef.current);
      currentElapsedRef.current = current;
      if (displayRef.current) {
        displayRef.current.textContent = fmtMs(current);
      }
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);
  const start = () => {
    startRef.current = Date.now();
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  };
  const pause = () => {
    baseRef.current = currentElapsedRef.current;
    startRef.current = null;
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
  };
  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    startRef.current = null;
    baseRef.current = 0;
    currentElapsedRef.current = 0;
    if (displayRef.current) displayRef.current.textContent = fmtMs(0);
    setLaps([]);
    setRunning(false);
  };
  const lap = () => {
    const prevTotal = laps.length > 0 ? laps[laps.length - 1].totalMs : 0;
    setLaps((prev) => [...prev, { n: prev.length + 1, lapMs: currentElapsedRef.current - prevTotal, totalMs: currentElapsedRef.current }]);
  };
  reactExports.useEffect(() => () => cancelAnimationFrame(rafRef.current), []);
  const tc = isDark ? "text-white" : "text-gray-900";
  const mc = isDark ? "text-gray-400" : "text-gray-500";
  const rowBg = isDark ? "border-white/10 hover:bg-white/5" : "border-gray-100 hover:bg-gray-50";
  const theadBg = isDark ? "bg-white/5 text-gray-400" : "bg-gray-50 text-gray-500";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: displayRef, className: `text-5xl sm:text-6xl md:text-7xl font-mono font-bold ${tc} tabular-nums tracking-tight select-none`, children: fmtMs(currentElapsedRef.current) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: running ? pause : start,
          className: "h-16 w-16 rounded-full bg-blue-600 hover:bg-blue-500 active:scale-95 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 transition-all",
          children: running ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-7 w-7" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-7 w-7 ml-1" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: lap,
          disabled: !running,
          className: `h-14 w-14 rounded-full border-2 border-border ${isDark ? "hover:bg-white/10" : "hover:bg-gray-100"} ${mc} flex items-center justify-center disabled:opacity-40 transition-all active:scale-95`,
          title: "Lap",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: reset,
          className: `h-14 w-14 rounded-full border-2 border-border ${isDark ? "hover:bg-white/10" : "hover:bg-gray-100"} ${mc} flex items-center justify-center transition-all active:scale-95`,
          title: "Reset",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-5 w-5" })
        }
      )
    ] }),
    laps.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-h-56 overflow-y-auto rounded-xl border border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: theadBg, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider", children: "Lap" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider", children: "Lap Time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider", children: "Total" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [...laps].reverse().map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-t ${rowBg} transition-colors`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: `px-4 py-2.5 font-medium ${mc}`, children: [
          "#",
          l.n
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: `px-4 py-2.5 font-mono text-sm ${tc}`, children: fmtMs(l.lapMs) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: `px-4 py-2.5 font-mono text-sm ${mc}`, children: fmtMs(l.totalMs) })
      ] }, l.n)) })
    ] }) }),
    laps.length === 0 && !running && currentElapsedRef.current === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm ${mc}`, children: "Press play to start timing" })
  ] });
}
function AlarmsSection({ isDark }) {
  const [alarms, setAlarms] = reactExports.useState(loadAlarms);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [label, setLabel] = reactExports.useState("Alarm");
  const [hour, setHour] = reactExports.useState(8);
  const [minute, setMinute] = reactExports.useState(0);
  const [isPM, setIsPM] = reactExports.useState(false);
  const [days, setDays] = reactExports.useState(Array(7).fill(false));
  const [sound, setSound] = reactExports.useState("Chime");
  const [snooze, setSnooze] = reactExports.useState(5);
  const [repeat, setRepeat] = reactExports.useState(false);
  const [, tick] = reactExports.useState(0);
  reactExports.useEffect(() => {
    localStorage.setItem(STORAGE_ALARMS, JSON.stringify(alarms));
  }, [alarms]);
  reactExports.useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), 6e4);
    return () => clearInterval(id);
  }, []);
  reactExports.useEffect(() => {
    const check = () => {
      const now = /* @__PURE__ */ new Date();
      const ch = now.getHours(), cm = now.getMinutes(), cs = now.getSeconds();
      if (cs !== 0) return;
      alarms.forEach((a) => {
        if (!a.active) return;
        const ah = a.isPM ? a.hour === 12 ? 12 : a.hour + 12 : a.hour === 12 ? 0 : a.hour;
        if (ah === ch && a.minute === cm) {
          playAlarmRing();
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(`🔔 ${a.label || "Alarm"}!`);
          }
        }
      });
    };
    const id = setInterval(check, 1e3);
    return () => clearInterval(id);
  }, [alarms]);
  const openAdd = () => {
    setEditing(null);
    setLabel("Alarm");
    setHour(8);
    setMinute(0);
    setIsPM(false);
    setDays(Array(7).fill(false));
    setSound("Chime");
    setSnooze(5);
    setRepeat(false);
    setModalOpen(true);
  };
  const openEdit = (a) => {
    setEditing(a);
    setLabel(a.label);
    setHour(a.hour);
    setMinute(a.minute);
    setIsPM(a.isPM);
    setDays([...a.days]);
    setSound(a.sound);
    setSnooze(a.snooze);
    setRepeat(a.days.some(Boolean));
    setModalOpen(true);
  };
  const save = () => {
    const alarm = {
      id: editing?.id || Date.now().toString(),
      label,
      hour,
      minute,
      isPM,
      days: repeat ? days : Array(7).fill(false),
      sound,
      snooze,
      active: editing?.active ?? true
    };
    if (editing) setAlarms((prev) => prev.map((a) => a.id === editing.id ? alarm : a));
    else setAlarms((prev) => [...prev, alarm]);
    setModalOpen(false);
  };
  const toggleActive = (id) => setAlarms((prev) => prev.map((a) => a.id === id ? { ...a, active: !a.active } : a));
  const del = (id) => setAlarms((prev) => prev.filter((a) => a.id !== id));
  const tc = isDark ? "text-white" : "text-gray-900";
  const mc = isDark ? "text-gray-400" : "text-gray-500";
  const cardBg = isDark ? "bg-muted/20" : "bg-gray-50";
  const modalBg = isDark ? "bg-card border-white/10" : "bg-white border-gray-200";
  const addBg = isDark ? "bg-white/5 hover:bg-white/10 border-white/10" : "bg-gray-50 hover:bg-gray-100 border-gray-200";
  const selBg = isDark ? "bg-white/5 text-white" : "bg-white text-gray-900";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2", children: [
      alarms.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardBg} rounded-xl p-4 border border-border/30 space-y-2`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-2xl font-bold tabular-nums transition-colors ${a.active ? tc : mc}`, children: [
              String(a.hour).padStart(2, "0"),
              ":",
              String(a.minute).padStart(2, "0"),
              " ",
              a.isPM ? "PM" : "AM"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-xs ${mc}`, children: [
              timeUntil(a.hour, a.minute, a.isPM),
              " · ",
              a.label
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => toggleActive(a.id),
                className: `w-11 h-6 rounded-full transition-colors relative shrink-0 ${a.active ? "bg-blue-600" : isDark ? "bg-white/20" : "bg-gray-300"}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${a.active ? "left-6" : "left-1"}` })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => openEdit(a), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => del(a.id), className: `${mc} hover:text-destructive p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" }) })
          ] })
        ] }),
        a.days.some(Boolean) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: a.days.map((on, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-6 h-6 rounded-full text-[10px] flex items-center justify-center font-medium transition-colors
                    ${on ? "bg-blue-600 text-white" : isDark ? "bg-white/10 text-gray-500" : "bg-gray-200 text-gray-400"}`, children: DAY_NAMES[i] }, i)) })
      ] }, a.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: openAdd,
          className: `${addBg} border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 min-h-24 transition-colors`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: `h-6 w-6 ${mc}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm ${mc}`, children: "Add Alarm" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: modalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4",
        onClick: (e) => e.target === e.currentTarget && setModalOpen(false),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.9, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            exit: { scale: 0.9, opacity: 0 },
            className: `${modalBg} border rounded-2xl p-6 w-full max-w-sm space-y-4`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: `text-lg font-bold ${tc}`, children: editing ? "Edit Alarm" : "New Alarm" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setModalOpen(false), className: mc, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: label, onChange: (e) => setLabel(e.target.value), placeholder: "Alarm label" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setHour((h) => h === 12 ? 1 : h + 1), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SpinInput,
                    {
                      value: hour,
                      min: 1,
                      max: 12,
                      wrap: true,
                      onChange: setHour,
                      className: `text-4xl font-mono font-bold bg-transparent border-none outline-none text-center tabular-nums w-14 ${tc}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setHour((h) => h === 1 ? 12 : h - 1), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-3xl font-bold ${tc} mb-1`, children: ":" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMinute((m) => (m + 1) % 60), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SpinInput,
                    {
                      value: minute,
                      min: 0,
                      max: 59,
                      wrap: true,
                      onChange: setMinute,
                      className: `text-4xl font-mono font-bold bg-transparent border-none outline-none text-center tabular-nums w-14 ${tc}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMinute((m) => (m - 1 + 60) % 60), className: `${mc} hover:text-primary p-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 ml-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setIsPM(false), className: `px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${!isPM ? "bg-blue-600 text-white" : `border border-border ${mc}`}`, children: "AM" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setIsPM(true), className: `px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${isPM ? "bg-blue-600 text-white" : `border border-border ${mc}`}`, children: "PM" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 mb-2 cursor-pointer", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: repeat, onChange: (e) => setRepeat(e.target.checked), className: "rounded accent-blue-600" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-medium ${tc}`, children: "Repeat" })
                ] }),
                repeat && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: DAY_NAMES.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => setDays((prev) => {
                      const n = [...prev];
                      n[i] = !n[i];
                      return n;
                    }),
                    className: `w-9 h-9 rounded-full text-xs font-semibold transition-colors
                          ${days[i] ? "bg-blue-600 text-white" : `border border-border ${mc} hover:border-blue-400`}`,
                    children: d
                  },
                  i
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: `text-xs font-medium ${mc} mb-1 block`, children: "Sound" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: sound,
                      onChange: (e) => setSound(e.target.value),
                      className: `w-full text-sm rounded-lg border border-border px-3 py-2 outline-none ${selBg}`,
                      children: SOUNDS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: `text-xs font-medium ${mc} mb-1 block`, children: "Snooze" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: snooze,
                      onChange: (e) => setSnooze(Number(e.target.value)),
                      className: `w-full text-sm rounded-lg border border-border px-3 py-2 outline-none ${selBg}`,
                      children: [5, 10, 20].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, children: [
                        n,
                        " min"
                      ] }, n))
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "flex-1", onClick: () => setModalOpen(false), children: "Cancel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "flex-1", onClick: save, children: "Save Alarm" })
              ] })
            ]
          }
        )
      }
    ) })
  ] });
}
function GardenSection({ isDark }) {
  const [plants, setPlants] = reactExports.useState([]);
  reactExports.useEffect(() => {
    const loadPlants = () => {
      try {
        const raw = localStorage.getItem("jee_tm_garden");
        if (raw) setPlants(JSON.parse(raw));
      } catch {
      }
    };
    loadPlants();
    window.addEventListener("jee-garden-updated", loadPlants);
    return () => window.removeEventListener("jee-garden-updated", loadPlants);
  }, []);
  const tc = isDark ? "text-white" : "text-gray-900";
  const mc = isDark ? "text-gray-400" : "text-gray-500";
  const cardBg = isDark ? "bg-muted/20" : "bg-gray-50";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: `text-xl font-bold ${tc} flex items-center justify-center gap-2`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-5 w-5 text-green-500" }),
        " Focus Garden"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm ${mc}`, children: "Grow a plant for every 25+ min timer completed!" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 justify-center max-h-80 overflow-y-auto p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: plants.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm ${mc} py-8`, children: "No plants yet. Start a 25-minute timer to grow your first plant!" }) : plants.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { type: "spring", delay: Math.min(i * 0.05, 1) },
        className: `w-24 h-24 ${cardBg} border border-border/40 rounded-2xl flex flex-col items-center justify-center p-2 relative overflow-hidden group shadow-sm`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              whileHover: { scale: 1.1, rotate: [0, -5, 5, 0] },
              className: "text-4xl drop-shadow-lg",
              children: p.type || ["🌲", "🌳", "🌵", "🪴", "🌴", "🌻"][p.id % 6]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white font-bold truncate w-full text-center px-1", children: p.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] text-white/70", children: new Date(p.date).toLocaleDateString() })
          ] })
        ]
      },
      p.id
    )) }) })
  ] });
}
const TABS = [
  { key: "timers", label: "Timers", icon: Timer },
  { key: "stopwatch", label: "Stopwatch", icon: Watch },
  { key: "alarms", label: "Alarms", icon: AlarmClock }
];
function TimeManagementWidget() {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const [tab, setTab] = reactExports.useState("timers");
  reactExports.useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);
  const tc = isDark ? "text-white" : "text-gray-900";
  const mc = isDark ? "text-gray-400" : "text-gray-500";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border border-border rounded-2xl p-6 bg-card`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg bg-blue-500/15 flex items-center justify-center border border-blue-500/25 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 text-blue-400" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: `text-lg font-bold ${tc} flex-1`, children: "Time Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeControl, { isDark })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex border-b border-border mb-6 gap-1`, children: TABS.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setTab(key),
        className: `flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px
              ${tab === key ? "border-blue-500 text-blue-400" : `border-transparent ${mc} hover:text-foreground`}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
          label
        ]
      },
      key
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.15 },
        children: [
          tab === "timers" && /* @__PURE__ */ jsxRuntimeExports.jsx(TimersSection, { isDark }),
          tab === "stopwatch" && /* @__PURE__ */ jsxRuntimeExports.jsx(StopwatchSection, { isDark }),
          tab === "alarms" && /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmsSection, { isDark })
        ]
      },
      tab
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 pt-6 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GardenSection, { isDark }) })
  ] });
}
function Scene3DHero({ className = "", size = 180 }) {
  const mountRef = reactExports.useRef(null);
  const [expanded, setExpanded] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let renderer = null;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      return;
    }
    const width = container.clientWidth || size;
    const height = container.clientHeight || size;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7);
    scene.add(new AmbientLight(16775399, 1.25));
    const keyLight = new DirectionalLight(16774358, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);
    const goldFill = new PointLight(16498468, 7.5, 18);
    goldFill.position.set(-2.8, 1.6, 3.2);
    scene.add(goldFill);
    const rubyCoreLight = new PointLight(16007006, 5.5, 10);
    rubyCoreLight.position.set(0, 0, 1.2);
    scene.add(rubyCoreLight);
    const coolRim = new PointLight(9684477, 4, 16);
    coolRim.position.set(3.2, -2.4, -2.6);
    scene.add(coolRim);
    const masterGroup = new Group();
    scene.add(masterGroup);
    const spinGroup = new Group();
    masterGroup.add(spinGroup);
    const geometries = [];
    const materials = [];
    const trackGeo = (g) => {
      geometries.push(g);
      return g;
    };
    const trackMat = (m) => {
      materials.push(m);
      return m;
    };
    const nucleusGroup = new Group();
    spinGroup.add(nucleusGroup);
    const coreGlowGeo = trackGeo(new SphereGeometry(0.46, 24, 24));
    const coreGlowMat = trackMat(
      new MeshBasicMaterial({
        color: 16096779,
        transparent: true,
        opacity: 0.22,
        depthWrite: false
      })
    );
    nucleusGroup.add(new Mesh(coreGlowGeo, coreGlowMat));
    const nucleonGeo = trackGeo(new SphereGeometry(0.088, 12, 12));
    const protonMat = trackMat(
      new MeshStandardMaterial({
        color: 14753096,
        emissive: 10424889,
        emissiveIntensity: 0.55,
        roughness: 0.22,
        metalness: 0.55
      })
    );
    const neutronMat = trackMat(
      new MeshStandardMaterial({
        color: 13358561,
        emissive: 4674921,
        emissiveIntensity: 0.28,
        roughness: 0.28,
        metalness: 0.72
      })
    );
    const protonCount = 24;
    const neutronCount = 30;
    const totalNucleons = protonCount + neutronCount;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const protonMesh = new InstancedMesh(nucleonGeo, protonMat, protonCount);
    const neutronMesh = new InstancedMesh(nucleonGeo, neutronMat, neutronCount);
    const dummy = new Object3D();
    let pIdx = 0;
    let nIdx = 0;
    for (let i = 0; i < totalNucleons; i++) {
      const y = 1 - i / (totalNucleons - 1) * 2;
      const rRing = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellR = i < 14 ? 0.14 : i < 32 ? 0.25 : 0.34;
      dummy.position.set(
        Math.cos(theta) * rRing * shellR,
        y * shellR,
        Math.sin(theta) * rRing * shellR
      );
      const s = 0.88 + i * 7 % 5 * 0.04;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      if (i % 2 === 0 && pIdx < protonCount || nIdx >= neutronCount) {
        protonMesh.setMatrixAt(pIdx++, dummy.matrix);
      } else {
        neutronMesh.setMatrixAt(nIdx++, dummy.matrix);
      }
    }
    protonMesh.instanceMatrix.needsUpdate = true;
    neutronMesh.instanceMatrix.needsUpdate = true;
    nucleusGroup.add(protonMesh);
    nucleusGroup.add(neutronMesh);
    const shells = [
      { count: 2, radius: 0.68, tube: 0.011, rx: 0.35, ry: 0.15, rz: 0, speed: 2.1, color: 16707722 },
      { count: 8, radius: 0.94, tube: 0.01, rx: 1.05, ry: 0.45, rz: 0.25, speed: -1.55, color: 16638023 },
      { count: 18, radius: 1.22, tube: 0.01, rx: -0.78, ry: 0.92, rz: 0.62, speed: 1.18, color: 16436245 },
      { count: 32, radius: 1.5, tube: 0.011, rx: 0.58, ry: -0.84, rz: 1.15, speed: -0.86, color: 16498468 },
      { count: 18, radius: 1.76, tube: 0.012, rx: -1.18, ry: -0.35, rz: 0.42, speed: 0.66, color: 16096779 },
      { count: 1, radius: 2.02, tube: 0.014, rx: 0.92, ry: 0.62, rz: -0.4, speed: 0.95, color: 16769126 }
    ];
    const electronGeo = trackGeo(new SphereGeometry(0.048, 12, 12));
    const valenceGeo = trackGeo(new SphereGeometry(0.078, 16, 16));
    const electronMat = trackMat(
      new MeshStandardMaterial({
        color: 16710083,
        emissive: 16498468,
        emissiveIntensity: 1.15,
        roughness: 0.12,
        metalness: 0.85
      })
    );
    const shellGroups = [];
    shells.forEach((sh, idx) => {
      const grp = new Group();
      grp.rotation.set(sh.rx, sh.ry, sh.rz);
      const ringGeo = trackGeo(new TorusGeometry(sh.radius, sh.tube, 10, 96));
      const ringMat = trackMat(
        new MeshStandardMaterial({
          color: sh.color,
          emissive: 14251782,
          emissiveIntensity: idx === 5 ? 0.6 : 0.32,
          roughness: 0.25,
          metalness: 0.88,
          transparent: true,
          opacity: idx === 5 ? 0.72 : 0.42
        })
      );
      grp.add(new Mesh(ringGeo, ringMat));
      const isValence = idx === 5;
      const geo = isValence ? valenceGeo : electronGeo;
      for (let e = 0; e < sh.count; e++) {
        const angle = e / sh.count * Math.PI * 2;
        const m = new Mesh(geo, electronMat);
        m.position.set(Math.cos(angle) * sh.radius, Math.sin(angle) * sh.radius, 0);
        grp.add(m);
      }
      spinGroup.add(grp);
      shellGroups.push({
        group: grp,
        speed: sh.speed,
        wobble: 0.06 + idx * 0.015,
        baseRx: sh.rx,
        baseRy: sh.ry
      });
    });
    const dustCount = 48;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const rad = 1.9 + Math.random() * 0.9;
      dustPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = rad * Math.cos(phi);
    }
    const dustGeo = trackGeo(new BufferGeometry());
    dustGeo.setAttribute("position", new BufferAttribute(dustPos, 3));
    const dustMat = trackMat(
      new PointsMaterial({
        color: 16638023,
        size: 0.042,
        transparent: true,
        opacity: 0.58,
        sizeAttenuation: true
      })
    );
    const dust = new Points(dustGeo, dustMat);
    spinGroup.add(dust);
    const cursorState = { isHovering: false };
    gsapWithCSS.fromTo(
      masterGroup.scale,
      { x: 0.35, y: 0.35, z: 0.35 },
      { x: 1, y: 1, z: 1, duration: 0.95, ease: "back.out(1.6)" }
    );
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width * 2 - 1;
      const ny = (e.clientY - rect.top) / rect.height * 2 - 1;
      cursorState.isHovering = true;
      gsapWithCSS.to(masterGroup.rotation, {
        x: Math.max(-1, Math.min(1, ny * 0.85)),
        y: Math.max(-1.25, Math.min(1.25, nx * 1.1)),
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto"
      });
      gsapWithCSS.to(masterGroup.scale, {
        x: 1.09,
        y: 1.09,
        z: 1.09,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto"
      });
    };
    const onPointerLeave = () => {
      cursorState.isHovering = false;
      gsapWithCSS.to(masterGroup.rotation, {
        x: 0,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        overwrite: "auto"
      });
      gsapWithCSS.to(masterGroup.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto"
      });
    };
    const interactTarget = container.closest("header") || container;
    interactTarget.addEventListener("pointermove", onPointerMove);
    interactTarget.addEventListener("pointerleave", onPointerLeave);
    const ro = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const w = container.clientWidth || size;
      const h = container.clientHeight || size;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);
    let rafId = 0;
    const clock = new Clock$1();
    let isVisible = true;
    let isTabActive = document.visibilityState === "visible";
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabActive && !rafId) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);
    const onVis = () => {
      isTabActive = document.visibilityState === "visible";
      if (isVisible && isTabActive && !rafId) {
        clock.getDelta();
        rafId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    const animate = () => {
      if (!isVisible || !isTabActive) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();
      const spinFactor = cursorState.isHovering ? 0.35 : 1;
      spinGroup.rotation.y += dt * 0.32 * spinFactor;
      spinGroup.position.y = Math.sin(t * 1.6) * 0.06;
      nucleusGroup.rotation.x += dt * 0.65;
      nucleusGroup.rotation.y -= dt * 0.52;
      const nPulse = 1 + Math.sin(t * 4.2) * 0.03;
      nucleusGroup.scale.setScalar(nPulse);
      for (let i = 0; i < shellGroups.length; i++) {
        const sg = shellGroups[i];
        sg.group.rotation.z += dt * sg.speed;
        sg.group.rotation.x = sg.baseRx + Math.sin(t * 0.55 + i) * sg.wobble;
        sg.group.rotation.y = sg.baseRy + Math.cos(t * 0.45 + i * 1.2) * sg.wobble;
      }
      dust.rotation.y -= dt * 0.08;
      renderer?.render(scene, camera);
    };
    if (isVisible && isTabActive) animate();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      interactTarget.removeEventListener("pointermove", onPointerMove);
      interactTarget.removeEventListener("pointerleave", onPointerLeave);
      gsapWithCSS.killTweensOf(masterGroup.rotation);
      gsapWithCSS.killTweensOf(masterGroup.scale);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `relative select-none cursor-grab ${className}`,
        style: { width: size, height: size },
        onDoubleClick: () => setExpanded(true),
        title: "Double-click to enlarge",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: mountRef,
            style: { width: size, height: size },
            "aria-label": "Interactive 3D atomic model"
          }
        )
      }
    ),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(ExpandedGoldAtomModal, { onClose: () => setExpanded(false) })
  ] });
}
function ExpandedGoldAtomModal({ onClose }) {
  const containerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  reactExports.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    const w = container.clientWidth || 680;
    const h = container.clientHeight || 680;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(42, w / h, 0.1, 120);
    camera.position.set(0, 0, 8.2);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.6;
    controls.maxDistance = 22;
    controls.mouseButtons = {
      LEFT: MOUSE.PAN,
      MIDDLE: MOUSE.DOLLY,
      RIGHT: MOUSE.ROTATE
    };
    scene.add(new AmbientLight(16775399, 1.35));
    const key = new DirectionalLight(16774358, 2.2);
    key.position.set(5, 6, 6);
    scene.add(key);
    const goldFill = new PointLight(16498468, 9, 25);
    goldFill.position.set(-4, 2, 4);
    scene.add(goldFill);
    const rim = new PointLight(3718648, 5, 22);
    rim.position.set(4, -3, -4);
    scene.add(rim);
    const hoverTilt = new Group();
    scene.add(hoverTilt);
    const nuc = new Mesh(
      new SphereGeometry(0.55, 28, 28),
      new MeshStandardMaterial({ color: 16007006, emissive: 12456508, emissiveIntensity: 0.55, roughness: 0.3 })
    );
    hoverTilt.add(nuc);
    const shells = [2, 8, 18, 32, 18, 1];
    const shellGroups = [];
    const eGeo = new SphereGeometry(0.085, 12, 12);
    const eMat = new MeshStandardMaterial({ color: 16498468, emissive: 16096779, emissiveIntensity: 0.9 });
    shells.forEach((count, i) => {
      const r = 1.05 + i * 0.44;
      const g = new Group();
      const rx = i * 0.52 % Math.PI;
      const ry = i * 0.78 % Math.PI;
      g.rotation.set(rx, ry, 0);
      g.add(
        new Mesh(
          new TorusGeometry(r, 0.012, 10, 96),
          new MeshBasicMaterial({ color: 16498468, transparent: true, opacity: 0.36 })
        )
      );
      for (let k = 0; k < count; k++) {
        const ang = k / count * Math.PI * 2;
        const m = new Mesh(eGeo, eMat);
        m.position.set(Math.cos(ang) * r, Math.sin(ang) * r, 0);
        g.add(m);
      }
      hoverTilt.add(g);
      shellGroups.push({
        group: g,
        speed: (0.95 - i * 0.11) * (i % 2 === 0 ? 1 : -1),
        baseRx: rx,
        baseRy: ry,
        wobble: 0.08
      });
    });
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsapWithCSS.to(hoverTilt.rotation, { x: ny * 0.45, y: nx * 0.55, duration: 0.5, ease: "power2.out" });
    };
    container.addEventListener("pointermove", onMove);
    let raf = 0;
    const clock = new Clock$1();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();
      shellGroups.forEach((sg, i) => {
        sg.group.rotation.z += dt * sg.speed;
        sg.group.rotation.x = sg.baseRx + Math.sin(t * 0.5 + i) * sg.wobble;
        sg.group.rotation.y = sg.baseRy + Math.cos(t * 0.4 + i) * sg.wobble;
      });
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    const ro = new ResizeObserver(() => {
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
      container.removeEventListener("pointermove", onMove);
      gsapWithCSS.killTweensOf(hoverTilt.rotation);
      controls.dispose();
      scene.traverse((obj) => {
        const m = obj;
        m.geometry?.dispose?.();
        if (m.material) {
          (Array.isArray(m.material) ? m.material : [m.material]).forEach((mat) => mat.dispose?.());
        }
      });
      renderer.dispose();
    };
  }, []);
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-[9999] bg-black/55 backdrop-blur-[3px] flex items-center justify-center animate-in fade-in duration-200",
        onClick: onClose,
        onContextMenu: (e) => e.preventDefault(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: containerRef,
            onClick: (e) => e.stopPropagation(),
            onContextMenu: (e) => e.preventDefault(),
            className: "w-[min(86vw,86vh)] h-[min(86vw,86vh)] cursor-move touch-none"
          }
        )
      }
    ),
    document.body
  );
}
function SectionLabel({ label, hint }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 px-0.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground", children: label })
    ] }),
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground/75", children: hint })
  ] });
}
function LockdownOverlay({ children }) {
  const { isActive } = useLockdown();
  if (!isActive) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full w-full rounded-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "blur-md opacity-30 pointer-events-none h-full select-none transition-all", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center z-10 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/90 px-4 py-2 rounded-xl border border-red-500/50 flex items-center gap-2 text-red-500 font-bold shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-5 w-5" }),
      " Locked"
    ] }) })
  ] });
}
const FlipUnit = ({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-14 h-[68px] sm:w-[76px] sm:h-[88px] rounded-2xl flex items-center justify-center text-2xl sm:text-4xl font-extrabold font-display text-foreground shadow-sm overflow-hidden border border-primary/25 bg-gradient-to-b from-card via-muted/70 to-background",
      style: {
        perspective: "520px",
        boxShadow: "0 10px 24px -10px hsl(var(--primary) / 0.25), inset 0 1px 0 hsl(0 0% 100% / 0.25)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-1/2 h-px bg-border/60 pointer-events-none z-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { y: "42%", opacity: 0, rotateX: -65 },
            animate: { y: 0, opacity: 1, rotateX: 0 },
            exit: { y: "-42%", opacity: 0, rotateX: 65 },
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
            className: "absolute select-none tabular-nums",
            style: { transformOrigin: "center" },
            children: value.toString().padStart(2, "0")
          },
          value
        ) })
      ]
    }
  ),
  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] sm:text-[11px] text-muted-foreground mt-2 font-semibold tracking-widest uppercase", children: label })
] });
function CountdownTimer() {
  const { selectedGoal } = useAppContext();
  const getDefaultTargetDate = () => {
    const nextYear = (/* @__PURE__ */ new Date()).getFullYear() + 1;
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    if (!selectedGoal) return "2028-04-06T00:00:00";
    switch (selectedGoal.category) {
      case "NEET":
        return `${nextYear}-05-02T00:00:00`;
      case "UPSC":
        return `${nextYear}-06-05T00:00:00`;
      case "Boards":
      case "School":
        return `${nextYear}-03-01T00:00:00`;
      case "Olympiads":
        return `${nextYear}-11-15T00:00:00`;
      case "Skills":
        return `${currentYear}-12-31T23:59:59`;
      case "JEE":
      default:
        return "2028-04-06T00:00:00";
    }
  };
  const defaultDate = getDefaultTargetDate();
  const [targetDate, setTargetDate] = useLocalStorage("target_date", defaultDate);
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [editValue, setEditValue] = reactExports.useState(targetDate);
  const [timeLeft, setTimeLeft] = reactExports.useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const prevGoalRef = reactExports.useRef(selectedGoal?.displayName ?? null);
  reactExports.useEffect(() => {
    const currName = selectedGoal?.displayName ?? null;
    if (prevGoalRef.current !== null && currName !== prevGoalRef.current) {
      setTargetDate(defaultDate);
      setEditValue(defaultDate);
    }
    prevGoalRef.current = currName;
  }, [selectedGoal?.displayName]);
  reactExports.useEffect(() => {
    setEditValue(targetDate);
  }, [targetDate]);
  reactExports.useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(targetDate).getTime();
      const now = Date.now();
      const difference = target - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1e3 * 60 * 60 * 24)),
          hours: Math.floor(difference / (1e3 * 60 * 60) % 24),
          minutes: Math.floor(difference / 1e3 / 60 % 60),
          seconds: Math.floor(difference / 1e3 % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1e3);
    return () => clearInterval(timer);
  }, [targetDate]);
  const handleSave = () => {
    setTargetDate(editValue);
    setIsEditing(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "studio-card studio-mesh-bg p-5 sm:p-6 relative overflow-hidden group w-full h-full flex flex-col justify-between gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center relative z-10 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-primary animate-pulse shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs sm:text-sm font-bold text-foreground tracking-widest uppercase truncate", children: selectedGoal ? `${selectedGoal.displayName} Countdown` : "JEE 2028 Countdown" })
      ] }),
      isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "datetime-local",
            value: editValue,
            onChange: (e) => setEditValue(e.target.value),
            className: "h-8 text-xs bg-background/80 border-border",
            "data-testid": "input-target-date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            className: "h-8 w-8 hover:bg-emerald-500/15",
            onClick: handleSave,
            "data-testid": "button-save-date",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-emerald-500" })
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "icon",
          variant: "ghost",
          className: "h-8 w-8 opacity-65 hover:opacity-100 hover:bg-primary/10 shrink-0",
          onClick: () => setIsEditing(true),
          "data-testid": "button-edit-date",
          title: "Edit target date",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center items-start gap-2 sm:gap-3.5 relative z-10 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlipUnit, { value: timeLeft.days, label: "Days" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl sm:text-3xl text-primary/35 font-light mt-4 sm:mt-6", children: ":" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlipUnit, { value: timeLeft.hours, label: "Hours" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl sm:text-3xl text-primary/35 font-light mt-4 sm:mt-6", children: ":" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlipUnit, { value: timeLeft.minutes, label: "Minutes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl sm:text-3xl text-primary/35 font-light mt-4 sm:mt-6", children: ":" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlipUnit, { value: timeLeft.seconds, label: "Seconds" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[11px] text-muted-foreground border-t border-border/60 pt-3 relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-3.5 w-3.5 text-primary" }),
        "Target:",
        " ",
        new Date(targetDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "Stay consistent" })
    ] })
  ] });
}
const QUICK_LINKS = [
  { label: "Questions", sub: "Practice PYQs", path: "/questions", icon: BookOpen, tone: "text-sky-500 bg-sky-500/12 border-sky-500/25" },
  { label: "Lectures", sub: "Video Player", path: "/video", icon: CirclePlay, tone: "text-rose-500 bg-rose-500/12 border-rose-500/25" },
  { label: "Focus Music", sub: "Playlists", path: "/music", icon: Music2, tone: "text-emerald-500 bg-emerald-500/12 border-emerald-500/25" },
  { label: "PDF Vault", sub: "Notes & Books", path: "/pdf", icon: FileText, tone: "text-amber-500 bg-amber-500/12 border-amber-500/25" },
  { label: "Calendar", sub: "Schedule", path: "/calendar", icon: CalendarDays, tone: "text-cyan-500 bg-cyan-500/12 border-cyan-500/25" }
];
const revealItem = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] }
});
function HomePage() {
  const { user, selectedGoal } = useAppContext();
  const { weather, requestLocationWeather, weatherStatus } = useSeasonContext();
  const [, navigate] = useLocation();
  const hour = (/* @__PURE__ */ new Date()).getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dateStr = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dashboard-3d-stage min-h-full relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto pb-32 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.header,
      {
        ...revealItem(0),
        className: "studio-card studio-mesh-bg px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/12 border border-primary/25 text-primary text-[11px] font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: dateStr })
              ] }),
              selectedGoal && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted border border-border text-[11px] font-semibold text-foreground/80", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-3 w-3 text-primary" }),
                selectedGoal.displayName
              ] }),
              weather ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-[11px] font-semibold text-sky-500 dark:text-sky-400", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
                weather.tempC,
                "°C · ",
                weather.label,
                weather.city ? ` · ${weather.city}` : ""
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: requestLocationWeather,
                  className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted/70 hover:bg-primary/10 border border-border text-[11px] font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer",
                  title: "Allow location to show current temperature & live weather theme",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
                    weatherStatus === "loading" ? "Locating..." : "Show Temp"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl sm:text-3xl xl:text-4xl font-extrabold font-display text-foreground tracking-tight leading-tight", children: [
              greeting,
              ", ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: user })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xl", children: "Stay sharp. Deep focus beats long hours every single day." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scene3DHero, { size: 160 }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { label: "Exam Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...revealItem(0.05), className: "xl:col-span-8 flex", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LockdownOverlay, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownTimer, {}) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...revealItem(0.1), className: "xl:col-span-4 flex", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full [&>*]:h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LockdownOverlay, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full [&>*]:h-full [&>*]:flex [&>*]:flex-col [&>*]:justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StreakCard, {}) }) }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { label: "Quick Access" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          ...revealItem(0.14),
          className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4",
          children: QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => navigate(item.path),
                className: "studio-card w-full p-4 text-left flex flex-col gap-3 group cursor-pointer hover:-translate-y-0.5 transition-transform",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `h-9 w-9 rounded-xl border flex items-center justify-center ${item.tone}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4.5 w-4.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground truncate leading-tight", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground truncate mt-0.5", children: item.sub })
                  ] })
                ]
              },
              item.path
            );
          })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { label: "Clock & Schedule" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          ...revealItem(0.18),
          className: "grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-5 h-[290px] sm:h-[300px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClockWidget, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-7 h-[290px] sm:h-[300px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LockdownOverlay, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarWidget, {}) }) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { label: "Time Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...revealItem(0.22), children: /* @__PURE__ */ jsxRuntimeExports.jsx(TimeManagementWidget, {}) })
    ] })
  ] }) });
}
export {
  HomePage as default
};
