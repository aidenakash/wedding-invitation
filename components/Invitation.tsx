/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Countdown from "./Countdown";
import Scratch from "./Scratch";
import Space from "./Space";
import Couple from "./Couple";
import Gallery from "./Gallery";
import Fun from "./Fun";
import Watermark from "./Watermark";
import { burst, Hearts } from "./Extras";
import { content, DATE, MAP_URL, Lang } from "@/lib/wedding";

const extra = {
  ta: {
    welcome: "அன்புடன் வரவேற்கிறோம்",
    flip: "தொட்டுப் பாருங்கள்",
    calendar: "நாட்காட்டியில் சேர்க்க",
    share: "பகிர",
    bless: "ஆசீர்வதிக்க ♥",
    thanks: "உங்கள் ஆசீர்வாதத்திற்கு நன்றி!",
    scratch: "தேதியைக் காண சுரண்டுங்கள்",
    day: "நிகழ்ச்சி நிரல்",
    plan: [
      ["10.00", "விவாக ஆராதனை"],
      ["11.30", "வரவேற்பு, விருந்து"],
    ],
    verses: [
      ["தேவன் இணைத்ததை மனுஷன் பிரிக்காதிருக்கக்கடவன்.", "மத்தேயு 19:6"],
      ["அன்பு நீடிய சாந்தமும் தயவுமுள்ளது.", "1 கொரிந்தியர் 13:4"],
    ],
  },
  en: {
    welcome: "We welcome you with love",
    flip: "Tap to see",
    calendar: "Add to calendar",
    share: "Share",
    bless: "Bless the couple ♥",
    thanks: "Thank you for your blessings!",
    scratch: "Scratch to see the date",
    day: "Order of the day",
    plan: [
      ["10.00", "Holy Matrimony"],
      ["11.30", "Reception & lunch"],
    ],
    verses: [
      [
        "What therefore God hath joined together, let not man put asunder.",
        "Matthew 19:6",
      ],
      ["Charity suffereth long, and is kind.", "1 Corinthians 13:4"],
    ],
  },
};

const CALENDAR =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akash+weds+Pushpalatha" +
  "&dates=20270212T043000Z/20270212T053000Z&location=V.P.+Golden+Mahal,+Madurai";

function Box({
  children,
  wide,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`reveal ${wide ? "wide" : ""}`}>
      <section className="box">{children}</section>
    </div>
  );
}

