import { useEffect, useState } from "react";

function formatTime(date) {
  return date.toLocaleTimeString("en-GB", {
    hour12: false,
    timeZone: "Africa/Casablanca",
  });
}

function LiveClock() {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(formatTime(new Date()));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return <span>{time}</span>;
}

export default LiveClock;