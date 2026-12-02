import {
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  WireframeGeometry,
} from "three";

export function mountHeroScene(container) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  container.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 30);
  camera.position.z = 7.8;
  const shape = new IcosahedronGeometry(1.95, 2);
  const geometry = new WireframeGeometry(shape);
  shape.dispose();
  const material = new LineBasicMaterial({ color: 0xa0a0a0, transparent: true, opacity: 0.34 });
  const sphere = new LineSegments(geometry, material);
  sphere.rotation.set(0.2, 0.3, 0.1);
  scene.add(sphere);

  const visual = container.parentElement;
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;
  let lastTime;
  let rotation = 0.3;
  let isVisible = false;

  function render(time) {
    const elapsed = lastTime === undefined ? 0 : Math.min(time - lastTime, 32);
    lastTime = time;
    rotation += elapsed * 0.00014;
    sphere.rotation.x += (0.2 + pointerY - sphere.rotation.x) * 0.05;
    sphere.rotation.y = rotation + pointerX;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }

  function syncAnimation() {
    if (isVisible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = undefined;
    }
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function movePointer(event) {
    const bounds = visual.getBoundingClientRect();
    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.3;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.3;
  }

  function resetPointer() {
    pointerX = 0;
    pointerY = 0;
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    syncAnimation();
  });
  visibilityObserver.observe(visual);
  visual.addEventListener("pointermove", movePointer);
  visual.addEventListener("pointerleave", resetPointer);
  document.addEventListener("visibilitychange", syncAnimation);

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    visual.removeEventListener("pointermove", movePointer);
    visual.removeEventListener("pointerleave", resetPointer);
    document.removeEventListener("visibilitychange", syncAnimation);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
