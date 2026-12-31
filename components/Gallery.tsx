/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useState } from "react";

// couple.jpg + public/photos/ folder-la irukkura photos
const PHOTOS = [
  "/couple.jpg",
  ...[1, 2, 3, 4, 5].map((n) => `/photos/${n}.jpg`),
];

export default function Gallery() {
  const [at, setAt] = useState(0);
  const [missing, setMissing] = useState<string[]>([]);
  const photos = PHOTOS.filter((p) => !missing.includes(p));

  useEffect(() => {
    // illaatha photo-va list-la irundhu eduthudum
    PHOTOS.forEach((src) => {
      const img = new Image();
      img.onerror = () =>
        setMissing((m) => (m.includes(src) ? m : [...m, src]));
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (photos.length < 2) return;
    const id = setInterval(() => setAt((i) => i + 1), 4000);
    return () => clearInterval(id);
  }, [photos.length, at]);

  if (!photos.length) return null;
  const current = at % photos.length;

  return (
    <>
      {/* mela irukkura thani photo box-a maraikkum (double aagaama) */}
      <style>{`
        .reveal:has(.ourphoto) { display: none; }
        /* cards maadhiri: ivory mat + rettai gold border */
        .gallery {
          width: min(28rem, 100%);
          aspect-ratio: 4 / 5;
          border: 1px solid #b8943f;
          border-radius: .5rem;
          outline: 1px solid #b8943f88;
          outline-offset: -9px;
          background: #fffcf5;
          box-shadow: 0 18px 40px #4a12202e;
        }
        /* photo frame fulla nirambum, gap illa */
        .gallery img {
          inset: 1rem;
          width: calc(100% - 2rem);
          height: calc(100% - 2rem);
          object-fit: cover;
          object-position: 50% 20%;
          border-radius: .25rem;
          scale: 1;
          transition: opacity 1.2s ease;
        }
      `}</style>
      <button
        className="gallery"
        onClick={() => setAt(at + 1)}
        aria-label="Next photo"
      >
        {photos.map((src, i) => (
          <img
            key={src}
            src={src}
            alt="Akash and Pushpalatha"
            className={i === current ? "on" : ""}
          />
        ))}
      </button>
    </>
  );
}
