"use client";
import { useEffect, useState } from "react";

let id = 0;
export const burst = (x: number, y: number, count = 1) =>
  window.dispatchEvent(new CustomEvent("burst", { detail: { x, y, count } }));

export function Hearts() {
  const [hearts, setHearts] = useState<
    { id: number; x: number; y: number; dx: number }[]
  >([]);

  const [showTop, setShowTop] = useState(false);

  // eppovum mela irundhu start + keezha pona button varum
  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    // click mattum: scroll pannum bodhu heart varaadhu
    const tap = (e: MouseEvent) => {
      // button, link amukkunaa heart varaadhu
      if ((e.target as Element).closest("button, a")) return;
      if (e.detail > 0) burst(e.clientX, e.clientY);
    };
    // vera tab/app ponaa music nikkum, thirumbi vandhaa thodarum
    let resume = false;
    const visibility = () => {
      const audio = document.querySelector("audio");
      if (!audio) return;
      if (document.hidden) {
        resume = !audio.paused;
        audio.pause();
      } else if (resume) {
        audio.play().catch(() => {});
      }
    };
    window.addEventListener("burst", add);
    window.addEventListener("click", tap);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("burst", add);
      window.removeEventListener("click", tap);
      document.removeEventListener("visibilitychange", visibility);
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
      {showTop && (
        <button
          className="pill"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            position: "fixed",
            left: "1rem",
            bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
            zIndex: 30,
            width: "3.25rem",
            height: "3.25rem",
            padding: 0,
            display: "grid",
            placeItems: "center",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M6 11l6-6 6 6M6 18l6-6 6 6" />
          </svg>
        </button>
      )}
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
