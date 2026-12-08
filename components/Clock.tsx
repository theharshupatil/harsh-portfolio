"use client";

import { useSyncExternalStore } from "react";

/* Live Mumbai time, HH:MM. Renders nothing on the server, so there is no mismatch. */

const format = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

const subscribe = (callback: () => void) => {
  const id = setInterval(callback, 15000);
  return () => clearInterval(id);
};

export default function Clock() {
  const time = useSyncExternalStore(subscribe, format, () => "");
  return <span className="clock">{time || "--:--"}</span>;
}
