import { useState, useEffect } from "react";

/**
 * Custom hook to get the current date and time.
 * - date → "YYYY-MM-DD"
 * - time → "HH:MM" (24-hour format or localized)
 */
export const useDateToday = () => {
  const [dateTime, setDateTime] = useState(() => {
    const now = new Date();
    return {
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
  });

  useEffect(() => {
    // Optional: update every minute to keep it accurate
    const interval = setInterval(() => {
      const now = new Date();
      setDateTime({
        date: now.toISOString().split("T")[0],
        time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  return dateTime;
};
