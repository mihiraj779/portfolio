import { useEffect } from "react";

// Feeds the pointer position into CSS variables: a soft page-wide glow and a
// per-card spotlight (see .project-card-view::before in style.css).
function CursorGlow() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    let frame = null;
    let last = null;
    const root = document.documentElement;

    const apply = () => {
      frame = null;
      const { x, y, target } = last;
      root.style.setProperty("--cursor-x", `${x}px`);
      root.style.setProperty("--cursor-y", `${y}px`);

      const card = target.closest && target.closest(".project-card-view");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${x - rect.left}px`);
        card.style.setProperty("--spot-y", `${y - rect.top}px`);
      }
    };

    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY, target: e.target };
      if (frame === null) frame = window.requestAnimationFrame(apply);
    };

    root.classList.add("has-cursor-glow");
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      root.classList.remove("has-cursor-glow");
      window.removeEventListener("pointermove", onMove);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

export default CursorGlow;
