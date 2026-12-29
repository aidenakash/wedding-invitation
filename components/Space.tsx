// Pakkathu alangaaram: thonguna roja maalai + mella vizhura ithazhgal
const Rose = ({ y, size }: { y: number; size: number }) => (
  <g transform={`translate(30 ${y}) scale(${size})`}>
    <path d="M-4 4C-24 2-30 14-28 22-14 22-6 16-2 8z" fill="#7f9c74" />
    <path d="M4 4C24 2 30 14 28 22 14 22 6 16 2 8z" fill="#98b38a" />
    <circle r="15" fill="#d9687f" />
    <path
      d="M-13-3C-8-16 10-16 13-2 8-10-7-10-13-3zM-12 6C-4 17 11 13 13 3 6 11-5 12-12 6z"
      fill="#f2a3b0"
    />
    <path
      d="M-7 1c0-9 13-11 14-2 1 7-9 10-10 3 0-4 6-5 6-1"
      fill="none"
      stroke="#fbd5da"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </g>
);

const Garland = ({ length }: { length: number }) => (
  <svg viewBox={`0 0 60 ${length * 52 + 30}`}>
    <path d={`M30 0V${length * 52}`} stroke="#c9a24a" strokeWidth="1.5" />
    {Array.from({ length }, (_, i) =>
      i % 2 ? (
        <g key={i} fill="#fff" stroke="#e8c3c9">
          {[-9, 0, 9].map((dx) => (
            <circle
              key={dx}
              cx={30 + dx * 0.7}
              cy={i * 52 + 26 + Math.abs(dx) * 0.4}
              r="5.5"
            />
          ))}
        </g>
      ) : (
        <Rose key={i} y={i * 52 + 24} size={i === length - 1 ? 1.15 : 0.95} />
      ),
    )}
    <path d={`M30 ${length * 52}l-7 14 7 12 7-12z`} fill="#c9a24a" />
  </svg>
);

export default function Space() {
  return (
    <div className="garden" aria-hidden>
      <div className="logo-bg">
        <i />
      </div>
      {["left", "right"].map((side) => (
        <div key={side} className={`toran ${side}`}>
          {[9, 6, 3].map((n, i) => (
            <div
              key={n}
              className="string"
              style={{ animationDelay: `-${i * 1.3}s` }}
            >
              <Garland length={n} />
            </div>
          ))}
        </div>
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <i
          key={i}
          className="petal"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `-${(i * 1.7) % 12}s`,
            animationDuration: `${9 + (i % 5)}s`,
          }}
        />
      ))}
    </div>
  );
}
