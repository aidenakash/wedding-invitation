"use client";
import { useState } from "react";
import { burst } from "./Extras";
import type { Lang } from "@/lib/wedding";

// RSVP varavendiya WhatsApp number: "91XXXXXXXXXX". Kaaliya irundha guest-e contact select pannuvaanga.
const PHONE = "";

const text = {
  en: {
    rsvp: "Will you join us?",
    name: "Your name",
    yes: "Yes, we will come",
    no: "Sorry, we cannot",
    count: "Guests",
    wish: "Write your wishes for the couple",
    send: "Send on WhatsApp",
    draw: "A blessing for you",
    need: "Please enter your name to send",
    quick: ["Wishing you a blessed life together!", "God bless your new home!"],
    pick: "Open a verse",
    rose: "Shower roses",
    roses: "roses showered by you",
    verses: [
      ["Let all your things be done with charity.", "1 Corinthians 16:14"],
      [
        "And above all these things put on charity, which is the bond of perfectness.",
        "Colossians 3:14",
      ],
      ["A threefold cord is not quickly broken.", "Ecclesiastes 4:12"],
    ],
  },
  ta: {
    rsvp: "நீங்கள் வருவீர்களா?",
    name: "உங்கள் பெயர்",
    yes: "ஆம், வருகிறோம்",
    no: "வர இயலவில்லை",
    count: "நபர்கள்",
    wish: "மணமக்களுக்கு உங்கள் வாழ்த்து",
    send: "WhatsApp-ல் அனுப்புக",
    draw: "உங்களுக்கு ஒரு ஆசீர்வாதம்",
    need: "அனுப்ப உங்கள் பெயரை எழுதுங்கள்",
    quick: [
      "இனிய இல்லற வாழ்த்துக்கள்!",
      "கர்த்தர் உங்கள் குடும்பத்தை ஆசீர்வதிப்பாராக!",
    ],
    pick: "வசனத்தைத் திறக்க",
    rose: "ரோஜா மழை",
    roses: "ரோஜாக்கள் தூவினீர்கள்",
    verses: [
      [
        "உங்கள் காரியங்களெல்லாம் அன்போடே செய்யப்படக்கடவது.",
        "1 கொரிந்தியர் 16:14",
      ],
      [
        "இவை எல்லாவற்றின்மேலும், பூரணசற்குணத்தின் கட்டாகிய அன்பைத் தரித்துக்கொள்ளுங்கள்.",
        "கொலோசெயர் 3:14",
      ],
      ["முப்புரிநூல் சீக்கிரமாய் அறாது.", "பிரசங்கி 4:12"],
    ],
  },
};

export default function Fun({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [name, setName] = useState("");
  const [coming, setComing] = useState(true);
  const [count, setCount] = useState(2);
  const [wish, setWish] = useState("");
  const [verse, setVerse] = useState(-1);
  const [roses, setRoses] = useState(0);

  const message = [
    "Akash weds Pushpalatha",
    name && `${t.name}: ${name}`,
    coming ? `${t.yes} (${t.count}: ${count})` : t.no,
    wish,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <div className="reveal wide">
        <section className="box fun">
          <h2 className="title gold">{t.rsvp}</h2>
          <input
            aria-label={t.name}
            placeholder={t.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="row">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                className="pill"
                aria-pressed={coming === v}
                onClick={() => setComing(v)}
              >
                {v ? t.yes : t.no}
              </button>
            ))}
          </div>
          {coming && (
            <div className="row">
              <span>{t.count}</span>
              <button
                className="pill"
                aria-label="-"
                onClick={() => setCount((c) => Math.max(1, c - 1))}
              >
                −
              </button>
              <b>{count}</b>
              <button
                className="pill"
                aria-label="+"
                onClick={() => setCount((c) => Math.min(10, c + 1))}
              >
                +
              </button>
            </div>
          )}
          <div className="row">
            {t.quick.map((q) => (
              <button key={q} className="chip" onClick={() => setWish(q)}>
                {q}
              </button>
            ))}
          </div>
          <textarea
            aria-label={t.wish}
            placeholder={t.wish}
            rows={3}
            value={wish}
            onChange={(e) => setWish(e.target.value)}
          />
          {name.trim() ? (
            <a
              className="pill solid send"
              href={`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.send}
            </a>
          ) : (
            <p className="hint">{t.need}</p>
          )}
        </section>
      </div>
      <div className="reveal">
        <section className="box">
          <h2 className="title gold">{t.draw}</h2>
          {verse >= 0 && (
            <div className="greet" key={`${lang}${verse}`}>
              <p>“{t.verses[verse][0]}”</p>
              <p className="gold">{t.verses[verse][1]}</p>
            </div>
          )}
          <button
            className="pill"
            onClick={() => setVerse((v) => (v + 1) % t.verses.length)}
          >
            {t.pick}
          </button>
        </section>
      </div>
      <div className="reveal">
        <section className="box">
          <h2 className="title gold">{t.rose}</h2>
          <button
            className="pill solid"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              burst(r.x + r.width / 2, r.y, 25);
              setRoses((n) => n + 25);
            }}
          >
            🌹 {t.rose}
          </button>
          <p aria-live="polite">{roses > 0 ? `${roses} ${t.roses}` : ""}</p>
        </section>
      </div>
      <style>{`
        .fun .chip { padding: .3rem .9rem; border: 1px dashed #b8943f; border-radius: 99px; font-size: .85rem; cursor: pointer; }
        .fun .send { width: min(22rem, 100%); }
        .fun .hint { font-size: .85rem; color: #8a6d24; }
        .fun input:focus, .fun textarea:focus { outline: 2px solid #b8943f; outline-offset: 1px; }
        .fun input, .fun textarea { width: min(22rem, 100%); padding: .6rem 1rem; border: 1px solid #b8943f88; border-radius: .5rem; background: #fff; text-align: center; font: inherit; font-size: 1rem; }
        .fun .row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: .6rem; }
        .fun .pill[aria-pressed="true"] { background: #6e1f33; color: #fff; }
      `}</style>
    </>
  );
}
