/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useState } from "react";

// Inga irukkura peyar-la public/photos/ folder-la photos podu
const PHOTOS = [
  "/photos/1.jpg",
  "/photos/2.jpg",
  "/photos/3.jpg",
  "/photos/4.jpg",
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
  );
}
