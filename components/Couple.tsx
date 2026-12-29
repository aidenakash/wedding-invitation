// Cute cartoon ponnu-mapillai: 13 poses (auto) + animation (ellaa CSS-um intha file-laye)
import { useEffect, useRef, useState } from "react";

const SKIN = "#d99a73";
const GOLD = "#e8b84a";

type Pose =
  | "wave"
  | "hold"
  | "ring"
  | "pray"
  | "dance"
  | "kiss"
  | "cheer"
  | "highfive"
  | "hug"
  | "heart"
  | "flower"
  | "shy"
  | "twirl";
const POSES: Pose[] = [
  "wave",
  "hold",
  "ring",
  "pray",
  "dance",
  "kiss",
  "cheer",
  "highfive",
  "hug",
  "heart",
  "flower",
  "shy",
  "twirl",
];

// [shoulderX, shoulderY, bendX, bendY, handX, handY]
type Arm = [number, number, number, number, number, number];
// order: groom outer, groom inner, bride inner, bride outer
const ARMS: Record<Pose, [Arm, Arm, Arm, Arm]> = {
  wave: [
    [52, 138, 20, 145, 20, 106],
    [102, 138, 110, 172, 128, 170],
    [160, 138, 150, 172, 132, 171],
    [206, 138, 240, 145, 240, 108],
  ],
  hold: [
    [52, 138, 34, 160, 40, 188],
    [102, 138, 110, 178, 129, 176],
    [160, 138, 150, 178, 131, 177],
    [206, 138, 224, 160, 220, 188],
  ],
  ring: [
    [52, 138, 60, 178, 108, 150],
    [102, 138, 112, 172, 123, 154],
    [160, 138, 148, 172, 137, 154],
    [206, 138, 202, 178, 152, 150],
  ],
  cheer: [
    [52, 138, 16, 116, 26, 66],
    [102, 138, 122, 150, 120, 126],
    [160, 138, 140, 150, 140, 126],
    [206, 138, 244, 116, 234, 66],
  ],
  highfive: [
    [52, 138, 34, 160, 40, 188],
    [102, 138, 122, 150, 127, 116],
    [160, 138, 140, 150, 134, 116],
    [206, 138, 224, 160, 220, 188],
  ],
  hug: [
    [52, 138, 70, 190, 120, 170],
    [102, 138, 150, 178, 204, 156],
    [160, 138, 128, 198, 74, 166],
    [206, 138, 200, 185, 150, 172],
  ],
  heart: [
    [52, 138, 70, 175, 122, 158],
    [102, 138, 108, 126, 129, 138],
    [160, 138, 152, 126, 131, 138],
    [206, 138, 190, 175, 138, 158],
  ],
  flower: [
    [52, 138, 34, 160, 44, 186],
    [102, 138, 118, 160, 136, 140],
    [160, 138, 158, 170, 176, 146],
    [206, 138, 204, 170, 190, 146],
  ],
  shy: [
    [52, 138, 40, 170, 64, 186],
    [102, 138, 112, 170, 92, 186],
    [160, 138, 134, 140, 158, 106],
    [206, 138, 232, 140, 208, 106],
  ],
  twirl: [
    [52, 138, 34, 160, 40, 188],
    [102, 138, 122, 150, 132, 118],
    [160, 138, 146, 140, 134, 118],
    [206, 138, 238, 150, 244, 118],
  ],
  pray: [
    [52, 138, 46, 172, 73, 150],
    [102, 138, 108, 172, 81, 150],
    [160, 138, 154, 172, 179, 150],
    [206, 138, 212, 172, 187, 150],
  ],
  dance: [
    [52, 138, 20, 130, 28, 94],
    [102, 138, 112, 150, 126, 120],
    [160, 138, 150, 150, 134, 120],
    [206, 138, 242, 130, 234, 94],
  ],
  kiss: [
    [52, 138, 38, 165, 54, 182],
    [102, 138, 140, 190, 176, 170],
    [160, 138, 128, 166, 96, 156],
    [206, 138, 220, 165, 204, 182],
  ],
};

