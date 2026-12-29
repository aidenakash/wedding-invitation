"use client";
import { useEffect, useRef, useState } from "react";

// Gold foil canvas: viral-aala surandina keezha irukkura date theriyum
export default function Scratch({
  hint,
  children,
}: {
  hint: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const moves = useRef(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const c = ref.current!;
    c.width = c.offsetWidth;
    c.height = c.offsetHeight;
    const g = c.getContext("2d")!;
    const foil = g.createLinearGradient(0, 0, c.width, c.height);
    ["#8a6a2b", "#f3dfa6", "#b8923f", "#f3dfa6", "#8a6a2b"].forEach((col, i) =>
      foil.addColorStop(i / 4, col),
    );
    g.fillStyle = foil;
    g.fillRect(0, 0, c.width, c.height);
  }, []);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!,
      r = c.getBoundingClientRect(),
      g = c.getContext("2d")!;
    g.globalCompositeOperation = "destination-out";
    g.beginPath();
    g.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, Math.PI * 2);
    g.fill();
    if (++moves.current % 10) return;
    const px = g.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < px.length; i += 4) if (px[i] === 0) clear++;
    if (clear / (px.length / 4) > 0.4) setDone(true);
  };

  return (
    <div className="scratch">
      {children}
      <canvas
        ref={ref}
        onPointerMove={scratch}
        onPointerDown={scratch}
        className={done ? "gone" : ""}
      />
      {!done && (
        <button className="link" onClick={() => setDone(true)}>
          {hint}
        </button>
      )}
      {done &&
        Array.from({ length: 24 }, (_, i) => (
          <i
            key={i}
            className="confetti"
            aria-hidden
            style={
              {
                "--x": `${Math.cos(i * 0.26) * (90 + (i % 4) * 30)}px`,
                "--y": `${Math.sin(i * 0.26) * (90 + (i % 3) * 30)}px`,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}
