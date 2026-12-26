import { useEffect, useState } from "react";

const DAY = 24 * 60 * 60 * 1000;
const INDIA = 5.5 * 60 * 60 * 1000; // days are counted by the calendar in India (UTC+5:30)
const dayNumber = (time: number) => Math.floor((time + INDIA) / DAY);

/** "Only 8 days to go", counted down to the event day. Shows nothing once the day has passed. */
export function DaysLeft({ startsAt }: { startsAt: string }) {
  // Worked out in the browser only, so a page prepared earlier never shows an old number
  const [days, setDays] = useState<number>();
  useEffect(() => {
    const update = () => setDays(dayNumber(Date.parse(startsAt)) - dayNumber(Date.now()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [startsAt]);

  if (days === undefined || Number.isNaN(days) || days < 0) return null;
  return (
    <p className="days-left">
      {days === 0 ? "It's today!" : days === 1 ? "It's tomorrow!" : `Only ${days} days to go`}
    </p>
  );
}