const Arms = ({
  arm,
  color,
  angle = 0,
}: {
  arm: number[];
  color: string;
  angle?: number;
}) => {
  const [sx, sy, bx, by, hx, hy] = arm;
  return (
    <g transform={`rotate(${angle} ${sx} ${sy})`}>
      <path
        d={`M${sx} ${sy}Q${bx} ${by} ${hx} ${hy}`}
        fill="none"
        stroke={color}
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle cx={hx} cy={hy} r="8" fill={SKIN} />
    </g>
  );
};

// groom x, y, tilt, bride x, y, tilt
const BODY: Partial<Record<Pose, number[]>> = {
  kiss: [0, 0, 7, 0, 0, -7],
  hug: [10, 0, 5, -10, 0, -5],
  flower: [0, 12, 4, 0, 0, 0],
};

// everything that moves, as one list of numbers: arms (24), body (6), motions (6)
const target = (p: Pose): number[] => [
  ...ARMS[p].flat(),
  ...(BODY[p] ?? [0, 0, 0, 0, 0, 0]),
  ...[
    p === "wave",
    p === "dance",
    p === "cheer" || p === "highfive",
    p === "pray",
    p === "twirl",
    p === "shy",
  ].map(Number),
];

// spring physics, so every pose flows into the next one (works in Safari too)
function useSpring(goal: number[]) {
  const goalRef = useRef(goal);
  goalRef.current = goal;
  const [frame, setFrame] = useState({ v: goal, t: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pos = [...goalRef.current];
    const vel = pos.map(() => 0);
    let last = performance.now();
    let t = 0;
    let id = requestAnimationFrame(function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      t += dt;
      goalRef.current.forEach((g, i) => {
        vel[i] += ((g - pos[i]) * 70 - vel[i] * 13) * dt;
        pos[i] += vel[i] * dt;
      });
      setFrame({ v: [...pos], t });
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return frame;
}

const Face = ({ x, shut }: { x: number; shut: boolean }) => (
  <g>
    <circle cx={x} cy="78" r="38" fill={SKIN} />
    {shut ? (
      <path
        d={`M${x - 20} 82q6 6 12 0M${x + 8} 82q6 6 12 0`}
        fill="none"
        stroke="#2b1a14"
        strokeWidth="3"
        strokeLinecap="round"
      />
    ) : (
      <g className="eyes">
        {[-14, 14].map((d) => (
          <g key={d}>
            <ellipse cx={x + d} cy="82" rx="5" ry="7" fill="#2b1a14" />
            <circle cx={x + d + 2} cy="79" r="2" fill="#fff" />
          </g>
        ))}
      </g>
    )}
    <path
      d={`M${x - 21} 71q7-5 13 0M${x + 8} 71q6-5 13 0`}
      fill="none"
      stroke="#24160f"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {[-24, 24].map((d) => (
      <circle key={d} cx={x + d} cy="94" r="6" fill="#e8677f" opacity=".55" />
    ))}
    <path
      d={`M${x - 8} 99q8 9 16 0`}
      fill="none"
      stroke="#7a2e2e"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </g>
);

const BUDS = [
  [-8, 190],
  [-8, 140],
  [-8, 90],
  [4, 36],
  [38, -8],
  [82, -35],
  [130, -44],
  [178, -35],
  [222, -8],
  [256, 36],
  [268, 90],
  [268, 140],
  [268, 190],
];

export default function Couple() {
  const [step, setStep] = useState(0);
  const pose = POSES[step % POSES.length];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((n) => n + 1), 3500);
    return () => clearInterval(id);
  }, []);

  const { v, t } = useSpring(target(pose));
  const [gOut, gIn, bIn, bOut] = [0, 6, 12, 18].map((i) => v.slice(i, i + 6));
  const [gx, gy, gr, bx, by, br, wave, dance, jump, bow, twirl, shy] =
    v.slice(24);

  const breathe = Math.sin(t * 2.1) * 1.5;
  const hop = -Math.abs(Math.sin(t * 6)) * 12 * jump;
  const bend = (1 - Math.cos(t * 2.8)) * 3 * bow;
  const sway = Math.sin(t * 5.2) * dance;
  const lift = -Math.abs(Math.cos(t * 5.2)) * 8 * dance;
  const groomMove = `translate(${gx} ${gy + breathe + hop + bend + lift}) rotate(${gr + sway * 6} 77 226)`;
  const flip = 1 - twirl * (1 - Math.cos(t * 3.6));
  const brideMove = `translate(${bx} ${by - breathe + hop + bend + lift}) rotate(${br - sway * 6 + Math.sin(t * 3) * 4 * shy} 183 226) translate(183 0) scale(${flip} 1) translate(-183 0)`;
  const wag = Math.sin(t * 9) * 9 * wave;
  const shut = ["kiss", "pray", "hug", "shy"].includes(pose);

  return (
    <div className={`couple pose-${pose}`}>
      <svg
        viewBox="-30 -60 320 300"
        role="img"
        aria-label={`Bride and groom: ${pose}`}
      >
        <defs>
          <linearGradient id="cpl-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe9f0" />
            <stop offset="0.6" stopColor="#fffaf2" />
            <stop offset="1" stopColor="#fdebd3" />
          </linearGradient>
          <linearGradient id="cpl-gown" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f3e3ea" />
            <stop offset="0.45" stopColor="#ffffff" />
            <stop offset="1" stopColor="#eedbe4" />
          </linearGradient>
        </defs>
        <path
          className="arch"
          pathLength="1"
          d="M-8 228V70C-8 0 54-44 130-44S268 0 268 70v158"
          fill="url(#cpl-sky)"
          stroke="#d9a441"
          strokeWidth="4"
        />
        <g className="window" stroke="#c9932e" strokeWidth="1.5" opacity=".7">
          <circle cx="130" cy="30" r="30" fill="#fff4d6" />
          {[
            "#f4a6b8",
            "#a9d4f0",
            "#ffe08a",
            "#c6b3ee",
            "#f4a6b8",
            "#a9d4f0",
            "#ffe08a",
            "#c6b3ee",
          ].map((c, i) => (
            <ellipse
              key={i}
              cx="130"
              cy="15"
              rx="7"
              ry="14"
              fill={c}
              transform={`rotate(${i * 45} 130 30)`}
            />
          ))}
          <circle cx="130" cy="30" r="6" fill="#fff" />
        </g>
        {BUDS.map(([x, y], i) => (
          <g
            key={i}
            className="bud"
            style={{ animationDelay: `${0.3 + i * 0.1}s` }}
          >
            <ellipse cx={x + 9} cy={y + 7} rx="11" ry="5" fill="#5f8f4e" />
            <circle cx={x} cy={y} r="10" fill={i % 2 ? "#fff" : "#e8476a"} />
            <circle cx={x} cy={y} r="3.5" fill={GOLD} />
          </g>
        ))}
        <g fill="none" strokeWidth="4">
          <circle cx="121" cy="-20" r="13" stroke="#d9a441" />
          <circle cx="139" cy="-20" r="13" stroke="#e8b84a" />
          <path
            d="M130 -34c-9-6-6-13-2-11 1 0 2 1 2 3 0-2 1-3 2-3 4-2 7 5-2 11z"
            fill="#e8476a"
            stroke="none"
          />
        </g>
        {[96, 164].map((x) => (
          <g
            key={x}
            className="bell"
            style={{ transformOrigin: `${x}px -40px` }}
          >
            <path d={`M${x} -40v14`} stroke="#d9a441" strokeWidth="2" />
            <path
              d={`M${x - 14} 0q4-4 5-15 2-13 9-13t9 13q1 11 5 15z`}
              fill={GOLD}
            />
            <circle cx={x} cy="3" r="3.5" fill="#b8862a" />
          </g>
        ))}
        {/* Guests */}
        {[
          [8, 118, "#6b8fc9"],
          [252, 118, "#8a6bb8"],
          [130, 104, "#4f9d8b"],
          [-8, 152, "#d9775f"],
          [28, 158, "#c9932e"],
          [232, 158, "#5f8f4e"],
          [268, 152, "#c2567a"],
        ].map(([x, y, c], i) => {
          const gx = x as number,
            gy = y as number,
            color = c as string;
          return (
            <g
              key={i}
              className="guest"
              style={{ animationDelay: `${i * 0.17}s` }}
            >
              <path
                d={`M${gx - 17} 226L${gx - 12} ${gy + 20}q12-10 24 0L${gx + 17} 226z`}
                fill={color}
              />
              {[-1, 1].map((d) => (
                <g
                  key={d}
                  className="clap"
                  style={{ "--c": `${-d * 5}px` } as React.CSSProperties}
                >
                  <path
                    d={`M${gx + d * 11} ${gy + 24}Q${gx + d * 24} ${gy + 42} ${gx + d * 6} ${gy + 34}`}
                    fill="none"
                    stroke={color}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <circle cx={gx + d * 6} cy={gy + 34} r="4.5" fill={SKIN} />
                </g>
              ))}
              <circle cx={gx} cy={gy} r="15" fill={SKIN} />
              <path
                d={`M${gx - 15} ${gy - 1}q0-18 15-17t15 17q-14-2-20-10-3 7-10 10z`}
                fill="#24160f"
              />
              <path
                d={`M${gx - 7} ${gy + 2}h.1M${gx + 7} ${gy + 2}h.1`}
                stroke="#2b1a14"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d={`M${gx - 5} ${gy + 7}q5 5 10 0`}
                fill="none"
                stroke="#7a2e2e"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          );
        })}
        {[18, 242].map((x) => (
          <g key={x}>
            <path d={`M${x - 10} 228h20l-6-8h-8z`} fill="#c9932e" />
            <path
              d={`M${x - 5} 188h10v32h-10z`}
              fill="#fffdf6"
              stroke="#d9c9a0"
            />
            <path
              className="flame"
              d={`M${x} 186q-8-8 0-20 8 12 0 20z`}
              fill="#ff9a2f"
            />
          </g>
        ))}
        <ellipse cx="130" cy="228" rx="142" ry="9" fill="#f3d3cd" />
        <path
          d="M100 222h60l22 18H78z"
          fill="#b3324f"
          stroke={GOLD}
          strokeWidth="2"
        />

        {[77, 183].map((x) => (
          <ellipse
            key={x}
            cx={x}
            cy="227"
            rx="46"
            ry="6"
            fill="#7a2e4a"
            opacity=".18"
          />
        ))}
        {[
          [2, 70],
          [52, -18],
          [206, -22],
          [262, 64],
          [36, 96],
          [228, 100],
        ].map(([x, y], i) => (
          <path
            key={i}
            className="twinkle"
            d={`M${x} ${y - 7}q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7z`}
            fill={GOLD}
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}

        {/* Mapillai */}
        <g className="walk-l">
          <g transform={groomMove}>
            <path d="M50 190h24v36H50zm30 0h24v36H80z" fill="#2c2f4a" />
            <path d="M42 196l8-70q27-20 54 0l8 70z" fill="#353a5c" />
            <path d="M62 116l15 40 15-40z" fill="#fff" />
            <path d="M67 118l10 8 10-8v16l-10-8-10 8z" fill="#8c2f4b" />
            <circle cx="96" cy="140" r="5" fill="#fff" />
            <Face x={77} shut={shut} />
            <path
              d="M38 76c-4-48 64-58 80-22 2 8 0 16-3 22-6-20-20-28-36-24-14 8-30 6-41 24z"
              fill="#24160f"
            />
            <Arms arm={gOut} color="#353a5c" angle={wag} />
            <Arms arm={gIn} color="#353a5c" />
          </g>
        </g>

        {/* Ponnu */}
        <g className="walk-r">
          <g transform={brideMove}>
            <path
              d="M183 30c-52 0-58 70-64 160q64 20 128 0c-6-90-12-160-64-160z"
              fill="#fff"
              stroke="#eadfe4"
              opacity=".9"
            />
            <path
              d="M126 224q14-60 32-100 25-18 50 0 22 40 36 100-60 14-118 0z"
              fill="url(#cpl-gown)"
              stroke="#dcb9c4"
              strokeWidth="2"
            />
            <path
              d="M160 160q23 10 46 0"
              fill="none"
              stroke="#e3c27a"
              strokeWidth="4"
            />
            <Face x={183} shut={shut} />
            <path
              d="M144 80c-4-52 80-52 78 0-10-6-18-18-22-28-12 18-34 26-56 28z"
              fill="#24160f"
            />
            {[146, 220].map((x) => (
              <circle
                key={x}
                className="jimikki"
                cx={x}
                cy="102"
                r="4"
                fill="#fff"
                stroke="#c9a9b4"
              />
            ))}
            {[154, 169, 184, 199, 213].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={[52, 43, 40, 43, 53][i]}
                r="7"
                fill={i % 2 ? "#f7b7a3" : "#ee8fa3"}
              />
            ))}
            <Arms arm={bOut} color="#f1dbe2" angle={wag} />
            <Arms arm={bIn} color="#f1dbe2" />
            {(pose === "wave" || pose === "kiss") &&
              [
                [154, 168],
                [170, 164],
                [162, 180],
              ].map(([x, y]) => (
                <circle
                  key={x}
                  cx={x}
                  cy={y}
                  r="10"
                  fill="#ee8fa3"
                  stroke="#fff"
                  strokeWidth="2"
                />
              ))}
          </g>
        </g>

        <g key={pose} className="fade">
          {pose === "ring" && (
            <g className="ring" fill="none">
              <circle
                cx="130"
                cy="146"
                r="9"
                stroke="#d9a441"
                strokeWidth="4"
              />
              <path d="M130 128l6 7-6 7-6-7z" fill="#bfe6ff" stroke="#5aa9d6" />
            </g>
          )}
          {(pose === "dance" || pose === "twirl") &&
            [
              [20, 50],
              [130, 20],
              [240, 50],
            ].map(([x, y], i) => (
              <text
                key={x}
                className="note"
                x={x}
                y={y}
                fontSize="22"
                textAnchor="middle"
                fill="#a3213f"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                ♫
              </text>
            ))}
          {["kiss", "hold", "hug", "shy"].includes(pose) &&
            [
              [130, 40, 26],
              [112, 16, 13],
              [150, 8, 16],
            ].map(([x, y, s], i) => (
              <text
                key={i}
                className="heart"
                x={x}
                y={y}
                fontSize={s}
                textAnchor="middle"
                fill="#e8476a"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                ♥
              </text>
            ))}
          {[
            [14, 8, 1],
            [246, 8, -1],
          ].map(([x, y, d]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${d} 1)`}>
              <g
                className="dove"
                fill="#fff"
                stroke="#b9a6c9"
                strokeWidth="1.2"
              >
                <path d="M-18 4l10-3q6-8 16-4 4-6 10-2l6 3-6 2q-3 11-18 10-8-1-12-6z" />
                <path
                  className="flap"
                  d="M-2-2q-4-16 8-22 0 8 4 12 2 7-4 11z"
                />
              </g>
            </g>
          ))}
          {(pose === "cheer" || pose === "highfive") && (
            <g key={step}>
              {Array.from({ length: 24 }, (_, i) => (
                <text
                  key={i}
                  className="pop-heart"
                  x="130"
                  y="90"
                  fontSize={10 + (i % 3) * 5}
                  textAnchor="middle"
                  fill={["#e8476a", "#e8b84a", "#7db7e8", "#a78bda"][i % 4]}
                  style={
                    {
                      "--x": `${Math.cos(i * 0.262) * (90 + (i % 4) * 18)}px`,
                      "--y": `${Math.sin(i * 0.262) * (80 + (i % 3) * 20)}px`,
                    } as React.CSSProperties
                  }
                >
                  {i % 2 ? "♥" : "✦"}
                </text>
              ))}
            </g>
          )}
          {pose === "heart" && (
            <path
              className="big-heart"
              d="M130 162c-30-18-26-44-10-44 6 0 10 5 10 10 0-5 4-10 10-10 16 0 20 26-10 44z"
              fill="#e8476a"
            />
          )}
          {pose === "flower" && (
            <g className="big-heart">
              <path d="M136 140v-20" stroke="#5f8f4e" strokeWidth="4" />
              <circle cx="136" cy="116" r="11" fill="#e8476a" />
              <circle cx="136" cy="116" r="4" fill={GOLD} />
            </g>
          )}
        </g>
        {[10, 60, 105, 160, 205, 250].map((x, i) => (
          <ellipse
            key={x}
            className="petal"
            cx={x}
            cy="-40"
            rx="5"
            ry="3"
            fill={i % 2 ? "#f7b7a3" : "#e8476a"}
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        ))}
      </svg>

      <style>{`
        .couple { width: min(18rem, 90%); flex-shrink: 0; }
        .couple svg { width: 100%; overflow: visible; }
        .couple .arch { stroke-dasharray: 1; animation: draw 2s ease-in-out both; }
        .couple .bud { transform-box: fill-box; transform-origin: center; animation: pop .7s cubic-bezier(.3,1.6,.5,1) both; }
        .couple .bell { animation: swing 1.4s ease-in-out infinite alternate; }
        .couple .flame, .couple .jimikki, .couple .eyes { transform-box: fill-box; }
        .couple .flame { transform-origin: bottom; animation: flicker .35s infinite alternate; }
        .couple .jimikki { transform-origin: top; animation: swing .9s ease-in-out infinite alternate; }
        .couple .eyes { transform-origin: center; animation: blink 4s infinite; }
        .couple .walk-l { animation: from-left 1.5s cubic-bezier(.2,.8,.2,1) both; }
        .couple .walk-r { animation: from-right 1.5s cubic-bezier(.2,.8,.2,1) both; }
        .couple .ring { transform-origin: 130px 146px; animation: swing 1.2s ease-in-out infinite alternate; }
        .couple .heart, .couple .note { opacity: 0; animation: rise 2.4s ease-out infinite; }
        .couple .petal { opacity: 0; animation: fall 6s linear infinite; }
        .couple .window { animation: glow 2.5s ease-in-out infinite alternate; }
        .couple .dove { animation: hover 2.4s ease-in-out infinite alternate; }
        .couple .flap { transform-box: fill-box; transform-origin: bottom; animation: flap .4s ease-in-out infinite alternate; }
        .couple .pop-heart { animation: burst 1.6s cubic-bezier(.1,.7,.3,1) both; }
        @keyframes glow { to { opacity: 1; } }
        @keyframes hover { to { transform: translate(6px, -10px); } }
        @keyframes flap { to { transform: scaleY(.35); } }
        @keyframes burst { to { transform: translate(var(--x), var(--y)); opacity: 0; } }
        .couple .big-heart { transform-box: fill-box; transform-origin: center; animation: beat 1s ease-in-out infinite; }
        @keyframes beat { 50% { transform: scale(1.18); } }
        .couple .guest { animation: cheer-guest 1.2s ease-in-out infinite alternate; }
        .couple .clap { animation: clap .35s ease-in-out infinite alternate; }
        @keyframes cheer-guest { to { transform: translateY(-5px); } }
        @keyframes clap { to { transform: translateX(var(--c)); } }
        .couple .fade { animation: fade .6s ease-out both; }
        .couple .twinkle { transform-box: fill-box; transform-origin: center; animation: twinkle 2.2s ease-in-out infinite both; }
        @keyframes fade { from { opacity: 0; } }
        @keyframes twinkle { 0%, 100% { transform: scale(.2); opacity: 0; } 50% { transform: scale(1); opacity: 1; } }
        @keyframes draw { from { stroke-dashoffset: 1; } }
        @keyframes pop { from { transform: scale(0); } }
        @keyframes swing { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }
        @keyframes flicker { to { transform: scale(.8, 1.2); } }
        @keyframes blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }
        @keyframes from-left { from { transform: translateX(-70px); opacity: 0; } }
        @keyframes from-right { from { transform: translateX(70px); opacity: 0; } }
        @keyframes rise { from { transform: translateY(14px); } 30% { opacity: 1; } to { opacity: 0; transform: translateY(-32px); } }
        @keyframes fall { 10% { opacity: 1; } to { opacity: 0; transform: translate(18px, 270px) rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .couple .pop-heart { display: none; } .couple * { animation: none !important; transition: none !important; } .couple .arch { stroke-dasharray: none; } }
      `}</style>
    </div>
  );
}
