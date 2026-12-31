"use client";
import { useEffect, useState } from "react";

export default function Countdown({
  date,
  units,
}: {
  date: string;
  units: string[];
}) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () =>
      setLeft(Math.max(0, new Date(date).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [date]);

  if (left === null) return <div className="count" />;

  // muhurtham neram vandha appuram
  if (left === 0)
    return (
      <p className="title gold">
        {units[0] === "Days" ? "Happily married ♥" : "திருமணம் இனிதே நடந்தது ♥"}
      </p>
    );

  const values = [
    Math.floor(left / 86_400_000),
    Math.floor(left / 3_600_000) % 24,
    Math.floor(left / 60_000) % 60,
    Math.floor(left / 1000) % 60,
  ];

  return (
    <div className="count">
      {values.map((v, i) => (
        <div key={i}>
          <b>{String(v).padStart(2, "0")}</b>
          <span>{units[i]}</span>
        </div>
      ))}
    </div>
  );
}
