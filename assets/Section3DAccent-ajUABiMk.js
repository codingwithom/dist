import { j as jsxRuntimeExports } from "./index-GQEXMc7t.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { W as WebGLRenderer, S as Scene, P as PerspectiveCamera, A as AmbientLight, D as DirectionalLight, G as Group, i as ConeGeometry, d as MeshStandardMaterial, c as Mesh, T as TorusGeometry, j as OctahedronGeometry } from "./three.module-BCPhYjFQ.js";
import { g as gsapWithCSS } from "./index-DuE_I50E.js";
function Section3DAccent({
  variant = "calendar",
  size = 44,
  className = ""
}) {
  const mountRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let renderer = null;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 4.2;
    scene.add(new AmbientLight(14742270, 1.4));
    const key = new DirectionalLight(16777215, 2.2);
    key.position.set(3, 4, 4);
    scene.add(key);
    const group = new Group();
    scene.add(group);
    const geos = [];
    const mats = [];
    if (variant === "video") {
      const prismGeo = new ConeGeometry(0.95, 1.65, 3);
      const prismMat = new MeshStandardMaterial({
        color: 3718648,
        emissive: 165063,
        emissiveIntensity: 0.45,
        roughness: 0.18,
        metalness: 0.45,
        flatShading: true
      });
      geos.push(prismGeo);
      mats.push(prismMat);
      const prism = new Mesh(prismGeo, prismMat);
      prism.rotation.z = -Math.PI / 2;
      group.add(prism);
      const ringGeo = new TorusGeometry(1.38, 0.055, 12, 48);
      const ringMat = new MeshStandardMaterial({
        color: 8246268,
        emissive: 959977,
        emissiveIntensity: 0.55,
        metalness: 0.7,
        roughness: 0.2
      });
      geos.push(ringGeo);
      mats.push(ringMat);
      const ring = new Mesh(ringGeo, ringMat);
      group.add(ring);
    } else {
      const gemGeo = new OctahedronGeometry(0.95, 0);
      const gemMat = new MeshStandardMaterial({
        color: 3718648,
        emissive: 165063,
        emissiveIntensity: 0.4,
        roughness: 0.18,
        metalness: 0.35,
        flatShading: true
      });
      geos.push(gemGeo);
      mats.push(gemMat);
      group.add(new Mesh(gemGeo, gemMat));
      const ringGeo = new TorusGeometry(1.32, 0.06, 12, 48);
      const ringMat = new MeshStandardMaterial({
        color: 959977,
        emissive: 3718648,
        emissiveIntensity: 0.5,
        metalness: 0.65,
        roughness: 0.2
      });
      geos.push(ringGeo);
      mats.push(ringMat);
      const ring = new Mesh(ringGeo, ringMat);
      ring.rotation.x = 1.1;
      group.add(ring);
    }
    const onEnter = () => {
      gsapWithCSS.to(group.scale, { x: 1.18, y: 1.18, z: 1.18, duration: 0.3, ease: "back.out(2)" });
    };
    const onLeave = () => {
      gsapWithCSS.to(group.scale, { x: 1, y: 1, z: 1, duration: 0.35, ease: "power2.out" });
    };
    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointerleave", onLeave);
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      group.rotation.y += 0.018;
      group.rotation.x += 6e-3;
      renderer?.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointerleave", onLeave);
      gsapWithCSS.killTweensOf(group.scale);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, size]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: mountRef,
      className,
      style: { width: size, height: size, flexShrink: 0 },
      "aria-hidden": "true"
    }
  );
}
export {
  Section3DAccent as S
};
