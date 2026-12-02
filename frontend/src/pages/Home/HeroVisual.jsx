import { useEffect, useRef } from "react";
import portrait from "../../assets/profile.jpg";

export default function HeroVisual() {
  const backdrop = useRef(null);

  useEffect(() => {
    const container = backdrop.current;
    const media = window.matchMedia("(min-width: 769px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (
      !window.WebGL2RenderingContext || !window.IntersectionObserver || !window.ResizeObserver ||
      navigator.connection?.saveData ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) ||
      (navigator.deviceMemory && navigator.deviceMemory < 4)
    ) return;

    let disposeAnimation;
    let cancelStart;

    function updateAnimation() {
      cancelStart?.();
      cancelStart = undefined;
      if (!media.matches) {
        disposeAnimation?.();
        disposeAnimation = undefined;
        return;
      }
      if (disposeAnimation) return;

      let cancelled = false;
      async function start() {
        try {
          const { mountHeroScene } = await import("./heroScene");
          if (!cancelled && media.matches) disposeAnimation = mountHeroScene(container);
        } catch {
          // Keep the static artwork available when the scene cannot load.
        }
      }

      if (window.requestIdleCallback) {
        const idle = window.requestIdleCallback(start, { timeout: 1200 });
        cancelStart = () => { cancelled = true; window.cancelIdleCallback(idle); };
      } else {
        const delay = window.setTimeout(start, 250);
        cancelStart = () => { cancelled = true; window.clearTimeout(delay); };
      }
    }

    updateAnimation();
    media.addEventListener("change", updateAnimation);
    return () => {
      cancelStart?.();
      disposeAnimation?.();
      media.removeEventListener("change", updateAnimation);
    };
  }, []);

  return (
    <div className="hero-visual">
      <div className="hero-backdrop" ref={backdrop} aria-hidden="true" />
      <div className="portrait-frame">
        <img src={portrait} alt="Portrait of Dipesh Dura" width="960" height="1280" fetchPriority="high" />
      </div>
    </div>
  );
}
