import { j as jsxRuntimeExports, s as cn, X, r as Check, B as Button } from "./index-QT2sRVcg.js";
import { b as reactExports, d as reactDomExports, c as React } from "./vendor-charts-B5yj8cA-.js";
import { F as FolderOpen } from "./folder-open-CX8IoCwS.js";
import { F as Folder } from "./folder-zhnfmoBO.js";
const LONG_PRESS_MS = 2e3;
const MOVE_CANCEL_PX = 10;
function makeContextMenuTriggers(onOpen, stopPropagation = true) {
  let timer = null;
  let startX = 0;
  let startY = 0;
  const clear = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  };
  return {
    onContextMenu: (e) => {
      e.preventDefault();
      if (stopPropagation) e.stopPropagation();
      onOpen(e.clientX, e.clientY);
    },
    onTouchStart: (e) => {
      if (e.touches.length !== 1) return;
      if (stopPropagation) e.stopPropagation();
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      clear();
      timer = setTimeout(() => {
        timer = null;
        try {
          if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
            navigator.vibrate(25);
          }
        } catch {
        }
        onOpen(startX, startY);
      }, LONG_PRESS_MS);
    },
    onTouchMove: (e) => {
      if (timer === null || e.touches.length !== 1) return;
      const touch = e.touches[0];
      if (Math.hypot(touch.clientX - startX, touch.clientY - startY) > MOVE_CANCEL_PX) {
        clear();
      }
    },
    onTouchEnd: clear,
    onTouchCancel: clear
  };
}
function FloatingContextMenu({ menu, onClose }) {
  const ref = reactExports.useRef(null);
  const [pos, setPos] = reactExports.useState({ left: 0, top: 0 });
  reactExports.useLayoutEffect(() => {
    if (!menu) return;
    const el = ref.current;
    const mw = el?.offsetWidth ?? 210;
    const mh = el?.offsetHeight ?? 200;
    const pad = 10;
    const left = Math.min(Math.max(pad, menu.x), window.innerWidth - mw - pad);
    const top = Math.min(Math.max(pad, menu.y), window.innerHeight - mh - pad);
    setPos({ left, top });
  }, [menu]);
  reactExports.useEffect(() => {
    if (!menu) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const onScroll = () => onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [menu, onClose]);
  if (!menu) return null;
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref,
        style: { left: pos.left, top: pos.top },
        onClick: (e) => e.stopPropagation(),
        onContextMenu: (e) => e.preventDefault(),
        className: "fixed z-[9999] min-w-[205px] rounded-xl bg-popover/95 backdrop-blur-md border border-border shadow-2xl p-1.5 text-popover-foreground animate-in fade-in zoom-in-95 duration-100 select-none",
        children: [
          menu.title && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2.5 py-1.5 text-[11px] font-bold text-muted-foreground uppercase tracking-wider truncate border-b border-border/60 mb-1", children: menu.title }),
          menu.items.map((item, idx) => {
            const Icon = item.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
              item.dividerBefore && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border/60 my-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  disabled: item.disabled,
                  onClick: () => {
                    if (item.disabled) return;
                    onClose();
                    item.onClick();
                  },
                  className: cn(
                    "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer",
                    item.destructive ? "text-red-500 hover:bg-red-500/10" : "text-foreground hover:bg-accent",
                    item.disabled && "opacity-40 cursor-not-allowed hover:bg-transparent"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: item.label })
                  ]
                }
              )
            ] }, `${item.label}-${idx}`);
          })
        ]
      }
    ),
    document.body
  );
}
function DestinationPickerModal({
  open,
  title,
  itemName,
  destinations,
  onClose,
  onSelect
}) {
  const [selectedId, setSelectedId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (open) setSelectedId(destinations[0]?.id ?? null);
  }, [open, destinations]);
  if (!open) return null;
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4",
        onClick: onClose,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            onClick: (e) => e.stopPropagation(),
            className: "w-full max-w-md rounded-2xl bg-card border border-border shadow-2xl overflow-hidden flex flex-col max-h-[80vh]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border/70", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-foreground truncate", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: [
                    "Moving: ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: itemName })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: onClose,
                    className: "p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-3 space-y-1", children: destinations.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-8", children: "No other folders available. Create a folder first." }) : destinations.map((dest) => {
                const active = selectedId === dest.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedId(dest.id),
                    style: { paddingLeft: `${12 + (dest.depth ?? 0) * 18}px` },
                    className: cn(
                      "w-full flex items-center gap-2.5 pr-3 py-2.5 rounded-xl text-left text-sm transition-all cursor-pointer border",
                      active ? "bg-primary/10 border-primary/40 text-primary font-semibold" : "border-transparent hover:bg-muted text-foreground"
                    ),
                    children: [
                      active ? /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-4 w-4 shrink-0 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate", children: dest.label }),
                        dest.subLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate font-normal", children: dest.subLabel })
                      ] }),
                      active && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 shrink-0 text-primary" })
                    ]
                  },
                  dest.id
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 px-5 py-3.5 border-t border-border/70 bg-muted/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", onClick: onClose, className: "rounded-xl text-xs", children: "Cancel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    disabled: !selectedId,
                    onClick: () => {
                      if (selectedId) onSelect(selectedId);
                      onClose();
                    },
                    className: "rounded-xl text-xs font-semibold",
                    children: "Move Here"
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    document.body
  );
}
export {
  DestinationPickerModal as D,
  FloatingContextMenu as F,
  makeContextMenuTriggers as m
};
