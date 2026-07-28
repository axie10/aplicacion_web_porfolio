import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const dotRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = dotRef.current;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let raf;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      el?.classList.add("cursor-glow--active");
    };

    const tick = () => {
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={dotRef} className="cursor-glow" aria-hidden="true" />;
}
