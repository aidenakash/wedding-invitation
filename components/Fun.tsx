"use client";
import { useState } from "react";
import { burst } from "./Extras";
import Couple from "./Couple";
import type { Lang } from "@/lib/wedding";

const text = {
  en: {
    bubble: "Come and bless us!",
    hello: "Dear family & friends",
    wish: "Your presence and prayers are our greatest gift. Please come with your family and bless us.",
    verse:
      "This is the day which the Lord hath made; we will rejoice and be glad in it.",
    ref: "Psalm 118:24",
    bless: "Bless us ♥",
    thanks: "Thank you! See you at the wedding.",
  },
  ta: {
    bubble: "வாங்க, வந்து ஆசீர்வதியுங்க!",
    hello: "அன்பான உறவினர்களே, நண்பர்களே",
    wish: "உங்கள் வருகையும் ஜெபமுமே எங்களுக்குப் பெரிய பரிசு. குடும்பத்துடன் வந்து எங்களை ஆசீர்வதியுங்கள்.",
    verse: "இது கர்த்தர் உண்டுபண்ணின நாள்; இதிலே களிகூர்ந்து மகிழக்கடவோம்.",
    ref: "சங்கீதம் 118:24",
    bless: "ஆசீர்வதிக்க ♥",
    thanks: "நன்றி! திருமணத்தில் சந்திப்போம்.",
  },
};

export default function Fun({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [blessed, setBlessed] = useState(false);

  return (
    <div className="reveal wide">
      <section className="box fun">
        <p className="bubble">{t.bubble}</p>
        {/* 13 pose maarum couple */}
        <Couple />
        <h2 className="title gold">{t.hello}</h2>
        <p>{t.wish}</p>
        <p>
          <em>“{t.verse}”</em>
        </p>
        <p className="gold">{t.ref}</p>
        <button
          className="pill solid"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            burst(r.x + r.width / 2, r.y, 40);
            setBlessed(true);
          }}
        >
          {t.bless}
        </button>
        <p aria-live="polite">{blessed ? t.thanks : ""}</p>
      </section>
    </div>
  );
}

// CSS
export function FunStyle() {
  return null;
}
