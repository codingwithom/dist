import { d as useAppContext, j as jsxRuntimeExports } from "./index-BOULlPxO.js";
import { b as reactExports } from "./vendor-charts-CW5CsxqW.js";
import { W as WebGLRenderer, S as Scene, P as PerspectiveCamera, A as AmbientLight, D as DirectionalLight } from "./three.module-DyhZ3SHm.js";
import { O as OrbitControls } from "./OrbitControls-kgZtiHxh.js";
import { T as TriangleAlert } from "./ToolsLabDashboard-DfGRpqUA.js";
function ThreeCanvas({
  className = "h-[440px] w-full",
  cameraPosition = [0, 2.2, 6],
  fov = 42,
  buildScene,
  deps = [],
  onAnimate,
  autoRotate = false,
  canvasRefOut
}) {
  const containerRef = reactExports.useRef(null);
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const [webglError, setWebglError] = reactExports.useState(null);
  const animateRef = reactExports.useRef(onAnimate);
  animateRef.current = onAnimate;
  reactExports.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let renderer;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
        // enables screenshot export
        powerPreference: "high-performance"
      });
    } catch {
      setWebglError("WebGL is unavailable on this browser/device. Try enabling hardware acceleration.");
      return;
    }
    setWebglError(null);
    const width = Math.max(200, container.clientWidth || 640);
    const height = Math.max(200, container.clientHeight || 420);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(isDark ? 463645 : 15857918, 1);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    if (canvasRefOut) canvasRefOut.current = renderer.domElement;
    const scene = new Scene();
    const camera = new PerspectiveCamera(fov, width / height, 0.1, 200);
    camera.position.set(cameraPosition[0], cameraPosition[1], cameraPosition[2]);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.2;
    scene.add(new AmbientLight(isDark ? 14412542 : 16777215, isDark ? 0.85 : 1.05));
    const keyLight = new DirectionalLight(16777215, 1.45);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);
    const fillLight = new DirectionalLight(isDark ? 3718648 : 12248829, 0.65);
    fillLight.position.set(-6, -3, -5);
    scene.add(fillLight);
    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };
    const ctx = { scene, camera, renderer, controls, isDark, track };
    const customCleanup = buildScene(ctx);
    let raf = 0;
    let last = performance.now();
    const start = last;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      if (animateRef.current) animateRef.current(dt, (now - start) / 1e3, ctx);
      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w < 10 || h < 10) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (typeof customCleanup === "function") customCleanup();
      controls.dispose();
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
        }
      });
      scene.traverse((obj) => {
        const mesh = obj;
        if (mesh.geometry) {
          try {
            mesh.geometry.dispose();
          } catch {
          }
        }
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            try {
              m.dispose();
            } catch {
            }
          });
        }
      });
      renderer.dispose();
      if (canvasRefOut) canvasRefOut.current = null;
    };
  }, [isDark, ...deps]);
  if (webglError) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${className} flex flex-col items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-center gap-3`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8 text-amber-500" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: webglError }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-md", children: "All numerical calculations and 2D controls remain functional. Use a WebGL-capable browser to view the interactive 3D scene." })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: containerRef,
      className: `${className} relative rounded-2xl overflow-hidden border border-border/80 bg-muted/20 touch-none select-none`
    }
  );
}
export {
  ThreeCanvas as T
};