export default function Invitation() {
  const [lang, setLang] = useState<Lang>("en");
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [blessed, setBlessed] = useState(false);
  const [verse, setVerse] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const t = content[lang];
  const x = extra[lang];
  const [line, ref] = x.verses[verse];

  useEffect(() => {
    const id = setInterval(() => setVerse((v) => (v + 1) % 2), 5000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--p",
        String(max > 0 ? window.scrollY / max : 0),
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // invitation thirandha appuram cover animation-a niruthu (lag kuraiyum)
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => setGone(true), 1100);
    return () => clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [open]);

  const play = () =>
    audio.current
      ?.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  const toggleMusic = () => {
    if (playing) {
      audio.current?.pause();
      setPlaying(false);
    } else play();
  };
  // Tamil <-> English: mella crossfade
  const swapLang = () => {
    const next: Lang = lang === "ta" ? "en" : "ta";
    if (document.startViewTransition)
      document.startViewTransition(() => flushSync(() => setLang(next)));
    else setLang(next);
  };
  // thotta idathula irundhu invitation virium
  const openCard = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement.style;
    root.setProperty("--ox", `${r.x + r.width / 2}px`);
    root.setProperty("--oy", `${r.y + r.height / 2}px`);
    burst(r.x + r.width / 2, r.y, 30);
    setOpen(true);
    play();
  };
  const share = () => {
    const data = { title: "Akash weds Pushpalatha", url: window.location.href };
    if (navigator.share) navigator.share(data).catch(() => {});
    else window.open(`https://wa.me/?text=${encodeURIComponent(data.url)}`);
  };

  const greeting = (
    <div className="greet" key={lang}>
      <p>{t.praise}</p>
      <p>{x.welcome}</p>
    </div>
  );

  return (
    <main lang={lang}>
      <audio ref={audio} src="/music.mp3" loop preload="auto" />
      <Space />
      <Watermark />
      <Hearts />
      <div className="bar" aria-hidden />

      <div className="tools">
        <button className="pill" onClick={swapLang}>
          {lang === "ta" ? "English" : "தமிழ்"}
        </button>
        {open && (
          <button className="pill" onClick={toggleMusic}>
            {lang === "ta"
              ? playing
                ? "இசை ஒலிக்கிறது"
                : "இசை நிறுத்தம்"
              : playing
                ? "Music on"
                : "Music off"}
          </button>
        )}
      </div>

      <div className={`cover ${open ? "opened" : ""}`} inert={open}>
        {!gone && <Space />}
        {!gone && <Watermark />}
        <style>{`
          /* First card */
          .cover .box { border: 2px solid #c9a24a; outline: 1px solid #c9a24a88; outline-offset: 6px; background: linear-gradient(#fffdf8, #fff6f3); }
          /* phone: one column, arch top */
          @media (max-width: 899px) and (orientation: portrait) {
            .cover .box { width: min(26rem, 100% - 1rem); padding: 3rem 1rem 1.5rem; gap: .5rem; border-radius: 12rem 12rem 1.25rem 1.25rem; }
            .cover .couple { width: min(19rem, 90%); }
          }
          /* laptop: big picture left, details right */
          @media (min-width: 900px) and (min-height: 561px) {
            .cover { padding: 1.5rem 6rem; align-content: safe center; }
            .cover .box { display: grid; grid-template-columns: 1fr 1fr; align-items: center; width: min(56rem, 100%); gap: 2rem; padding: 1.75rem 2rem; border-radius: 2rem; }
            .cover .couple { width: min(100%, 23rem, 52svh); justify-self: center; }
            .cover .words { gap: .5rem; border-left: 1px solid #c9a24a66; padding-left: 2rem; }
            .cover .words p { font-size: 1.05rem; line-height: 1.6; }
            .cover .words .big { font-size: clamp(2rem, 5svh, 2.8rem); line-height: 1.25; }
            .cover .savedate b { font-size: 2.6rem; }
            .cover .words .where { font-size: .95rem; }
            .cover .pill.solid { margin-top: 1rem; padding: .6rem 2.25rem; }
          }
          /* Tamil + English alignment */
          .cover .words { text-align: center; justify-content: center; }
          .cover .words p, .cover .words .greet { width: 100%; margin-inline: auto; text-wrap: balance; }
          .cover .words .weds, .cover .words .savedate { width: min(19rem, 100%); }
          .cover .savedate { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); }
          .cover .savedate span { white-space: nowrap; }
          .cover .words .where { text-align: center; text-wrap: balance; max-width: 100%; }
          main[lang="ta"] .cover .words p { font-size: .92rem; line-height: 1.7; }
          main[lang="ta"] .cover .words .big { font-size: clamp(1.6rem, 4svh, 2.3rem); line-height: 1.5; }
          main[lang="ta"] .cover .savedate span { font-size: .75rem; }
          .layout .plan { display: grid; grid-template-columns: 4rem minmax(0, 1fr); gap: .75rem; width: min(18rem, 100%); text-align: left; }
          .layout .plan b { text-align: right; }
          /* Maalai: mela irundhu irangi, alai maari aadum */
          .string { animation: maalai-drop 1.6s cubic-bezier(.3, 1.4, .5, 1) both, maalai-wave 3.2s ease-in-out infinite alternate; }
          .string:nth-child(2) { animation-delay: .25s, -1s; }
          .string:nth-child(3) { animation-delay: .5s, -2s; }
          @keyframes maalai-drop { from { translate: 0 -100%; } }
          @keyframes maalai-wave { from { rotate: -3deg; } to { rotate: 3deg; } }
          /* Idhazh: kaathula midhandhu vizhum */
          .petal { animation-name: idhazh; }
          @keyframes idhazh {
            0% { translate: 0 0; rotate: 0deg; scale: 1 1; opacity: 0; }
            10% { opacity: .75; }
            25% { translate: 3rem 27vh; rotate: 100deg; scale: .5 1; }
            50% { translate: -1.5rem 54vh; rotate: 190deg; scale: 1 1; }
            75% { translate: 3rem 81vh; rotate: 290deg; scale: .5 1; }
            100% { translate: 0 108vh; rotate: 380deg; scale: 1 1; opacity: .6; }
          }
          /* couple padathula poo vizha koodadhu */
          .couple .petal { display: none; }
          /* Premium inside pages: ivory + wine + gold */
          .layout { width: min(50rem, 100% - 2rem); gap: 1.75rem; }
          .layout .box { padding: 3rem 2rem; gap: 1rem; border-radius: .5rem; border: 1px solid #b8943f; outline: 1px solid #b8943f66; outline-offset: -9px; background: #fffcf5; box-shadow: 0 18px 40px #4a12201f; backdrop-filter: none; transform: none; }
          .layout .box::before { content: "✦"; color: #b8943f; font-size: .9rem; line-height: 1; }
          .layout .title.gold, .layout .name.gold { color: #6e1f33; letter-spacing: .02em; }
          .layout .deg { font-size: .9rem; color: #8a6d24; }
          .layout .deg::after { content: ""; display: block; width: 4rem; height: 1px; margin: .9rem auto 0; background: #b8943f; }
          .layout .kin { font-size: 1rem; max-width: 18rem; text-wrap: balance; }
          .layout > .reveal:first-child .box, .layout .box:has(.verse) { background: radial-gradient(circle at 50% 0, #7d2a40, #4a1220 75%); color: #f7ead0; border-color: #d9b86a; outline-color: #d9b86a88; }
          .layout > .reveal:first-child .foil { background-image: linear-gradient(100deg, #d9b86a 20%, #fff0c2 45%, #d9b86a 70%); }
          .layout > .reveal:first-child .mono { background-image: linear-gradient(100deg, #d9b86a 20%, #fff0c2 45%, #d9b86a 70%); width: min(14rem, 70%); }
          .layout .verse .gold { color: #e8cb85; }
          .layout .pill.solid { background: #6e1f33; border-color: #b8943f; animation: none; }
          .when { font-size: .9rem; font-weight: 600; color: var(--gold); }
          .logo-bg i { opacity: .06; }
          /* smooth + lag illaama: transform, opacity mattum */
          .box { backdrop-filter: none; -webkit-backdrop-filter: none; }
          .cover { clip-path: none; transition: opacity .9s ease, transform 1s cubic-bezier(.65, 0, .25, 1), visibility 0s 1s; }
          .cover.opened { clip-path: none; opacity: 0; transform: scale(1.08); }
          .reveal { filter: none; translate: 0 28px; transition: opacity .9s ease, translate .9s cubic-bezier(.16, 1, .3, 1); }
          .reveal.show { filter: none; }
          @keyframes come-in { from { opacity: 0; translate: 0 14px; } }
          @keyframes rise { from { opacity: 0; translate: 0 14px; } }
          .foil, .mono, .pill.solid { animation: none !important; }
          .logo-bg i { animation: none; }
          .string, .petal { will-change: translate, rotate; }
          .pill { transition: translate .3s ease, box-shadow .3s ease; }
          /* premium touch */
          .layout .box { padding-block: 3.5rem; }
          .layout .title { letter-spacing: .03em; }
          .layout .box::before { content: "── ✦ ──"; letter-spacing: .2em; }
          /* couple picture: koottam kammi, ponnu-mapillai thelivaa */
          .couple .guest, .couple .window { display: none; }
          .couple .walk-l > g, .couple .walk-r > g { transition: translate .6s ease; }
          .couple.pose-hug .walk-l > g { translate: -10px 0; }
          .couple.pose-hug .walk-r > g { translate: 10px 0; }
          /* inside cards: heading keezha gold kodu */
          .layout .box h2.title::after { content: ""; display: block; width: 3rem; height: 2px; margin: .5rem auto 0; background: #b8943f; }
          /* section varumbodhu ulla irukkuradhu onnu onna varum */
          .reveal.show .box > * { animation: rise .8s cubic-bezier(.16, 1, .3, 1) backwards; }
          .reveal.show .box > :nth-child(2) { animation-delay: .1s; }
          .reveal.show .box > :nth-child(3) { animation-delay: .2s; }
          .reveal.show .box > :nth-child(n+4) { animation-delay: .3s; }
          .ourphoto { justify-self: center; width: min(28rem, 100% - 1rem); margin: .5rem 0; padding: .5rem; border: 2px solid #b8943f; outline: 1px solid #b8943f88; outline-offset: 6px; border-radius: 50% 50% .75rem .75rem / 12% 12% .75rem .75rem; background: #fffcf5; box-shadow: 0 18px 40px #4a12202e; }
          .ourphoto img { display: block; width: 100%; height: auto; border-radius: 50% 50% .5rem .5rem / 12% 12% .5rem .5rem; }
        `}</style>
        <div className="box">
          {!gone && <Couple />}
          <div className="words">
            {greeting}
            <p className="script big foil">
              {lang === "ta" ? "ஆகாஷ்" : "Akash"}
            </p>
            <p className="weds">{lang === "ta" ? "♥" : "weds"}</p>
            <p className="script big foil">
              {lang === "ta" ? "புஷ்பலதா" : "Pushpalatha"}
            </p>
            <div className="savedate">
              <span>{lang === "ta" ? "வெள்ளி" : "Friday"}</span>
              <b>12</b>
              <span>{lang === "ta" ? "பிப்ரவரி 2027" : "Feb 2027"}</span>
            </div>
            <p className="when">{t.time}</p>
            <a
              className="where underline underline-offset-4"
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
            >
              {t.venue}, {lang === "ta" ? "மதுரை" : "Madurai"}
            </a>
            <button className="pill solid" onClick={openCard}>
              {t.open}
            </button>
          </div>
        </div>
      </div>

      <div className="layout">
        <Box wide>
          {greeting}
          <div className="mono" role="img" aria-label="A & P" />
          <h1 className="title foil">{t.title}</h1>
          <p>{t.invite}</p>
        </Box>
        <div className="reveal wide">
          <figure className="ourphoto">
            <img src="/couple.jpg" alt="Akash and Pushpalatha" />
          </figure>
        </div>
        <div className="reveal wide">
          <Gallery />
        </div>
        <Box>
          <h2 className="name gold">{t.groom}</h2>
          <p className="deg">{t.groomDeg}</p>
          <p className="kin">{t.groomParents}</p>
        </Box>
        <Box>
          <h2 className="name gold">{t.bride}</h2>
          <p className="deg">{t.brideDeg}</p>
          <p className="kin">{t.brideParents}</p>
        </Box>
        <Box wide>
          <div className="verse" key={`${lang}${verse}`}>
            <p className="title">“{line}”</p>
            <p className="gold">{ref}</p>
          </div>
        </Box>
        <Box>
          <Scratch hint={x.scratch}>
            <h2 className="title gold">{t.date}</h2>
            <p>{t.time}</p>
          </Scratch>
          <Countdown date={DATE} units={t.units} />
          <a className="pill" href={CALENDAR} target="_blank" rel="noreferrer">
            {x.calendar}
          </a>
        </Box>
        <Box>
          <h2 className="title gold">{t.venue}</h2>
          <p>{t.address}</p>
          <a
            className="pill solid"
            href={MAP_URL}
            target="_blank"
            rel="noreferrer"
          >
            {t.map}
          </a>
          <h2 className="title gold">{x.day}</h2>
          {x.plan.map(([time, label]) => (
            <p key={time} className="plan">
              <b className="gold">{time}</b> {label}
            </p>
          ))}
        </Box>
        <Fun lang={lang} />
        <Box wide>
          <p className="title">
            {lang === "ta"
              ? "கர்த்தர் உன்னை ஆசீர்வதித்து, உன்னைக் காக்கக்கடவர்."
              : "The Lord bless thee, and keep thee."}
          </p>
          <p className="gold">
            {lang === "ta" ? "எண்ணாகமம் 6:24" : "Numbers 6:24"}
          </p>
          <button
            className="pill solid"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              burst(r.x + r.width / 2, r.y, 50);
              setBlessed(true);
            }}
          >
            {x.bless}
          </button>
          <p aria-live="polite">{blessed ? x.thanks : ""}</p>
          <h2 className="title gold">{t.welcome}</h2>
          {t.family.map((f, i) => (
            <p key={i}>{f}</p>
          ))}
          <button className="pill" onClick={share}>
            {x.share}
          </button>
        </Box>
      </div>
    </main>
  );
}
