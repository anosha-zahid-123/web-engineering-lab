"use client";

import { useState } from "react";

export default function BookButton({ day }: { day: string }) {
  const [booked, setBooked] = useState(false);

  return (
    <button onClick={() => setBooked(!booked)}>
      {booked ? "Cancel" : "Select"}
    </button>
  );
}
