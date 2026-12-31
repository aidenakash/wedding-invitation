// Pinnaadi A-P logo: mella virium, midhakkum, alai pogum, gold vattam suthum
export default function Watermark() {
  return (
    <div className="wm" aria-hidden>
      <span className="wm-ring" />
      <i className="wm-echo" />
      <i className="wm-echo late" />
      <i className="wm-logo" />
      {Array.from({ length: 10 }, (_, n) => (
        <span key={n} className="wm-orbit" style={{ rotate: `${n * 36}deg` }}>
          <b style={{ animationDelay: `${(n % 5) * 0.5}s` }}>✦</b>
        </span>
      ))}
      <style>{`
        .wm { position: fixed; inset: 0; z-index: -1; display: grid; place-items: center; overflow: hidden; pointer-events: none; }
        .wm > * { grid-area: 1 / 1; }
        .wm i { width: min(94vw, 62rem); aspect-ratio: 4 / 3; background: linear-gradient(120deg, #b84a62, #d9a441, #b84a62);
          -webkit-mask: url(/monogram.png) center / contain no-repeat; mask: url(/monogram.png) center / contain no-repeat; }
        .wm-logo { opacity: .14; animation: wm-in 2.5s cubic-bezier(.16,1,.3,1) both, wm-float 7s 2.5s ease-in-out infinite; }
        .wm-echo { opacity: 0; animation: wm-echo 6s 2.5s ease-out infinite; }
        .wm-echo.late { animation-delay: 5.5s; }
        .wm-ring { width: min(96vw, 90svh); aspect-ratio: 1; border-radius: 50%; border: 2px dashed #c9a24a55;
          animation: wm-spin 40s linear infinite; }
        .wm-orbit { height: min(88vw, 82svh); color: #c9a24a; line-height: 1; }
        .wm-orbit b { display: block; animation: wm-twinkle 2.6s ease-in-out infinite; }
        @keyframes wm-in { from { opacity: 0; transform: scale(.6) rotate(-14deg); } }
        @keyframes wm-float { 50% { transform: translateY(-18px) scale(1.06) rotate(2deg); } }
        @keyframes wm-echo { from { opacity: .12; transform: scale(1); } to { opacity: 0; transform: scale(1.4); } }
        @keyframes wm-spin { to { transform: rotate(360deg); } }
        @keyframes wm-twinkle { 0%, 100% { opacity: .1; transform: scale(.6); } 50% { opacity: .9; transform: scale(1.3); } }
      `}</style>
    </div>
  );
}
