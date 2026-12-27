import { c as createLucideIcon, u as useLocalStorage, Q as useWorkspaceContext, d as useAppContext, _ as __vitePreload, j as jsxRuntimeExports, m as motion, U as FolderPlus, X, g as ChevronDown, w as ChevronRight, s as cn, B as Button, W as ArrowLeft, v as ChevronLeft, A as AnimatePresence, x as Search, I as Input, n as FileText, r as Check } from "./index-GQEXMc7t.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { F as FloatingContextMenu, D as DestinationPickerModal, m as makeContextMenuTriggers } from "./ItemContextMenu-a2CcHXEQ.js";
import { L as LayoutGrid, a as ListTree } from "./list-tree-Dr2u5TEX.js";
import { F as FilePlus, a as FolderInput, C as ClipboardPaste } from "./folder-input-Q7aS894L.js";
import { P as Pencil } from "./pencil-Ln_itOnZ.js";
import { T as Trash2 } from "./trash-2-Db0k6U40.js";
import { U as Upload } from "./upload-Cq9Iv_Zi.js";
import { Z as ZoomOut, a as ZoomIn } from "./zoom-out-YYxE8GFn.js";
import { D as Download } from "./download-CSBg_zzq.js";
import { S as Save, I as Image } from "./save-B3Img-mZ.js";
import { F as FolderOpen } from "./folder-open-DBkz_lS7.js";
import { F as Folder } from "./folder-3tFgpVL9.js";
import { C as Copy } from "./copy-94odVCG6.js";
import { P as Plus } from "./plus-CF0lxD4I.js";
import { E as EllipsisVertical } from "./ellipsis-vertical-B-aM5YdP.js";
import { S as Square } from "./square-BIvZxHJD.js";
import { R as ReorderGroup, a as ReorderItem } from "./Item-B0SY0-7T.js";
import "./vendor-firebase-C_hAKoH5.js";
const __iconNode$c = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$c);
const __iconNode$b = [
  [
    "path",
    {
      d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
      key: "g5wo59"
    }
  ],
  ["path", { d: "m5.082 11.09 8.828 8.828", key: "1wx5vj" }]
];
const Eraser = createLucideIcon("eraser", __iconNode$b);
const __iconNode$a = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
];
const FileUp = createLucideIcon("file-up", __iconNode$a);
const __iconNode$9 = [
  ["path", { d: "m9 11-6 6v3h9l3-3", key: "1a3l36" }],
  ["path", { d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4", key: "14a9rk" }]
];
const Highlighter = createLucideIcon("highlighter", __iconNode$9);
const __iconNode$8 = [
  ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "1cjeqo" }],
  ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "19qd67" }]
];
const Link = createLucideIcon("link", __iconNode$8);
const __iconNode$7 = [
  ["path", { d: "M12.586 12.586 19 19", key: "ea5xo7" }],
  [
    "path",
    {
      d: "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z",
      key: "277e5u"
    }
  ]
];
const MousePointer = createLucideIcon("mouse-pointer", __iconNode$7);
const __iconNode$6 = [
  ["path", { d: "M18 8L22 12L18 16", key: "1r0oui" }],
  ["path", { d: "M2 12H22", key: "1m8cig" }]
];
const MoveRight = createLucideIcon("move-right", __iconNode$6);
const __iconNode$5 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$5);
const __iconNode$4 = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
];
const Redo2 = createLucideIcon("redo-2", __iconNode$4);
const __iconNode$3 = [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
];
const Scissors = createLucideIcon("scissors", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
  ]
];
const Triangle = createLucideIcon("triangle", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12 4v16", key: "1654pz" }],
  ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
  ["path", { d: "M9 20h6", key: "s66wpe" }]
];
const Type = createLucideIcon("type", __iconNode$1);
const __iconNode = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
];
const Undo2 = createLucideIcon("undo-2", __iconNode);
const COLORS = [
  "#000000",
  "#374151",
  "#9CA3AF",
  "#FFFFFF",
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#06B6D4",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#7F1D1D",
  "#14532D",
  "#1E3A5F",
  "#4C1D95"
];
const TOOLS = [
  {
    id: "select",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MousePointer, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Select"
  },
  {
    id: "pen",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Pen"
  },
  {
    id: "highlighter",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Highlighter, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Highlighter"
  },
  {
    id: "rect",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Rectangle"
  },
  {
    id: "circle",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Circle"
  },
  {
    id: "triangle",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Triangle, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Triangle"
  },
  {
    id: "arrow",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MoveRight, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Arrow"
  },
  {
    id: "text",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Type, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Text"
  },
  {
    id: "eraser",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eraser, { className: "h-3.5 w-3.5 text-foreground" }),
    label: "Eraser"
  }
];
function drawItem(ctx, item) {
  if (item.points.length === 0) return;
  ctx.save();
  ctx.strokeStyle = item.color;
  ctx.fillStyle = item.color;
  ctx.lineWidth = item.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const [p0, ...rest] = item.points;
  const last = rest.length > 0 ? rest[rest.length - 1] : p0;
  if (item.tool === "highlighter") {
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = item.width * 4;
  }
  switch (item.tool) {
    case "pen":
    case "highlighter":
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      rest.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.stroke();
      break;
    case "eraser":
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.lineWidth = item.width * 4;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      rest.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.stroke();
      break;
    case "rect":
      ctx.beginPath();
      ctx.strokeRect(p0.x, p0.y, last.x - p0.x, last.y - p0.y);
      break;
    case "circle": {
      const rx = Math.abs(last.x - p0.x) / 2;
      const ry = Math.abs(last.y - p0.y) / 2;
      ctx.beginPath();
      ctx.ellipse(
        p0.x + (last.x - p0.x) / 2,
        p0.y + (last.y - p0.y) / 2,
        rx,
        ry,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      break;
    }
    case "triangle":
      ctx.beginPath();
      ctx.moveTo(p0.x + (last.x - p0.x) / 2, p0.y);
      ctx.lineTo(last.x, last.y);
      ctx.lineTo(p0.x, last.y);
      ctx.closePath();
      ctx.stroke();
      break;
    case "arrow": {
      const dx = last.x - p0.x;
      const dy = last.y - p0.y;
      const angle = Math.atan2(dy, dx);
      const headLen = Math.max(
        10,
        Math.min(25, Math.sqrt(dx * dx + dy * dy) * 0.35)
      );
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(last.x, last.y);
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(
        last.x - headLen * Math.cos(angle - Math.PI / 6),
        last.y - headLen * Math.sin(angle - Math.PI / 6)
      );
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(
        last.x - headLen * Math.cos(angle + Math.PI / 6),
        last.y - headLen * Math.sin(angle + Math.PI / 6)
      );
      ctx.stroke();
      break;
    }
    case "text":
      if (item.text) {
        ctx.globalAlpha = 1;
        ctx.font = `${item.fontSize || 16}px Inter, sans-serif`;
        ctx.fillText(item.text, p0.x, p0.y);
      }
      break;
  }
  ctx.restore();
}
function ThreeDotMenu({ children }) {
  const [open, setOpen] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center shrink-0", ref, onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(!open), className: "p-1 text-muted-foreground hover:text-foreground outline-none transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { className: "h-3.5 w-3.5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: { opacity: 0, scale: 0.95, y: -5 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.95, y: -5 }, transition: { duration: 0.1 }, className: "absolute left-0 top-full mt-1 w-44 bg-card border border-border rounded-md shadow-xl z-[300] py-1 flex flex-col", children }) })
  ] });
}
function MenuItem({ icon: Icon, label, onClick, shortcut, destructive }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: (e) => {
    onClick(e);
  }, className: `w-full flex items-center justify-between px-3 py-1.5 text-xs transition-colors hover:bg-muted ${destructive ? "text-destructive hover:text-destructive" : "text-foreground"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      Icon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
    ] }),
    shortcut && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground tracking-widest", children: shortcut })
  ] });
}
function UploadModal({
  onFile,
  onImage,
  onUrl,
  onClose
}) {
  const [tab, setTab] = reactExports.useState("file");
  const [url, setUrl] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState("");
  const handleUrl = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setErr("");
    try {
      onUrl(url.trim());
    } catch {
      setErr("Could not load PDF from that URL.");
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 bg-foreground/20 backdrop-blur-sm",
        onClick: onClose
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95, y: 8 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.95 },
        className: "relative bg-card border border-border rounded-2xl shadow-xl w-full max-w-sm p-5 z-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Load Document or Image" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: onClose,
                className: "text-muted-foreground hover:text-foreground transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 mb-4 bg-muted rounded-lg p-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setTab("file"),
                className: `flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-md transition-all font-medium
              ${tab === "file" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileUp, { className: "h-3.5 w-3.5" }),
                  "PDF"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setTab("image"),
                className: `flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-md transition-all font-medium
              ${tab === "image" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-3.5 w-3.5" }),
                  "Image"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setTab("url"),
                className: `flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-md transition-all font-medium
              ${tab === "url" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "h-3.5 w-3.5" }),
                  "URL"
                ]
              }
            )
          ] }),
          tab === "file" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all",
              onClick: () => onFile(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileUp, { className: "h-8 w-8 mx-auto mb-2 text-primary/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-1", children: "Choose a PDF file" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Click to browse from your device" })
              ]
            }
          ),
          tab === "image" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-purple-500/50 hover:bg-purple-500/5 transition-all",
              onClick: () => onImage(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-8 w-8 mx-auto mb-2 text-purple-400/60" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-1", children: "Choose an image file" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "JPG, PNG, WEBP, GIF — annotate on top" })
              ]
            }
          ),
          tab === "url" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1.5", children: "Paste a direct link to a PDF file" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  autoFocus: true,
                  type: "url",
                  placeholder: "https://example.com/document.pdf",
                  value: url,
                  onChange: (e) => {
                    setUrl(e.target.value);
                    setErr("");
                  },
                  onKeyDown: (e) => e.key === "Enter" && handleUrl(),
                  className: "w-full text-xs px-3 py-2 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                }
              ),
              err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: err })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full h-8 text-xs gap-1.5",
                onClick: handleUrl,
                disabled: !url.trim() || loading,
                children: loading ? "Loading…" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "h-3.5 w-3.5" }),
                  "Load PDF"
                ] })
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function CropBox({ crop, active, onUpdate, onDelete, containerRef, label, onConfirm }) {
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [isResizing, setIsResizing] = reactExports.useState(null);
  const startRef = reactExports.useRef({ x: 0, y: 0, cropX: 0, cropY: 0, cropW: 0, cropH: 0 });
  const onPointerDown = (e, type) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    containerRef.current.getBoundingClientRect();
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      cropX: crop.x,
      cropY: crop.y,
      cropW: crop.w,
      cropH: crop.h
    };
    if (type === "move") setIsDragging(true);
    else setIsResizing(type);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!isDragging && !isResizing) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const dx = (e.clientX - startRef.current.x) / rect.width;
    const dy = (e.clientY - startRef.current.y) / rect.height;
    if (isDragging) {
      onUpdate({
        x: Math.max(0, Math.min(1 - crop.w, startRef.current.cropX + dx)),
        y: Math.max(0, Math.min(1 - crop.h, startRef.current.cropY + dy))
      });
    } else if (isResizing) {
      let { cropX, cropY, cropW, cropH } = startRef.current;
      if (isResizing.includes("e")) cropW = Math.max(0.01, Math.min(1 - cropX, cropW + dx));
      if (isResizing.includes("s")) cropH = Math.max(0.01, Math.min(1 - cropY, cropH + dy));
      if (isResizing.includes("w")) {
        const nextW = Math.max(0.01, cropW - dx);
        if (nextW !== cropW) {
          cropX = cropX + (cropW - nextW);
          cropW = nextW;
        }
      }
      if (isResizing.includes("n")) {
        const nextH = Math.max(0.01, cropH - dy);
        if (nextH !== cropH) {
          cropY = cropY + (cropH - nextH);
          cropH = nextH;
        }
      }
      onUpdate({ x: cropX, y: cropY, w: cropW, h: cropH });
    }
  };
  const onPointerUp = (e) => {
    setIsDragging(false);
    setIsResizing(null);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "absolute border-2 transition-colors group select-none",
        active ? "border-primary bg-primary/5 z-30" : "border-white/50 bg-white/5 z-20 hover:border-white"
      ),
      style: { left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.w * 100}%`, height: `${crop.h * 100}%` },
      onPointerDown: (e) => onPointerDown(e, "move"),
      onPointerMove,
      onPointerUp,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-6 left-0 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-2 whitespace-nowrap shadow-lg", children: [
          label || `Q ${crop.id.slice(-2)}`,
          onConfirm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: (e) => {
                e.stopPropagation();
                onConfirm();
              },
              className: "hover:text-green-200 bg-white/20 px-1 rounded flex items-center gap-0.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
                " Done"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
            e.stopPropagation();
            onDelete();
          }, className: "hover:text-red-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }) })
        ] }),
        handles.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            onPointerDown: (e) => onPointerDown(e, h),
            className: cn(
              "absolute w-3 h-3 bg-white border-2 border-primary rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity",
              active && "opacity-100",
              h.includes("n") && "top-0",
              h.includes("s") && "top-full",
              h.includes("w") && "left-0",
              h.includes("e") && "left-full",
              h === "n" || h === "s" ? "left-1/2 cursor-ns-resize" : h === "e" || h === "w" ? "top-1/2 cursor-ew-resize" : h === "nw" || h === "se" ? "cursor-nwse-resize" : "cursor-nesw-resize"
            )
          },
          h
        ))
      ]
    }
  );
}
function SourcePicker({ onConfirm, onClose }) {
  const [subjects, setSubjects] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [sel, setSel] = reactExports.useState("");
  reactExports.useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("jee_saves_subjects_v1") || "[]");
      setSubjects(data);
    } catch {
      setSubjects([]);
    }
    setIsLoading(false);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 }, className: "bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold mb-4", children: "Select Destination Source" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-60 overflow-y-auto space-y-1 mb-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-4", children: "Loading sources..." }) : subjects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-4", children: "No sources found. Create one in 'Saves' first." }) : subjects.map((sub) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase px-2 mt-2", children: sub.name }),
      sub.chapters.map((chap) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-2 space-y-0.5", children: chap.sources.map((src) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setSel(src.id),
          className: cn("w-full text-left px-3 py-1.5 text-xs rounded-lg transition-colors", sel === src.id ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"),
          children: src.name
        },
        src.id
      )) }, chap.id))
    ] }, sub.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", className: "flex-1", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "flex-1", disabled: !sel, onClick: () => onConfirm(sel), children: "Add" })
    ] })
  ] }) });
}
function MultiCropEditor({
  crops,
  onClose,
  onSave,
  onUpdateCrop,
  onCaptureAnswer
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[150] flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "h-5 w-5 text-primary" }),
          " Import Questions (",
          crops.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Review and add details for your cropped questions" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", onClick: onClose, children: "Discard All" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "font-bold px-6", onClick: onSave, children: "Import All Questions" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-6 space-y-8 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto space-y-8", children: crops.map((crop, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: idx * 0.05 },
        className: "bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full md:w-1/3 bg-muted/40 p-4 border-b md:border-b-0 md:border-r border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group rounded-lg overflow-hidden border border-border bg-white shadow-inner", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: crop.imageUrl, className: "max-h-60 w-full object-contain", alt: "Question Crop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow", children: [
              "Q ",
              idx + 1
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-6 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest", children: "Question Name/No" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: crop.name || "",
                    onChange: (e) => onUpdateCrop(crop.id, { name: e.target.value }),
                    placeholder: "e.g. Q1"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest", children: "Option Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => onUpdateCrop(crop.id, { isCorrect: crop.isCorrect === true ? void 0 : true }),
                      className: cn(
                        "flex-1 h-9 rounded-lg border text-[10px] font-bold flex items-center justify-center gap-1.5 transition-all",
                        crop.isCorrect === true ? "bg-green-500/10 border-green-500 text-green-500" : "bg-muted text-muted-foreground border-transparent"
                      ),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }),
                        " Correct"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => onUpdateCrop(crop.id, { isCorrect: crop.isCorrect === false ? void 0 : false }),
                      className: cn(
                        "flex-1 h-9 rounded-lg border text-[10px] font-bold flex items-center justify-center gap-1.5 transition-all",
                        crop.isCorrect === false ? "bg-red-500/10 border-red-500 text-red-500" : "bg-muted text-muted-foreground border-transparent"
                      ),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
                        " Incorrect"
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest", children: "Answer Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    value: crop.answerText || "",
                    onChange: (e) => onUpdateCrop(crop.id, { answerText: e.target.value }),
                    placeholder: "Type plain text answer...",
                    rows: 2,
                    className: "w-full text-xs px-3 py-2 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary/30"
                  }
                ),
                crop.answerImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative border border-border rounded-lg overflow-hidden group bg-muted/30 p-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-1 font-bold uppercase", children: "Answer Image" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: crop.answerImageUrl, className: "w-full max-h-32 object-contain bg-white rounded-md border border-border", alt: "Answer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1 right-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onUpdateCrop(crop.id, { answerImageBlob: null, answerImageUrl: null }), className: "p-1 bg-black/60 text-white rounded-md hover:bg-red-500/80 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }) }) })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "h-8 text-[11px] gap-1.5 flex-1", onClick: () => onCaptureAnswer(crop.id), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "h-3 w-3" }),
                    " Add Answer Image"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-bold", children: "OR" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: crop.answerUrl || "",
                      onChange: (e) => onUpdateCrop(crop.id, { answerUrl: e.target.value }),
                      placeholder: "Paste image URL...",
                      className: "h-8 text-[11px] flex-1"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest", children: "Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  value: crop.description || "",
                  onChange: (e) => onUpdateCrop(crop.id, { description: e.target.value }),
                  placeholder: "Additional notes...",
                  rows: 2,
                  className: "w-full text-xs px-3 py-2 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary/30"
                }
              )
            ] })
          ] })
        ]
      },
      crop.id
    )) }) })
  ] });
}
function PDFPage() {
  const [sections, setSections] = useLocalStorage(
    "jee_pdf_sections_v3",
    []
  );
  const [activeItemId, setActiveItemId] = reactExports.useState(null);
  const [activeLeafId, setActiveLeafId] = reactExports.useState(null);
  const [renamingId, setRenamingId] = reactExports.useState(null);
  const [renameVal, setRenameVal] = reactExports.useState("");
  const { writeMedia, readMediaAsArrayBuffer } = useWorkspaceContext();
  const { pdfViewMode, setPdfViewMode } = useAppContext();
  const [folderSecId, setFolderSecId] = reactExports.useState(null);
  const [folderSubId, setFolderSubId] = reactExports.useState(null);
  const [folderSearch, setFolderSearch] = reactExports.useState("");
  const [ctxMenu, setCtxMenu] = reactExports.useState(null);
  const [clipboardItem, setClipboardItem] = reactExports.useState(null);
  const [moveTarget, setMoveTarget] = reactExports.useState(null);
  const [showMobileSidebar, setShowMobileSidebar] = reactExports.useState(
    () => typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const currentFolderSec = reactExports.useMemo(() => sections.find((s) => s.id === folderSecId), [sections, folderSecId]);
  const currentFolderSub = reactExports.useMemo(() => currentFolderSec?.subsections.find((sub) => sub.id === folderSubId), [currentFolderSec, folderSubId]);
  const [isCropMode, setIsCropMode] = reactExports.useState(false);
  const [crops, setCrops] = reactExports.useState([]);
  const [activeCropId, setActiveCropId] = reactExports.useState(null);
  const [showSourcePicker, setShowSourcePicker] = reactExports.useState(false);
  const [pendingCrops, setPendingCrops] = reactExports.useState([]);
  const [selectedSourceId, setSelectedSourceId] = reactExports.useState(null);
  const [isSavingCrops, setIsSavingCrops] = reactExports.useState(false);
  const [capturingAnswerFor, setCapturingAnswerFor] = reactExports.useState(null);
  const [answerCrop, setAnswerCrop] = reactExports.useState(null);
  const creatingAnswerRef = reactExports.useRef(false);
  const cropContainerRef = reactExports.useRef(null);
  const creatingCropIdRef = reactExports.useRef(null);
  const creationStartPosRef = reactExports.useRef({ x: 0, y: 0 });
  const [uploadTarget, setUploadTarget] = reactExports.useState(null);
  const [pdfDoc, setPdfDoc] = reactExports.useState(null);
  const [pageNum, setPageNum] = reactExports.useState(1);
  const [numPages, setNumPages] = reactExports.useState(0);
  const [scale, setScale] = reactExports.useState(1.2);
  const [activeImageUrl, setActiveImageUrl] = reactExports.useState(null);
  const [tool, setTool] = reactExports.useState("pen");
  const [color, setColor] = reactExports.useState("#3B82F6");
  const [strokeWidth, setStrokeWidth] = reactExports.useState(4);
  const [undoStack, setUndoStack] = reactExports.useState([[]]);
  const [undoIdx, setUndoIdx] = reactExports.useState(0);
  const [drawing, setDrawing] = reactExports.useState(false);
  const [currentItem, setCurrentItem] = reactExports.useState(null);
  const [textInput, setTextInput] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const sectionFileInputRef = reactExports.useRef(null);
  const sectionImageInputRef = reactExports.useRef(null);
  const pdfCanvasRef = reactExports.useRef(null);
  const drawCanvasRef = reactExports.useRef(null);
  const renderTaskRef = reactExports.useRef(null);
  const pdfjsRef = reactExports.useRef(null);
  const items = undoStack[undoIdx] || [];
  const annoKey = (leafId, page) => `pdf_anno_${leafId}_p${page}`;
  const loadAnnotations = reactExports.useCallback(
    (leafId, page) => {
      try {
        const s = localStorage.getItem(annoKey(leafId, page));
        return s ? JSON.parse(s) : [];
      } catch {
        return [];
      }
    },
    []
  );
  const saveAnnotations = reactExports.useCallback(
    (leafId, page, anns) => {
      try {
        localStorage.setItem(annoKey(leafId, page), JSON.stringify(anns));
      } catch {
      }
    },
    []
  );
  const itemsRef = reactExports.useRef([]);
  reactExports.useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  const annoPageRef = reactExports.useRef(1);
  reactExports.useEffect(() => {
    if (!activeLeafId) return;
    saveAnnotations(activeLeafId, annoPageRef.current, items);
  }, [items, activeLeafId, saveAnnotations]);
  const prevLeafRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!activeLeafId) return;
    if (prevLeafRef.current === activeLeafId) {
      saveAnnotations(activeLeafId, annoPageRef.current, itemsRef.current);
      annoPageRef.current = pageNum;
      const saved = loadAnnotations(activeLeafId, pageNum);
      setUndoStack([saved]);
      setUndoIdx(0);
    } else {
      prevLeafRef.current = activeLeafId;
    }
  }, [pageNum, activeLeafId]);
  const pushState = reactExports.useCallback(
    (newItems) => {
      setUndoStack((prev) => {
        const stack = prev.slice(0, undoIdx + 1);
        stack.push(newItems);
        return stack;
      });
      setUndoIdx((p) => p + 1);
    },
    [undoIdx]
  );
  const undo = reactExports.useCallback(() => {
    if (undoIdx > 0) setUndoIdx((p) => p - 1);
  }, [undoIdx]);
  const redo = reactExports.useCallback(() => {
    if (undoIdx < undoStack.length - 1) setUndoIdx((p) => p + 1);
  }, [undoIdx, undoStack.length]);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        undo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);
  const loadPdfFromBuffer = reactExports.useCallback(
    async (buffer, restoreLeafId) => {
      const pdfjsLib = await __vitePreload(() => import("./vendor-pdf-DJ2ymul_.js"), true ? [] : void 0);
      pdfjsRef.current = pdfjsLib;
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
      const doc = await pdfjsLib.getDocument({ data: buffer.slice(0) }).promise;
      setPdfDoc(doc);
      setNumPages(doc.numPages);
      setPageNum(1);
      annoPageRef.current = 1;
      prevLeafRef.current = restoreLeafId ?? null;
      const saved = restoreLeafId ? loadAnnotations(restoreLeafId, 1) : [];
      itemsRef.current = saved;
      setUndoStack([saved]);
      setUndoIdx(0);
    },
    [loadAnnotations]
  );
  const findLeaf = reactExports.useCallback(
    (leafId) => {
      for (const sec of sections) {
        for (const sub of sec.subsections) {
          if (sub.id === leafId)
            return {
              type: "sub",
              item: sub,
              sectionId: sec.id,
              subId: sub.id
            };
          for (const ssub of sub.subsubsections) {
            if (ssub.id === leafId)
              return {
                type: "subsub",
                item: ssub,
                sectionId: sec.id,
                subId: sub.id,
                subSubId: ssub.id
              };
          }
        }
      }
      return null;
    },
    [sections]
  );
  const loadLeafPdf = reactExports.useCallback(
    async (leafId, pdfKey, pdfUrl) => {
      if (!pdfKey && !pdfUrl) return;
      try {
        if (pdfKey) {
          const buf = await readMediaAsArrayBuffer(pdfKey);
          if (buf) {
            prevLeafRef.current = null;
            setActiveLeafId(leafId);
            await loadPdfFromBuffer(buf, leafId);
            return;
          }
        }
        if (pdfUrl) {
          const resp = await fetch(pdfUrl);
          if (!resp.ok) throw new Error("fetch failed");
          const buf = await resp.arrayBuffer();
          const key = `pdf_leaf_${leafId}`;
          await writeMedia(key, buf);
          setSections(
            (prev) => prev.map((sec) => ({
              ...sec,
              subsections: sec.subsections.map((sub) => {
                if (sub.id === leafId) return { ...sub, pdfKey: key };
                return {
                  ...sub,
                  subsubsections: sub.subsubsections.map(
                    (ssub) => ssub.id === leafId ? { ...ssub, pdfKey: key } : ssub
                  )
                };
              })
            }))
          );
          prevLeafRef.current = null;
          setActiveLeafId(leafId);
          await loadPdfFromBuffer(buf, leafId);
        }
      } catch (e) {
        console.error("Failed to load PDF:", e);
      }
    },
    [loadPdfFromBuffer, setSections]
  );
  const handleSectionFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget) return;
    const { sectionId, subId, subSubId } = uploadTarget;
    const arrayBuffer = await file.arrayBuffer();
    const leafId = subSubId || subId;
    const key = `pdf_leaf_${leafId}`;
    await writeMedia(key, arrayBuffer);
    setSections(
      (prev) => prev.map((sec) => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          subsections: sec.subsections.map((sub) => {
            if (sub.id !== subId) return sub;
            if (!subSubId) {
              return { ...sub, pdfKey: key, pdfName: file.name };
            }
            return {
              ...sub,
              subsubsections: sub.subsubsections.map(
                (ssub) => ssub.id === subSubId ? { ...ssub, pdfKey: key, pdfName: file.name } : ssub
              )
            };
          })
        };
      })
    );
    prevLeafRef.current = null;
    setActiveLeafId(leafId);
    await loadPdfFromBuffer(arrayBuffer, leafId);
    e.target.value = "";
    setUploadTarget(null);
  };
  const handleSectionImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget) return;
    const { sectionId, subId, subSubId } = uploadTarget;
    const arrayBuffer = await file.arrayBuffer();
    const leafId = subSubId || subId;
    const key = `img_leaf_${leafId}`;
    await writeMedia(key, arrayBuffer);
    setSections(
      (prev) => prev.map((sec) => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          subsections: sec.subsections.map((sub) => {
            if (sub.id !== subId) return sub;
            if (!subSubId) {
              return {
                ...sub,
                imageKey: key,
                imageName: file.name,
                fileType: "image"
              };
            }
            return {
              ...sub,
              subsubsections: sub.subsubsections.map(
                (ssub) => ssub.id === subSubId ? {
                  ...ssub,
                  imageKey: key,
                  imageName: file.name,
                  fileType: "image"
                } : ssub
              )
            };
          })
        };
      })
    );
    const blob = new Blob([arrayBuffer], { type: file.type });
    if (activeImageUrl) URL.revokeObjectURL(activeImageUrl);
    const imgUrl = URL.createObjectURL(blob);
    setActiveImageUrl(imgUrl);
    setPdfDoc(null);
    prevLeafRef.current = null;
    setActiveLeafId(leafId);
    e.target.value = "";
    setUploadTarget(null);
  };
  const handleUrlLoad = async (url) => {
    if (!uploadTarget) return;
    const { sectionId, subId, subSubId } = uploadTarget;
    const leafId = subSubId || subId;
    setUploadTarget(null);
    setSections(
      (prev) => prev.map((sec) => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          subsections: sec.subsections.map((sub) => {
            if (sub.id !== subId) return sub;
            if (!subSubId) {
              return {
                ...sub,
                pdfUrl: url,
                pdfName: url.split("/").pop() || "PDF"
              };
            }
            return {
              ...sub,
              subsubsections: sub.subsubsections.map(
                (ssub) => ssub.id === subSubId ? {
                  ...ssub,
                  pdfUrl: url,
                  pdfName: url.split("/").pop() || "PDF"
                } : ssub
              )
            };
          })
        };
      })
    );
    await loadLeafPdf(leafId, void 0, url);
  };
  const openLeafItem = async (secId, subId, subSubId) => {
    const leafId = subSubId || subId;
    setActiveItemId(leafId);
    setFolderSecId(secId);
    if (subSubId) setFolderSubId(subId);
    const sec = sections.find((s) => s.id === secId);
    const sub = sec?.subsections.find((s) => s.id === subId);
    const target = subSubId ? sub?.subsubsections.find((ss) => ss.id === subSubId) : sub;
    if (target) {
      if (target.fileType === "image" && target.imageKey) {
        const buf = await readMediaAsArrayBuffer(target.imageKey);
        if (buf) {
          const blob = new Blob([buf]);
          if (activeImageUrl) URL.revokeObjectURL(activeImageUrl);
          setActiveImageUrl(URL.createObjectURL(blob));
          setPdfDoc(null);
          prevLeafRef.current = null;
          setActiveLeafId(leafId);
        }
      } else if (target.pdfKey || target.pdfUrl) {
        setActiveImageUrl(null);
        loadLeafPdf(leafId, target.pdfKey, target.pdfUrl);
      } else {
        setActiveLeafId(leafId);
      }
    }
  };
  const renderPage = reactExports.useCallback(async (doc, page, s) => {
    if (!pdfCanvasRef.current || !drawCanvasRef.current) return;
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
      renderTaskRef.current = null;
    }
    try {
      const pdfPage = await doc.getPage(page);
      const viewport = pdfPage.getViewport({ scale: s });
      const pdfCanvas = pdfCanvasRef.current;
      const drawCanvas = drawCanvasRef.current;
      pdfCanvas.width = viewport.width;
      pdfCanvas.height = viewport.height;
      drawCanvas.width = viewport.width;
      drawCanvas.height = viewport.height;
      const task = pdfPage.render({
        canvasContext: pdfCanvas.getContext("2d"),
        viewport
      });
      renderTaskRef.current = task;
      await task.promise;
      renderTaskRef.current = null;
    } catch (err) {
      if (err?.name !== "RenderingCancelledException") console.error(err);
    }
  }, []);
  reactExports.useEffect(() => {
    if (!pdfDoc) return;
    renderPage(pdfDoc, pageNum, scale);
  }, [pdfDoc, pageNum, scale, renderPage]);
  reactExports.useEffect(() => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    [...items, ...currentItem ? [currentItem] : []].forEach(
      (item) => drawItem(ctx, item)
    );
  }, [items, currentItem]);
  const getPos = (e) => {
    const rect = drawCanvasRef.current.getBoundingClientRect();
    const scaleX = drawCanvasRef.current.width / rect.width;
    const scaleY = drawCanvasRef.current.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };
  const onMouseDown = (e) => {
    if (tool === "text") {
      const pos = getPos(e);
      setTextInput({ x: pos.x, y: pos.y, value: "" });
      return;
    }
    setDrawing(true);
    setCurrentItem({
      id: Date.now().toString(),
      tool,
      points: [getPos(e)],
      color,
      width: strokeWidth
    });
  };
  const onMouseMove = (e) => {
    if (!drawing || !currentItem) return;
    const pos = getPos(e);
    const isShape = ["rect", "circle", "line", "triangle", "arrow"].includes(
      tool
    );
    setCurrentItem(
      (prev) => prev ? {
        ...prev,
        points: isShape ? [prev.points[0], pos] : [...prev.points, pos]
      } : prev
    );
  };
  const onMouseUp = () => {
    if (!drawing || !currentItem) return;
    setDrawing(false);
    if (currentItem.points.length > 0) pushState([...items, currentItem]);
    setCurrentItem(null);
  };
  const commitText = () => {
    if (!textInput || !textInput.value.trim()) {
      setTextInput(null);
      return;
    }
    pushState([
      ...items,
      {
        id: Date.now().toString(),
        tool: "text",
        points: [{ x: textInput.x, y: textInput.y }],
        color,
        width: strokeWidth,
        text: textInput.value,
        fontSize: 14 + strokeWidth * 1.5
      }
    ]);
    setTextInput(null);
  };
  const handleExport = () => {
    if (!pdfCanvasRef.current || !drawCanvasRef.current) return;
    const merged = document.createElement("canvas");
    merged.width = pdfCanvasRef.current.width;
    merged.height = pdfCanvasRef.current.height;
    const ctx = merged.getContext("2d");
    ctx.drawImage(pdfCanvasRef.current, 0, 0);
    ctx.drawImage(drawCanvasRef.current, 0, 0);
    const link = document.createElement("a");
    link.href = merged.toDataURL("image/png");
    link.download = `annotated_page_${pageNum}.png`;
    link.click();
  };
  const onCropPointerDown = (e) => {
    if (!isCropMode || e.button !== 0) return;
    const rect = cropContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const id = Date.now().toString();
    creatingCropIdRef.current = id;
    creationStartPosRef.current = { x, y };
    const newCrop = { id, x, y, w: 0, h: 0 };
    setCrops((p) => [...p, newCrop]);
    setActiveCropId(id);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onCropPointerMove = (e) => {
    if (!creatingCropIdRef.current) return;
    const rect = cropContainerRef.current.getBoundingClientRect();
    const curX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const curY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const start = creationStartPosRef.current;
    const x = Math.min(start.x, curX);
    const y = Math.min(start.y, curY);
    const w = Math.abs(curX - start.x);
    const h = Math.abs(curY - start.y);
    setCrops((prev) => prev.map(
      (c) => c.id === creatingCropIdRef.current ? { ...c, x, y, w, h } : c
    ));
  };
  const onCropPointerUp = (e) => {
    if (creatingCropIdRef.current) {
      setCrops((prev) => prev.filter(
        (c) => c.id !== creatingCropIdRef.current || c.w > 5e-3 && c.h > 5e-3
      ));
      creatingCropIdRef.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };
  const onAnswerCropPointerDown = (e) => {
    if (e.button !== 0) return;
    const rect = cropContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    creationStartPosRef.current = { x, y };
    setAnswerCrop({ id: "ans", x, y, w: 0, h: 0 });
    creatingAnswerRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onAnswerCropPointerMove = (e) => {
    if (!creatingAnswerRef.current || !answerCrop) return;
    const rect = cropContainerRef.current.getBoundingClientRect();
    const curX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const curY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const start = creationStartPosRef.current;
    setAnswerCrop({
      id: "ans",
      x: Math.min(start.x, curX),
      y: Math.min(start.y, curY),
      w: Math.abs(curX - start.x),
      h: Math.abs(curY - start.y)
    });
  };
  const onAnswerCropPointerUp = async (e) => {
    if (creatingAnswerRef.current) {
      creatingAnswerRef.current = false;
      e.currentTarget.releasePointerCapture(e.pointerId);
      if (answerCrop && (answerCrop.w < 0.01 || answerCrop.h < 0.01)) {
        setAnswerCrop(null);
      }
    }
  };
  const confirmAnswerCrop = async () => {
    if (!answerCrop || answerCrop.w < 0.01 || answerCrop.h < 0.01) {
      setAnswerCrop(null);
      setCapturingAnswerFor(null);
      return;
    }
    if (!pdfCanvasRef.current || !capturingAnswerFor) return;
    const srcCanvas = pdfCanvasRef.current;
    const temp = document.createElement("canvas");
    const cw = answerCrop.w * srcCanvas.width, ch = answerCrop.h * srcCanvas.height;
    temp.width = cw;
    temp.height = ch;
    temp.getContext("2d").drawImage(srcCanvas, answerCrop.x * srcCanvas.width, answerCrop.y * srcCanvas.height, cw, ch, 0, 0, cw, ch);
    const blob = await new Promise((res) => temp.toBlob((b) => res(b), "image/jpeg", 0.7));
    const imageUrl = URL.createObjectURL(blob);
    setPendingCrops((prev) => prev.map((c) => c.id === capturingAnswerFor ? { ...c, answerImageBlob: blob, answerImageUrl: imageUrl } : c));
    setCapturingAnswerFor(null);
    setAnswerCrop(null);
  };
  const prepareCropsForEditing = async (targetSourceId) => {
    if (!pdfCanvasRef.current || crops.length === 0) return;
    setIsSavingCrops(true);
    const sourceCanvas = pdfCanvasRef.current;
    const prepared = [];
    for (const crop of crops) {
      const temp = document.createElement("canvas");
      const cw = crop.w * sourceCanvas.width;
      const ch = crop.h * sourceCanvas.height;
      temp.width = cw;
      temp.height = ch;
      const ctx = temp.getContext("2d");
      ctx.drawImage(sourceCanvas, crop.x * sourceCanvas.width, crop.y * sourceCanvas.height, cw, ch, 0, 0, cw, ch);
      const blob = await new Promise((res) => temp.toBlob((b) => res(b), "image/jpeg", 0.7));
      prepared.push({
        id: crop.id,
        imageBlob: blob,
        imageUrl: URL.createObjectURL(blob),
        name: `Crop ${crop.id.slice(-2)}`,
        answerText: "",
        answerUrl: "",
        description: "",
        isCorrect: void 0
      });
    }
    setPendingCrops(prepared);
    setSelectedSourceId(targetSourceId);
    setShowSourcePicker(false);
    setIsSavingCrops(false);
  };
  const handleImportAll = async (finalData) => {
    if (!selectedSourceId) return;
    setIsSavingCrops(true);
    const newQuestions = [];
    for (const item of finalData) {
      const mediaKey = `q_crop_${Date.now()}_${item.id}`;
      await writeMedia(mediaKey, item.imageBlob);
      let ansMediaKey = void 0;
      if (item.answerImageBlob) {
        ansMediaKey = `a_crop_${Date.now()}_${item.id}`;
        await writeMedia(ansMediaKey, item.answerImageBlob);
      }
      newQuestions.push({
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: item.name,
        questionImageKey: mediaKey,
        answerText: item.answerText || void 0,
        answerImageKey: ansMediaKey || void 0,
        answerUrl: item.answerUrl || void 0,
        description: item.description || void 0,
        isCorrect: item.isCorrect,
        createdAt: Date.now()
      });
    }
    let prevQuestions = {};
    try {
      const str = localStorage.getItem("jee_saves_questions_v1");
      if (str) prevQuestions = JSON.parse(str);
    } catch (e) {
    }
    const updated = {
      ...prevQuestions,
      [selectedSourceId]: [...prevQuestions[selectedSourceId] || [], ...newQuestions]
    };
    localStorage.setItem("jee_saves_questions_v1", JSON.stringify(updated));
    setIsSavingCrops(false);
    setPendingCrops([]);
    setSelectedSourceId(null);
    setIsCropMode(false);
    setCrops([]);
  };
  reactExports.useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setIsCropMode(false);
        setCrops([]);
        setCapturingAnswerFor(null);
        setAnswerCrop(null);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);
  const makeId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const addSection = () => {
    const id = makeId();
    setSections((prev) => [
      ...prev,
      { id, name: "New Folder", expanded: true, subsections: [] }
    ]);
    setRenamingId(id);
    setRenameVal("New Folder");
  };
  const addFileDirectly = (sectionId, subId) => {
    if (sectionId && subId) {
      const id = makeId();
      setSections(
        (prev) => prev.map(
          (s) => s.id === sectionId ? {
            ...s,
            subsections: s.subsections.map(
              (sub) => sub.id === subId ? { ...sub, subsubsections: [...sub.subsubsections, { id, name: "New File" }] } : sub
            )
          } : s
        )
      );
      setUploadTarget({ sectionId, subId, subSubId: id });
      return;
    }
    if (sectionId) {
      const id = makeId();
      setSections(
        (prev) => prev.map(
          (s) => s.id === sectionId ? {
            ...s,
            subsections: [
              ...s.subsections,
              { id, name: "New File", expanded: true, subsubsections: [] }
            ]
          } : s
        )
      );
      setUploadTarget({ sectionId, subId: id });
      return;
    }
    const secId = makeId();
    const newSubId = makeId();
    setSections((prev) => [
      ...prev,
      {
        id: secId,
        name: "My Files",
        expanded: true,
        subsections: [{ id: newSubId, name: "New File", expanded: true, subsubsections: [] }]
      }
    ]);
    setFolderSecId(secId);
    setUploadTarget({ sectionId: secId, subId: newSubId });
  };
  const pasteInto = (targetSecId, targetSubId) => {
    if (!clipboardItem) return;
    if (clipboardItem.kind === "section") {
      const cloned = {
        ...clipboardItem.data,
        id: makeId(),
        name: `${clipboardItem.data.name} (Copy)`,
        subsections: clipboardItem.data.subsections.map((sub) => ({
          ...sub,
          id: makeId(),
          subsubsections: sub.subsubsections.map((ss) => ({ ...ss, id: makeId() }))
        }))
      };
      setSections((prev) => [...prev, cloned]);
      return;
    }
    if (clipboardItem.kind === "sub") {
      const destSec = targetSecId ?? folderSecId;
      if (!destSec) return;
      const cloned = {
        ...clipboardItem.data,
        id: makeId(),
        name: `${clipboardItem.data.name} (Copy)`,
        subsubsections: clipboardItem.data.subsubsections.map((ss) => ({ ...ss, id: makeId() }))
      };
      setSections(
        (prev) => prev.map((s) => s.id === destSec ? { ...s, subsections: [...s.subsections, cloned] } : s)
      );
      return;
    }
    if (clipboardItem.kind === "subsub") {
      const destSec = targetSecId ?? folderSecId;
      const destSub = targetSubId ?? folderSubId;
      if (!destSec) return;
      if (destSub) {
        const cloned = {
          ...clipboardItem.data,
          id: makeId(),
          name: `${clipboardItem.data.name} (Copy)`
        };
        setSections(
          (prev) => prev.map(
            (s) => s.id === destSec ? {
              ...s,
              subsections: s.subsections.map(
                (sub) => sub.id === destSub ? { ...sub, subsubsections: [...sub.subsubsections, cloned] } : sub
              )
            } : s
          )
        );
      } else {
        const clonedSub = {
          id: makeId(),
          name: `${clipboardItem.data.name} (Copy)`,
          expanded: true,
          pdfKey: clipboardItem.data.pdfKey,
          pdfName: clipboardItem.data.pdfName,
          pdfUrl: clipboardItem.data.pdfUrl,
          imageKey: clipboardItem.data.imageKey,
          imageName: clipboardItem.data.imageName,
          fileType: clipboardItem.data.fileType,
          subsubsections: []
        };
        setSections(
          (prev) => prev.map((s) => s.id === destSec ? { ...s, subsections: [...s.subsections, clonedSub] } : s)
        );
      }
    }
  };
  const executePdfMove = (destId) => {
    if (!moveTarget) return;
    if (moveTarget.kind === "sub") {
      const [destSecId] = destId.split("::");
      if (!destSecId || destSecId === moveTarget.sectionId) return;
      setSections((prev) => {
        let moved = null;
        const stripped = prev.map((s) => {
          if (s.id !== moveTarget.sectionId) return s;
          const found = s.subsections.find((sub) => sub.id === moveTarget.subId);
          if (found) moved = found;
          return { ...s, subsections: s.subsections.filter((sub) => sub.id !== moveTarget.subId) };
        });
        if (!moved) return prev;
        return stripped.map(
          (s) => s.id === destSecId ? { ...s, subsections: [...s.subsections, moved] } : s
        );
      });
    } else {
      const [destSecId, destSubId] = destId.split("::");
      if (!destSecId) return;
      setSections((prev) => {
        let moved = null;
        const stripped = prev.map(
          (s) => s.id !== moveTarget.sectionId ? s : {
            ...s,
            subsections: s.subsections.map((sub) => {
              if (sub.id !== moveTarget.subId) return sub;
              const found = sub.subsubsections.find((ss) => ss.id === moveTarget.subSubId);
              if (found) moved = found;
              return {
                ...sub,
                subsubsections: sub.subsubsections.filter((ss) => ss.id !== moveTarget.subSubId)
              };
            })
          }
        );
        if (!moved) return prev;
        if (destSubId) {
          return stripped.map(
            (s) => s.id !== destSecId ? s : {
              ...s,
              subsections: s.subsections.map(
                (sub) => sub.id === destSubId ? { ...sub, subsubsections: [...sub.subsubsections, moved] } : sub
              )
            }
          );
        }
        const movedItem = moved;
        const asSub = {
          id: movedItem.id,
          name: movedItem.name,
          expanded: true,
          pdfKey: movedItem.pdfKey,
          pdfName: movedItem.pdfName,
          pdfUrl: movedItem.pdfUrl,
          imageKey: movedItem.imageKey,
          imageName: movedItem.imageName,
          fileType: movedItem.fileType,
          subsubsections: []
        };
        return stripped.map(
          (s) => s.id === destSecId ? { ...s, subsections: [...s.subsections, asSub] } : s
        );
      });
    }
  };
  const pdfMoveDestinations = reactExports.useMemo(() => {
    if (!moveTarget) return [];
    const list = [];
    sections.forEach((sec) => {
      if (moveTarget.kind === "sub" && sec.id === moveTarget.sectionId) return;
      list.push({ id: sec.id, label: sec.name, subLabel: "Main Folder", depth: 0 });
      if (moveTarget.kind === "subsub") {
        sec.subsections.forEach((sub) => {
          if (sec.id === moveTarget.sectionId && sub.id === moveTarget.subId) return;
          list.push({ id: `${sec.id}::${sub.id}`, label: sub.name, subLabel: sec.name, depth: 1 });
        });
      }
    });
    return list;
  }, [moveTarget, sections]);
  const addSubsection = (sectionId) => {
    const id = makeId();
    setSections(
      (prev) => prev.map(
        (s) => s.id === sectionId ? {
          ...s,
          subsections: [
            ...s.subsections,
            {
              id,
              name: "New Subsection",
              expanded: true,
              subsubsections: []
            }
          ]
        } : s
      )
    );
    setRenamingId(id);
    setRenameVal("New Subsection");
  };
  const addSubSubsection = (sectionId, subId) => {
    const id = Date.now().toString();
    setSections(
      (prev) => prev.map(
        (s) => s.id === sectionId ? {
          ...s,
          subsections: s.subsections.map(
            (sub) => sub.id === subId ? {
              ...sub,
              subsubsections: [
                ...sub.subsubsections,
                { id, name: "New Sub-subsection" }
              ]
            } : sub
          )
        } : s
      )
    );
    setRenamingId(id);
    setRenameVal("New Sub-subsection");
  };
  const deleteSection = (id) => setSections((prev) => prev.filter((s) => s.id !== id));
  const deleteSubsection = (sectionId, subId) => {
    setSections(
      (prev) => prev.map(
        (s) => s.id === sectionId ? {
          ...s,
          subsections: s.subsections.filter((sub) => sub.id !== subId)
        } : s
      )
    );
    if (activeLeafId === subId) {
      setPdfDoc(null);
      setActiveLeafId(null);
    }
  };
  const deleteSubSubsection = (sectionId, subId, subSubId) => {
    setSections(
      (prev) => prev.map(
        (s) => s.id === sectionId ? {
          ...s,
          subsections: s.subsections.map(
            (sub) => sub.id === subId ? {
              ...sub,
              subsubsections: sub.subsubsections.filter(
                (ss) => ss.id !== subSubId
              )
            } : sub
          )
        } : s
      )
    );
    if (activeLeafId === subSubId) {
      setPdfDoc(null);
      setActiveLeafId(null);
    }
  };
  const toggleSection = (id) => setSections(
    (prev) => prev.map((s) => s.id === id ? { ...s, expanded: !s.expanded } : s)
  );
  const toggleSubsection = (sectionId, subId) => setSections(
    (prev) => prev.map(
      (s) => s.id === sectionId ? {
        ...s,
        subsections: s.subsections.map(
          (sub) => sub.id === subId ? { ...sub, expanded: !sub.expanded } : sub
        )
      } : s
    )
  );
  const commitRename = () => {
    if (!renamingId || !renameVal.trim()) {
      setRenamingId(null);
      return;
    }
    setSections(
      (prev) => prev.map((s) => {
        if (s.id === renamingId) return { ...s, name: renameVal.trim() };
        return {
          ...s,
          subsections: s.subsections.map((sub) => {
            if (sub.id === renamingId)
              return { ...sub, name: renameVal.trim() };
            return {
              ...sub,
              subsubsections: sub.subsubsections.map(
                (ss) => ss.id === renamingId ? { ...ss, name: renameVal.trim() } : ss
              )
            };
          })
        };
      })
    );
    setRenamingId(null);
  };
  reactExports.useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      let activeItemInfo = null;
      if (activeItemId) {
        for (const sec of sections) {
          if (sec.id === activeItemId) {
            activeItemInfo = { type: "section", secId: sec.id, name: sec.name };
            break;
          }
          for (const sub of sec.subsections) {
            if (sub.id === activeItemId) {
              activeItemInfo = { type: "sub", secId: sec.id, subId: sub.id, name: sub.name };
              break;
            }
            for (const ss of sub.subsubsections) {
              if (ss.id === activeItemId) {
                activeItemInfo = { type: "subsub", secId: sec.id, subId: sub.id, subSubId: ss.id, name: ss.name };
                break;
              }
            }
          }
        }
      }
      if (!e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        if (!activeItemInfo) addSection();
        else if (activeItemInfo.type === "section") addSubsection(activeItemInfo.secId);
        else if (activeItemInfo.type === "sub") addSubSubsection(activeItemInfo.secId, activeItemInfo.subId);
      } else if (e.key === "F2") {
        if (!activeItemInfo) return;
        e.preventDefault();
        setRenamingId(activeItemId);
        setRenameVal(activeItemInfo.name);
      } else if (e.key === "Delete") {
        if (!activeItemInfo) return;
        e.preventDefault();
        if (activeItemInfo.type === "section") deleteSection(activeItemInfo.secId);
        else if (activeItemInfo.type === "sub") deleteSubsection(activeItemInfo.secId, activeItemInfo.subId);
        else if (activeItemInfo.type === "subsub") deleteSubSubsection(activeItemInfo.secId, activeItemInfo.subId, activeItemInfo.subSubId);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeItemId, sections, setSections]);
  const cursorStyle = tool === "eraser" ? "cell" : tool === "text" ? "text" : tool === "select" ? "default" : "crosshair";
  const renderFolderExplorer = () => {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col h-full overflow-hidden bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-4 py-3 border-b border-border bg-card/50 backdrop-blur-md shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap min-w-0 text-sm", children: [
          folderSecId !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => {
                if (folderSubId) setFolderSubId(null);
                else setFolderSecId(null);
              },
              className: "h-8 px-2 text-xs gap-1 mr-1 text-muted-foreground hover:text-foreground",
              title: "Go back",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Back" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => {
                setFolderSecId(null);
                setFolderSubId(null);
              },
              className: cn(
                "flex items-center gap-1.5 font-bold transition-colors hover:text-primary",
                !folderSecId ? "text-foreground" : "text-muted-foreground"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-4 w-4 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Library" })
              ]
            }
          ),
          currentFolderSec && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-semibold", children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setFolderSubId(null),
                className: cn(
                  "font-semibold transition-colors hover:text-primary truncate max-w-[140px] sm:max-w-[200px]",
                  !folderSubId ? "text-foreground font-bold" : "text-muted-foreground"
                ),
                children: currentFolderSec.name
              }
            )
          ] }),
          currentFolderSub && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-semibold", children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground truncate max-w-[140px] sm:max-w-[200px]", children: currentFolderSub.name })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 sm:w-48", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: folderSearch,
                onChange: (e) => setFolderSearch(e.target.value),
                placeholder: "Search library...",
                className: "h-8 pl-8 text-xs bg-muted/50 border-border rounded-lg"
              }
            ),
            folderSearch && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFolderSearch(""), className: "absolute right-2 top-2 text-muted-foreground hover:text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }) })
          ] }),
          !folderSecId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: addSection, className: "h-8 gap-1.5 text-xs font-semibold shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "New Folder" })
          ] }) : !folderSubId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "outline", onClick: () => currentFolderSec && addSubsection(currentFolderSec.id), className: "h-8 gap-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-3.5 w-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "New Sub-folder" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: () => currentFolderSec && addFileDirectly(currentFolderSec.id), className: "h-8 gap-1.5 text-xs font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Add File" })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: () => currentFolderSec && currentFolderSub && addFileDirectly(currentFolderSec.id, currentFolderSub.id), className: "h-8 gap-1.5 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Add File" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center p-0.5 bg-muted rounded-lg border border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setPdfViewMode("folder"),
                className: cn(
                  "flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md transition-all",
                  pdfViewMode === "folder" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                ),
                title: "Folder Explorer View",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-3.5 w-3.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:inline", children: "Folders" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setPdfViewMode("section"),
                className: cn(
                  "flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md transition-all",
                  pdfViewMode === "section" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                ),
                title: "Classic Section Sidebar View",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ListTree, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:inline", children: "Sections" })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex-1 overflow-y-auto p-4 sm:p-6",
          ...makeContextMenuTriggers((x, y) => {
            const items2 = !folderSecId ? [
              { label: "Create Folder", icon: FolderPlus, onClick: addSection },
              { label: "Add File (PDF / Image)", icon: FilePlus, onClick: () => addFileDirectly() },
              ...clipboardItem?.kind === "section" ? [{ label: `Paste "${clipboardItem.data.name}"`, icon: ClipboardPaste, onClick: () => pasteInto(), dividerBefore: true }] : []
            ] : !folderSubId && currentFolderSec ? [
              { label: "Create Folder", icon: FolderPlus, onClick: () => addSubsection(currentFolderSec.id) },
              { label: "Add File (PDF / Image)", icon: FilePlus, onClick: () => addFileDirectly(currentFolderSec.id) },
              ...clipboardItem && clipboardItem.kind !== "section" ? [{ label: `Paste "${clipboardItem.data.name}"`, icon: ClipboardPaste, onClick: () => pasteInto(currentFolderSec.id), dividerBefore: true }] : []
            ] : currentFolderSec && currentFolderSub ? [
              { label: "Add File (PDF / Image)", icon: FilePlus, onClick: () => addFileDirectly(currentFolderSec.id, currentFolderSub.id) },
              ...clipboardItem?.kind === "subsub" ? [{ label: `Paste "${clipboardItem.data.name}"`, icon: ClipboardPaste, onClick: () => pasteInto(currentFolderSec.id, currentFolderSub.id), dividerBefore: true }] : []
            ] : [];
            if (items2.length > 0) setCtxMenu({ x, y, title: "PDF Actions", items: items2 });
          }, false),
          children: folderSearch.trim() !== "" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4", children: [
              'Search Results for "',
              folderSearch,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: sections.flatMap((sec) => [
              ...sec.name.toLowerCase().includes(folderSearch.toLowerCase()) ? [{ type: "sec", item: sec, secId: sec.id, path: [sec.name] }] : [],
              ...sec.subsections?.flatMap((sub) => [
                ...sub.name.toLowerCase().includes(folderSearch.toLowerCase()) || sub.pdfName?.toLowerCase().includes(folderSearch.toLowerCase()) || sub.imageName?.toLowerCase().includes(folderSearch.toLowerCase()) ? [{ type: "sub", item: sub, secId: sec.id, subId: sub.id, path: [sec.name, sub.name], hasFile: !!(sub.pdfKey || sub.pdfUrl || sub.imageKey) }] : [],
                ...sub.subsubsections?.filter((ss) => ss.name.toLowerCase().includes(folderSearch.toLowerCase()) || ss.pdfName?.toLowerCase().includes(folderSearch.toLowerCase()) || ss.imageName?.toLowerCase().includes(folderSearch.toLowerCase())).map((ss) => ({ type: "ssub", item: ss, secId: sec.id, subId: sub.id, subSubId: ss.id, path: [sec.name, sub.name, ss.name], hasFile: true })) || []
              ]) || []
            ]).map((res, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                onClick: () => {
                  if (res.type === "sec") {
                    setFolderSecId(res.secId);
                    setFolderSubId(null);
                    setFolderSearch("");
                  } else if (res.type === "sub") {
                    if (res.hasFile) {
                      openLeafItem(res.secId, res.subId);
                    } else {
                      setFolderSecId(res.secId);
                      setFolderSubId(res.subId);
                      setFolderSearch("");
                    }
                  } else if (res.type === "ssub") {
                    openLeafItem(res.secId, res.subId, res.subSubId);
                  }
                },
                className: "p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 group-hover:scale-105 transition-transform", children: res.hasFile ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "h-5 w-5" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors", children: res.item.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground truncate mt-0.5", children: res.path.join(" / ") })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-primary font-semibold flex items-center justify-end gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: res.hasFile ? "Open PDF" : "Open Folder" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
                  ] })
                ]
              },
              idx
            )) })
          ] }) : !folderSecId ? (
            /* Level 1: Root Section Folders */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "h-4 w-4 text-primary" }),
                " Folders (",
                sections.length,
                ")"
              ] }) }),
              sections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20 border-2 border-dashed border-border rounded-2xl max-w-lg mx-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-12 w-12 mx-auto text-primary/30 mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground mb-1", children: "No folders yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Create your first section folder to organize your PDF notes and question papers." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: addSection, className: "gap-2 text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-4 w-4" }),
                  " Create Section Folder"
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: [
                sections.map((sec) => {
                  const totalSubs = sec.subsections?.length || 0;
                  const totalFiles = sec.subsections?.reduce((acc, sub) => acc + (sub.subsubsections?.length || (sub.pdfKey || sub.pdfUrl || sub.imageKey ? 1 : 0)), 0) || 0;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      onClick: () => setFolderSecId(sec.id),
                      ...makeContextMenuTriggers((x, y) => {
                        setCtxMenu({
                          x,
                          y,
                          title: sec.name,
                          items: [
                            { label: "Open Folder", icon: FolderOpen, onClick: () => setFolderSecId(sec.id) },
                            { label: "Add File", icon: FilePlus, onClick: () => addFileDirectly(sec.id) },
                            { label: "Add Sub-folder", icon: FolderPlus, onClick: () => addSubsection(sec.id) },
                            { label: "Rename", icon: Pencil, dividerBefore: true, onClick: () => {
                              setRenamingId(sec.id);
                              setRenameVal(sec.name);
                            } },
                            { label: "Copy", icon: Copy, onClick: () => setClipboardItem({ kind: "section", data: sec }) },
                            { label: "Delete", icon: Trash2, destructive: true, onClick: () => deleteSection(sec.id) }
                          ]
                        });
                      }),
                      className: "group relative p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between min-h-[140px]",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "h-6 w-6 fill-primary/20" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: FolderPlus, label: "Add Sub-folder", onClick: (e) => {
                              e.stopPropagation();
                              addSubsection(sec.id);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", onClick: (e) => {
                              e.stopPropagation();
                              setRenamingId(sec.id);
                              setRenameVal(sec.name);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", destructive: true, onClick: (e) => {
                              e.stopPropagation();
                              deleteSection(sec.id);
                            } })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          renamingId === sec.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              autoFocus: true,
                              value: renameVal,
                              onChange: (e) => setRenameVal(e.target.value),
                              onBlur: commitRename,
                              onKeyDown: (e) => e.key === "Enter" && commitRename(),
                              onClick: (e) => e.stopPropagation(),
                              className: "w-full text-sm font-bold bg-background border border-primary rounded px-2 py-1 outline-none text-foreground"
                            }
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-foreground group-hover:text-primary transition-colors truncate", children: sec.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 font-medium", children: [
                            totalSubs,
                            " ",
                            totalSubs === 1 ? "sub-folder" : "sub-folders",
                            " · ",
                            totalFiles,
                            " ",
                            totalFiles === 1 ? "file" : "files"
                          ] })
                        ] })
                      ]
                    },
                    sec.id
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: addSection,
                    className: "p-5 rounded-2xl border-2 border-dashed border-border/80 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary min-h-[140px] group",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-full bg-muted group-hover:bg-primary/10 group-hover:scale-110 transition-all", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold", children: "New Section Folder" })
                    ]
                  }
                )
              ] })
            ] })
          ) : !folderSubId ? (
            /* Level 2: Inside a Section -> Subsections & Files */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-4 w-4 text-primary" }),
                " Inside ",
                currentFolderSec?.name,
                " (",
                currentFolderSec?.subsections?.length || 0,
                ")"
              ] }) }),
              !currentFolderSec?.subsections || currentFolderSec.subsections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20 border-2 border-dashed border-border rounded-2xl max-w-lg mx-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-12 w-12 mx-auto text-primary/30 mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground mb-1", children: "Folder is empty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Add a sub-folder or upload files to this section." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => currentFolderSec && addSubsection(currentFolderSec.id), className: "gap-2 text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-4 w-4" }),
                  " Add Sub-folder"
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: [
                currentFolderSec.subsections.map((sub) => {
                  const isSubFolder = sub.subsubsections && sub.subsubsections.length > 0;
                  const hasFile = !!(sub.pdfKey || sub.pdfUrl || sub.imageKey);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      onClick: () => {
                        if (isSubFolder) {
                          setFolderSubId(sub.id);
                        } else if (hasFile) {
                          if (currentFolderSec) openLeafItem(currentFolderSec.id, sub.id);
                        } else {
                          setFolderSubId(sub.id);
                        }
                      },
                      ...makeContextMenuTriggers((x, y) => {
                        if (!currentFolderSec) return;
                        setCtxMenu({
                          x,
                          y,
                          title: sub.name,
                          items: [
                            { label: "Upload / Replace File", icon: Upload, onClick: () => setUploadTarget({ sectionId: currentFolderSec.id, subId: sub.id }) },
                            { label: "Add Sub-folder", icon: FolderPlus, onClick: () => addSubSubsection(currentFolderSec.id, sub.id) },
                            { label: "Rename", icon: Pencil, dividerBefore: true, onClick: () => {
                              setRenamingId(sub.id);
                              setRenameVal(sub.name);
                            } },
                            { label: "Copy", icon: Copy, onClick: () => setClipboardItem({ kind: "sub", data: sub }) },
                            { label: "Move", icon: FolderInput, onClick: () => setMoveTarget({ kind: "sub", sectionId: currentFolderSec.id, subId: sub.id, name: sub.name }) },
                            { label: "Delete", icon: Trash2, destructive: true, onClick: () => deleteSubsection(currentFolderSec.id, sub.id) }
                          ]
                        });
                      }),
                      className: "group relative p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between min-h-[140px]",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-inner", children: hasFile && !isSubFolder ? sub.fileType === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-6 w-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-6 w-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "h-6 w-6 fill-primary/20" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Upload, label: "Upload PDF / Image", onClick: (e) => {
                              e.stopPropagation();
                              if (currentFolderSec) setUploadTarget({ sectionId: currentFolderSec.id, subId: sub.id });
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: FilePlus, label: "Add Sub-folder", onClick: (e) => {
                              e.stopPropagation();
                              if (currentFolderSec) addSubSubsection(currentFolderSec.id, sub.id);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", onClick: (e) => {
                              e.stopPropagation();
                              setRenamingId(sub.id);
                              setRenameVal(sub.name);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", destructive: true, onClick: (e) => {
                              e.stopPropagation();
                              if (currentFolderSec) deleteSubsection(currentFolderSec.id, sub.id);
                            } })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          renamingId === sub.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              autoFocus: true,
                              value: renameVal,
                              onChange: (e) => setRenameVal(e.target.value),
                              onBlur: commitRename,
                              onKeyDown: (e) => e.key === "Enter" && commitRename(),
                              onClick: (e) => e.stopPropagation(),
                              className: "w-full text-sm font-bold bg-background border border-primary rounded px-2 py-1 outline-none text-foreground"
                            }
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-foreground group-hover:text-primary transition-colors truncate", children: sub.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 font-medium truncate", children: isSubFolder ? `${sub.subsubsections.length} sub-items inside` : hasFile ? sub.pdfName || sub.imageName || "Document loaded" : "Empty folder" })
                        ] })
                      ]
                    },
                    sub.id
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => currentFolderSec && addSubsection(currentFolderSec.id),
                    className: "p-5 rounded-2xl border-2 border-dashed border-border/80 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary min-h-[140px] group",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-full bg-muted group-hover:bg-primary/10 group-hover:scale-110 transition-all", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold", children: "New Sub-folder" })
                    ]
                  }
                )
              ] })
            ] })
          ) : (
            /* Level 3: Inside a Subsection -> Files */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-primary" }),
                " Files in ",
                currentFolderSub?.name,
                " (",
                currentFolderSub?.subsubsections?.length || 0,
                ")"
              ] }) }),
              !currentFolderSub?.subsubsections || currentFolderSub.subsubsections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20 border-2 border-dashed border-border rounded-2xl max-w-lg mx-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "h-12 w-12 mx-auto text-primary/30 mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground mb-1", children: "No files added yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Add or upload a PDF / Image to this folder." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => currentFolderSec && currentFolderSub && addSubSubsection(currentFolderSec.id, currentFolderSub.id), className: "gap-2 text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "h-4 w-4" }),
                  " Add File Item"
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: [
                currentFolderSub.subsubsections.map((ssub) => {
                  const hasFile = !!(ssub.pdfKey || ssub.pdfUrl || ssub.imageKey);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      onClick: () => currentFolderSec && currentFolderSub && openLeafItem(currentFolderSec.id, currentFolderSub.id, ssub.id),
                      ...makeContextMenuTriggers((x, y) => {
                        if (!currentFolderSec || !currentFolderSub) return;
                        setCtxMenu({
                          x,
                          y,
                          title: ssub.name,
                          items: [
                            { label: "Upload / Replace", icon: Upload, onClick: () => setUploadTarget({ sectionId: currentFolderSec.id, subId: currentFolderSub.id, subSubId: ssub.id }) },
                            { label: "Rename", icon: Pencil, dividerBefore: true, onClick: () => {
                              setRenamingId(ssub.id);
                              setRenameVal(ssub.name);
                            } },
                            { label: "Copy", icon: Copy, onClick: () => setClipboardItem({ kind: "subsub", data: ssub }) },
                            { label: "Move", icon: FolderInput, onClick: () => setMoveTarget({ kind: "subsub", sectionId: currentFolderSec.id, subId: currentFolderSub.id, subSubId: ssub.id, name: ssub.name }) },
                            { label: "Delete", icon: Trash2, destructive: true, onClick: () => deleteSubSubsection(currentFolderSec.id, currentFolderSub.id, ssub.id) }
                          ]
                        });
                      }),
                      className: "group relative p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between min-h-[140px]",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-inner", children: ssub.fileType === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-6 w-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-6 w-6" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Upload, label: "Upload / Replace", onClick: (e) => {
                              e.stopPropagation();
                              if (currentFolderSec && currentFolderSub) setUploadTarget({ sectionId: currentFolderSec.id, subId: currentFolderSub.id, subSubId: ssub.id });
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", onClick: (e) => {
                              e.stopPropagation();
                              setRenamingId(ssub.id);
                              setRenameVal(ssub.name);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", destructive: true, onClick: (e) => {
                              e.stopPropagation();
                              if (currentFolderSec && currentFolderSub) deleteSubSubsection(currentFolderSec.id, currentFolderSub.id, ssub.id);
                            } })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          renamingId === ssub.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              autoFocus: true,
                              value: renameVal,
                              onChange: (e) => setRenameVal(e.target.value),
                              onBlur: commitRename,
                              onKeyDown: (e) => e.key === "Enter" && commitRename(),
                              onClick: (e) => e.stopPropagation(),
                              className: "w-full text-sm font-bold bg-background border border-primary rounded px-2 py-1 outline-none text-foreground"
                            }
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-foreground group-hover:text-primary transition-colors truncate", children: ssub.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 font-medium truncate", children: ssub.pdfName || ssub.imageName || (hasFile ? "Document ready" : "Empty (click to upload)") })
                        ] })
                      ]
                    },
                    ssub.id
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => currentFolderSec && currentFolderSub && addSubSubsection(currentFolderSec.id, currentFolderSub.id),
                    className: "p-5 rounded-2xl border-2 border-dashed border-border/80 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary min-h-[140px] group",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-full bg-muted group-hover:bg-primary/10 group-hover:scale-110 transition-all", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold", children: "Add File Item" })
                    ]
                  }
                )
              ] })
            ] })
          )
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      className: "flex h-full overflow-hidden bg-background",
      children: [
        pdfViewMode === "folder" && !activeLeafId ? renderFolderExplorer() : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          pdfViewMode === "section" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "w-full md:w-56 shrink-0 border-r border-border flex-col bg-sidebar overflow-hidden",
                showMobileSidebar ? "flex fixed inset-0 z-[200] bg-background/95 backdrop-blur-xl md:relative md:z-auto md:bg-sidebar" : "hidden md:flex"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2.5 border-b border-border shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground uppercase tracking-wide", children: "Sections" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        onClick: () => setPdfViewMode("folder"),
                        className: "h-6 w-6 flex items-center justify-center rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors",
                        title: "Switch to Folder View",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-3.5 w-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        onClick: addSection,
                        className: "h-6 w-6 flex items-center justify-center rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors",
                        title: "New section",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-3.5 w-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        onClick: () => setShowMobileSidebar(false),
                        className: "md:hidden h-6 w-6 rounded hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(ReorderGroup, { as: "div", axis: "y", values: sections, onReorder: setSections, className: "flex-1 overflow-y-auto py-1 space-y-0.5", children: [
                  sections.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-4 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "No sections yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        onClick: addSection,
                        className: "text-xs text-primary hover:underline",
                        children: "+ Create section"
                      }
                    )
                  ] }),
                  sections.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(ReorderItem, { as: "div", value: sec, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: `group flex items-center gap-1 px-2 py-1.5 cursor-pointer transition-colors ${activeItemId === sec.id ? "bg-muted" : "hover:bg-muted/50"}`,
                        onClick: () => setActiveItemId(sec.id),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              onClick: () => toggleSection(sec.id),
                              className: "text-muted-foreground hover:text-foreground transition-colors shrink-0",
                              children: sec.expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
                            }
                          ),
                          renamingId === sec.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              autoFocus: true,
                              value: renameVal,
                              onChange: (e) => setRenameVal(e.target.value),
                              onBlur: commitRename,
                              onKeyDown: (e) => e.key === "Enter" && commitRename(),
                              className: "flex-1 text-xs bg-background border border-primary/50 rounded px-1 py-0.5 text-foreground outline-none min-w-0"
                            }
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-xs font-semibold text-foreground truncate", children: sec.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: FilePlus, label: "Add Subsection", shortcut: "N", onClick: (e) => {
                              e.stopPropagation();
                              addSubsection(sec.id);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", shortcut: "F2", onClick: (e) => {
                              e.stopPropagation();
                              setRenamingId(sec.id);
                              setRenameVal(sec.name);
                            } }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", shortcut: "Del", destructive: true, onClick: (e) => {
                              e.stopPropagation();
                              deleteSection(sec.id);
                            } })
                          ] })
                        ]
                      }
                    ),
                    sec.expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onPointerDown: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderGroup, { as: "div", axis: "y", values: sec.subsections, onReorder: (newSubs) => setSections((prev) => prev.map((s) => s.id === sec.id ? { ...s, subsections: newSubs } : s)), className: "space-y-0.5 mt-0.5", children: sec.subsections.map((sub) => /* @__PURE__ */ jsxRuntimeExports.jsxs(ReorderItem, { as: "div", value: sub, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: `group flex items-center gap-1 pl-5 pr-2 py-1.5 cursor-pointer transition-colors
                            ${activeLeafId === sub.id && !sub.subsubsections.length ? "bg-primary/15 border-l-2 border-primary" : activeItemId === sub.id ? "bg-muted/70" : "hover:bg-muted/50"}`,
                          onClick: async () => {
                            setActiveItemId(sub.id);
                            if (sub.fileType === "image" && sub.imageKey) {
                              const buf = await readMediaAsArrayBuffer(sub.imageKey);
                              if (buf) {
                                const blob = new Blob([buf]);
                                if (activeImageUrl)
                                  URL.revokeObjectURL(activeImageUrl);
                                setActiveImageUrl(URL.createObjectURL(blob));
                                setPdfDoc(null);
                                setActiveLeafId(sub.id);
                              }
                            } else if (sub.pdfKey || sub.pdfUrl) {
                              setActiveImageUrl(null);
                              loadLeafPdf(sub.id, sub.pdfKey, sub.pdfUrl);
                            } else {
                              setActiveLeafId(sub.id);
                            }
                            setShowMobileSidebar(false);
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                onClick: (e) => {
                                  e.stopPropagation();
                                  toggleSubsection(sec.id, sub.id);
                                },
                                className: "text-muted-foreground hover:text-foreground transition-colors shrink-0",
                                children: sub.subsubsections.length > 0 ? sub.expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-2.5 w-2.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-2.5 w-2.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-muted-foreground/40" })
                              }
                            ),
                            renamingId === sub.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                autoFocus: true,
                                value: renameVal,
                                onChange: (e) => setRenameVal(e.target.value),
                                onBlur: commitRename,
                                onKeyDown: (e) => e.key === "Enter" && commitRename(),
                                onClick: (e) => e.stopPropagation(),
                                className: "flex-1 text-xs bg-background border border-primary/50 rounded px-1 py-0.5 text-foreground outline-none min-w-0"
                              }
                            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: `text-xs truncate font-medium ${activeLeafId === sub.id ? "text-primary" : "text-foreground"}`,
                                  children: sub.name
                                }
                              ),
                              (sub.pdfName || sub.imageName) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[9px] text-muted-foreground truncate", children: [
                                sub.fileType === "image" ? "🖼 " : "",
                                sub.imageName || sub.pdfName
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Upload, label: "Upload / Add", onClick: (e) => {
                                e.stopPropagation();
                                setUploadTarget({ sectionId: sec.id, subId: sub.id });
                              } }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: FilePlus, label: "Add Sub-subsection", shortcut: "N", onClick: (e) => {
                                e.stopPropagation();
                                addSubSubsection(sec.id, sub.id);
                              } }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", shortcut: "F2", onClick: (e) => {
                                e.stopPropagation();
                                setRenamingId(sub.id);
                                setRenameVal(sub.name);
                              } }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", shortcut: "Del", destructive: true, onClick: (e) => {
                                e.stopPropagation();
                                deleteSubsection(sec.id, sub.id);
                              } })
                            ] })
                          ]
                        }
                      ),
                      sub.expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onPointerDown: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderGroup, { as: "div", axis: "y", values: sub.subsubsections, onReorder: (newSubSubs) => setSections((prev) => prev.map((s) => s.id === sec.id ? { ...s, subsections: s.subsections.map((su) => su.id === sub.id ? { ...su, subsubsections: newSubSubs } : su) } : s)), className: "space-y-0.5 mt-0.5", children: sub.subsubsections.map((ssub) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderItem, { as: "div", value: ssub, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: `group flex items-center gap-1 pl-9 pr-2 py-1.5 cursor-pointer transition-colors
                              ${activeLeafId === ssub.id ? "bg-primary/15 border-l-2 border-primary" : activeItemId === ssub.id ? "bg-muted/70" : "hover:bg-muted/50"}`,
                          onClick: async () => {
                            setActiveItemId(ssub.id);
                            if (ssub.fileType === "image" && ssub.imageKey) {
                              const buf = await readMediaAsArrayBuffer(ssub.imageKey);
                              if (buf) {
                                const blob = new Blob([buf]);
                                if (activeImageUrl)
                                  URL.revokeObjectURL(activeImageUrl);
                                setActiveImageUrl(URL.createObjectURL(blob));
                                setPdfDoc(null);
                                setActiveLeafId(ssub.id);
                              }
                            } else {
                              setActiveImageUrl(null);
                              loadLeafPdf(ssub.id, ssub.pdfKey, ssub.pdfUrl);
                            }
                            setShowMobileSidebar(false);
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-1 rounded-full bg-muted-foreground/30 shrink-0" }),
                            renamingId === ssub.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                autoFocus: true,
                                value: renameVal,
                                onChange: (e) => setRenameVal(e.target.value),
                                onBlur: commitRename,
                                onKeyDown: (e) => e.key === "Enter" && commitRename(),
                                onClick: (e) => e.stopPropagation(),
                                className: "flex-1 text-xs bg-background border border-primary/50 rounded px-1 py-0.5 text-foreground outline-none min-w-0"
                              }
                            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: `text-[11px] truncate ${activeLeafId === ssub.id ? "text-primary font-medium" : "text-muted-foreground"}`,
                                  children: ssub.name
                                }
                              ),
                              (ssub.pdfName || ssub.imageName) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[9px] text-muted-foreground/70 truncate", children: [
                                ssub.fileType === "image" ? "🖼 " : "",
                                ssub.imageName || ssub.pdfName
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Upload, label: "Upload / Add", onClick: (e) => {
                                e.stopPropagation();
                                setUploadTarget({ sectionId: sec.id, subId: sub.id, subSubId: ssub.id });
                              } }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", shortcut: "F2", onClick: (e) => {
                                e.stopPropagation();
                                setRenamingId(ssub.id);
                                setRenameVal(ssub.name);
                              } }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", shortcut: "Del", destructive: true, onClick: (e) => {
                                e.stopPropagation();
                                deleteSubSubsection(sec.id, sub.id, ssub.id);
                              } })
                            ] })
                          ]
                        },
                        ssub.id
                      ) }, ssub.id)) }) }),
                      sub.expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          onClick: () => addSubSubsection(sec.id, sub.id),
                          className: "flex items-center gap-1 pl-9 pr-2 py-1 text-[10px] text-muted-foreground hover:text-primary transition-colors w-full",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "h-2.5 w-2.5" }),
                            "+ Add sub-subsection"
                          ]
                        }
                      )
                    ] }, sub.id)) }) }),
                    sec.expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        onClick: () => addSubsection(sec.id),
                        className: "flex items-center gap-1 pl-5 pr-2 py-1 text-[10px] text-muted-foreground hover:text-primary transition-colors w-full",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "h-2.5 w-2.5" }),
                          "+ Add subsection"
                        ]
                      }
                    )
                  ] }, sec.id))
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col overflow-hidden min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: ".pdf",
                className: "hidden",
                onChange: async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const buf = await file.arrayBuffer();
                  await loadPdfFromBuffer(buf);
                  e.target.value = "";
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: sectionFileInputRef,
                type: "file",
                accept: ".pdf",
                className: "hidden",
                onChange: handleSectionFileUpload
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: sectionImageInputRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handleSectionImageUpload
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 border-b border-border bg-card/80 backdrop-blur-sm flex-shrink-0 flex-wrap", children: [
              pdfViewMode === "folder" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "h-7 gap-1.5 text-xs shrink-0 bg-primary/10 hover:bg-primary/20 text-primary border-primary/20 font-semibold",
                  onClick: () => {
                    setActiveLeafId(null);
                    setPdfDoc(null);
                    setActiveImageUrl(null);
                  },
                  title: "Back to Folders",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3 w-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Back to Folders" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => setPdfViewMode(pdfViewMode === "folder" ? "section" : "folder"),
                  className: "h-7 px-2 flex items-center gap-1 rounded-md border border-border bg-muted/60 text-xs font-semibold text-muted-foreground hover:text-foreground transition-all shrink-0",
                  title: "Switch layout mode",
                  children: [
                    pdfViewMode === "folder" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ListTree, { className: "h-3 w-3 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-3 w-3 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: pdfViewMode === "folder" ? "Sidebar Mode" : "Folder Mode" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: cn("h-7 gap-1.5 text-xs shrink-0 transition-all", isCropMode ? "bg-primary text-primary-foreground border-primary" : "hover:bg-primary/10"),
                  onClick: () => {
                    setIsCropMode(!isCropMode);
                    setCrops([]);
                  },
                  disabled: !pdfDoc,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "h-3 w-3" }),
                    isCropMode ? "Exit Crop" : "Add Ques to Saves"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "h-7 gap-1.5 text-xs shrink-0",
                  onClick: () => fileInputRef.current?.click(),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3 w-3" }),
                    activeLeafId ? "Preview" : "Open PDF"
                  ]
                }
              ),
              pdfDoc && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: () => setPageNum((p) => Math.max(1, p - 1)),
                      disabled: pageNum <= 1,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground tabular-nums px-1 min-w-[48px] text-center", children: [
                    pageNum,
                    "/",
                    numPages
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: () => setPageNum((p) => Math.min(numPages, p + 1)),
                      disabled: pageNum >= numPages,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: () => setScale((s) => Math.max(0.3, s - 0.2)),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomOut, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground tabular-nums w-10 text-center", children: [
                    Math.round(scale * 100),
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: () => setScale((s) => Math.min(4, s + 0.2)),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5 flex-wrap shrink-0", children: TOOLS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    title: t.label,
                    onClick: () => setTool(t.id),
                    className: `h-7 w-7 flex items-center justify-center rounded transition-all
                      ${tool === t.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`,
                    children: t.icon
                  },
                  t.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex items-center gap-0.5 flex-wrap",
                    style: { maxWidth: 160 },
                    children: COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        className: `w-4 h-4 rounded-full transition-all flex-shrink-0 ${color === c ? "ring-2 ring-primary ring-offset-1 scale-125" : "hover:scale-110"}`,
                        style: {
                          backgroundColor: c,
                          border: c === "#FFFFFF" ? "1px solid hsl(var(--border))" : "none"
                        },
                        onClick: () => setColor(c)
                      },
                      c
                    ))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "Size" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "range",
                      min: 1,
                      max: 30,
                      value: strokeWidth,
                      onChange: (e) => setStrokeWidth(Number(e.target.value)),
                      className: "w-20 accent-primary h-1.5"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground w-5 tabular-nums", children: strokeWidth })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: undo,
                      disabled: undoIdx === 0,
                      title: "Undo",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Undo2, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: redo,
                      disabled: undoIdx >= undoStack.length - 1,
                      title: "Redo",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Redo2, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7 text-destructive hover:text-destructive",
                      onClick: () => pushState([]),
                      title: "Clear",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 gap-1 text-xs",
                      onClick: handleExport,
                      title: "Export",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                        "Export"
                      ]
                    }
                  )
                ] }),
                isCropMode && crops.length > 0 && pendingCrops.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-bold text-primary animate-pulse", children: [
                    crops.length,
                    " Selected"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "h-7 px-3 text-[10px] font-bold gap-1.5", onClick: () => setShowSourcePicker(true), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3 w-3" }),
                    " Save to Library"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto bg-muted/30 flex items-start justify-center p-6", children: activeImageUrl ? (
              /* ── Image viewer with annotation canvas overlay ── */
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative shadow-2xl",
                  style: { cursor: cursorStyle },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: activeImageUrl,
                        alt: "Uploaded",
                        className: "block max-w-full",
                        onLoad: (e) => {
                          const img = e.currentTarget;
                          if (drawCanvasRef.current) {
                            drawCanvasRef.current.width = img.naturalWidth;
                            drawCanvasRef.current.height = img.naturalHeight;
                            drawCanvasRef.current.style.width = `${img.offsetWidth}px`;
                            drawCanvasRef.current.style.height = `${img.offsetHeight}px`;
                          }
                        },
                        style: { display: "block" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "canvas",
                      {
                        ref: drawCanvasRef,
                        className: "absolute inset-0 w-full h-full",
                        onMouseDown,
                        onMouseMove,
                        onMouseUp,
                        onMouseLeave: onMouseUp
                      }
                    )
                  ]
                }
              )
            ) : !pdfDoc ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center min-h-[300px] w-full max-w-md mt-10 text-center", children: activeLeafId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "border-2 border-dashed border-border rounded-2xl p-14 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all w-full",
                onClick: () => {
                  const leaf = findLeaf(activeLeafId);
                  if (leaf) {
                    if (leaf.type === "sub") {
                      setUploadTarget({
                        sectionId: leaf.sectionId,
                        subId: leaf.subId
                      });
                    } else {
                      setUploadTarget({
                        sectionId: leaf.sectionId,
                        subId: leaf.subId,
                        subSubId: leaf.subSubId
                      });
                    }
                  }
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-10 w-10 mx-auto mb-3 text-primary/40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-1", children: "Load PDF or Image for this item" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Click to upload a file or enter a URL" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-2 border-dashed border-border rounded-2xl p-14 w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-10 w-10 mx-auto mb-3 text-primary/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-1", children: "Select an item to view its PDF or image" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Create sections → subsections → sub-subsections in the left panel, then load PDFs or images." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "Or use",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: '"Open PDF"' }),
                " ",
                "in the toolbar to preview any PDF directly."
              ] })
            ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative shadow-2xl",
                style: { cursor: cursorStyle },
                ref: cropContainerRef,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: pdfCanvasRef, className: "block" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "canvas",
                    {
                      ref: drawCanvasRef,
                      className: "absolute inset-0",
                      onMouseDown,
                      onMouseMove,
                      onMouseUp,
                      onMouseLeave: onMouseUp
                    }
                  ),
                  isCropMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 z-40 bg-black/20 cursor-crosshair touch-none",
                      onPointerDown: onCropPointerDown,
                      onPointerMove: onCropPointerMove,
                      onPointerUp: onCropPointerUp,
                      children: crops.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(CropBox, { crop: c, active: activeCropId === c.id, containerRef: cropContainerRef, onUpdate: (u) => setCrops((prev) => prev.map((item) => item.id === c.id ? { ...item, ...u } : item)), onDelete: () => setCrops((p) => p.filter((x) => x.id !== c.id)) }, c.id))
                    }
                  ),
                  capturingAnswerFor && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 z-40 bg-black/20 cursor-crosshair touch-none",
                      onPointerDown: onAnswerCropPointerDown,
                      onPointerMove: onAnswerCropPointerMove,
                      onPointerUp: onAnswerCropPointerUp,
                      children: answerCrop && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CropBox,
                        {
                          crop: answerCrop,
                          active: true,
                          containerRef: cropContainerRef,
                          label: "Answer Crop",
                          onUpdate: (u) => setAnswerCrop((prev) => prev ? { ...prev, ...u } : prev),
                          onDelete: () => setAnswerCrop(null),
                          onConfirm: confirmAnswerCrop
                        }
                      )
                    }
                  ),
                  textInput && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute",
                      style: {
                        left: `${textInput.x / (drawCanvasRef.current?.width || 1) * 100}%`,
                        top: `${textInput.y / (drawCanvasRef.current?.height || 1) * 100}%`
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 bg-card border border-border rounded-lg p-1 shadow-lg", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            autoFocus: true,
                            value: textInput.value,
                            onChange: (e) => setTextInput(
                              (prev) => prev ? { ...prev, value: e.target.value } : prev
                            ),
                            onKeyDown: (e) => {
                              if (e.key === "Enter") commitText();
                              if (e.key === "Escape") setTextInput(null);
                            },
                            className: "bg-transparent text-foreground outline-none text-sm px-1 min-w-[100px]",
                            placeholder: "Type here…",
                            style: { color, fontSize: 13 + strokeWidth * 1.2 }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            onClick: commitText,
                            className: "p-1 hover:text-green-500 text-muted-foreground transition-colors",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "✓" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            onClick: () => setTextInput(null),
                            className: "p-1 hover:text-destructive text-muted-foreground transition-colors",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                          }
                        )
                      ] })
                    }
                  )
                ]
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: uploadTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
          UploadModal,
          {
            onFile: () => sectionFileInputRef.current?.click(),
            onImage: () => sectionImageInputRef.current?.click(),
            onUrl: handleUrlLoad,
            onClose: () => setUploadTarget(null)
          }
        ) }),
        capturingAnswerFor && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-4 py-2 rounded-full text-sm font-bold shadow-xl flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Draw and adjust the answer crop" }),
          answerCrop && answerCrop.w > 0.01 && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "h-6 px-3 text-xs bg-green-500 hover:bg-green-600 text-white rounded-full ml-1", onClick: confirmAnswerCrop, children: "Done" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setCapturingAnswerFor(null);
            setAnswerCrop(null);
          }, className: "p-1 hover:bg-white/20 rounded-full transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showSourcePicker && /* @__PURE__ */ jsxRuntimeExports.jsx(SourcePicker, { onConfirm: prepareCropsForEditing, onClose: () => setShowSourcePicker(false) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: pendingCrops.length > 0 && !capturingAnswerFor && /* @__PURE__ */ jsxRuntimeExports.jsx(
          MultiCropEditor,
          {
            crops: pendingCrops,
            onSave: () => handleImportAll(pendingCrops),
            onClose: () => setPendingCrops([]),
            onUpdateCrop: (id, up) => setPendingCrops((p) => p.map((c) => c.id === id ? { ...c, ...up } : c)),
            onCaptureAnswer: (id) => setCapturingAnswerFor(id)
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingContextMenu, { menu: ctxMenu, onClose: () => setCtxMenu(null) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DestinationPickerModal,
          {
            open: !!moveTarget,
            title: "Move to Folder",
            itemName: moveTarget?.name ?? "",
            destinations: pdfMoveDestinations,
            onClose: () => setMoveTarget(null),
            onSelect: executePdfMove
          }
        )
      ]
    }
  );
}
export {
  PDFPage as default
};
