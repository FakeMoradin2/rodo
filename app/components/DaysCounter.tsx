"use client";

import { useEffect, useState } from "react";
import { FIRST_MESSAGE_DATE } from "../data/love";

function getDaysTogether(): number {
  const now = new Date();
  const diff = now.getTime() - FIRST_MESSAGE_DATE.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export default function DaysCounter() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(getDaysTogether());
  }, []);

  if (days === null) return null;

  return (
    <div className="glass-card mx-auto max-w-md px-8 py-6 text-center">
      <p className="font-script text-2xl text-rose-400 md:text-3xl">
        Llevamos juntos
      </p>
      <p className="mt-2 font-serif text-6xl font-bold text-rose-600 md:text-7xl">
        {days}
      </p>
      <p className="mt-1 font-serif text-lg text-rose-500/80">
        {days === 1 ? "día hermoso" : "días hermosos"}
      </p>
      <p className="mt-3 text-sm text-rose-400/70">
        desde el 15 de mayo 💌
      </p>
    </div>
  );
}
