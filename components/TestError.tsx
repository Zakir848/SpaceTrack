"use client";

import { useState } from "react";

export default function TestError() {
  const [failed, setFailed] = useState(false);

  if (failed) throw new Error("Simulated crew failure");

  return (
    <button className="btn secondary" onClick={() => setFailed(true)}>
      Simulate crew error
    </button>
  );
}
