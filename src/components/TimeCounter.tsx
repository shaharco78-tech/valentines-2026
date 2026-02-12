'use client';
import { useState, useEffect } from 'react';

// עדכן כאן את תאריך ההתחלה המדויק שלכם (שנה, חודש-1, יום)
// שים לב: חודשים ב-JS מתחילים מ-0 (יוני = 6)
const startDate = new Date(2025, 6, 21); 

export default function TimeCounter() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const TimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center bg-white/20 backdrop-blur-md rounded-lg p-2 w-16 sm:w-20 border border-white/30">
      <span className="text-2xl sm:text-3xl font-bold text-white drop-shadow-sm">{String(value).padStart(2, '0')}</span>
      <span className="text-xs text-white/80 uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <div className="flex gap-2 mt-4 justify-center z-20 relative">
      <TimeBox value={timeLeft.days} label="ימים" />
      <TimeBox value={timeLeft.hours} label="שעות" />
      <TimeBox value={timeLeft.minutes} label="דקות" />
      <TimeBox value={timeLeft.seconds} label="שניות" />
    </div>
  );
}