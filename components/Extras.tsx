"use client";
import { useEffect, useState } from "react";
let id = 0;
export const burst = (x: number, y: number, count = 1) =>
  window.dispatchEvent(new CustomEvent("burst", { detail: { x, y, count } }));
export function Hearts() {
  const [hearts, setHearts] = useState<
    { id: number; x: number; y: number; dx: number }[]
  >([]);
  useEffect(() => {
    const add = (e: Event) => {
      const { x, y, count } = (e as CustomEvent).detail;
      const fresh = Array.from({ length: count }, () => ({
        id: id++,
        x,
        y,
        dx: (Math.random() - 0.5) * (count > 1 ? 280 : 40),
      }));
      setHearts((h) => [...h.slice(-60), ...fresh]);
    };
    const tap = (e: PointerEvent) => burst(e.clientX, e.clientY);
    window.addEventListener("burst", add);
    window.addEventListener("pointerdown", tap);
    return () => {
      window.removeEventListener("burst", add);
      window.removeEventListener("pointerdown", tap);
    };
  }, []);
  return (
    <>
      {hearts.map((h) => (
        <span
          key={h.id}
          className="fly"
          aria-hidden
          style={
            { left: h.x, top: h.y, "--dx": `${h.dx}px` } as React.CSSProperties
          }
          onAnimationEnd={() =>
            setHearts((a) => a.filter((p) => p.id !== h.id))
          }
        >
          ♥
        </span>
      ))}
    </>
  );
}
export function FlipCard({
  name,
  degree,
  parents,
  hint,
}: {
  name: string;
  degree: string;
  parents: string;
  hint: string;
}) {
  const [on, setOn] = useState(false);
  return (
    <button
      className={`flip ${on ? "on" : ""}`}
      onClick={() => setOn(!on)}
      aria-pressed={on}
    >
      <span className="face" aria-hidden={on}>
        <span className="name gold">{name}</span>
        <span>{degree}</span>
        <small>{hint}</small>
      </span>
      <span className="face back" aria-hidden={!on}>
        {parents}
      </span>
    </button>
  );
}
