"use client";

import dynamic from "next/dynamic";

// three.js is only needed on the client, and only once the hero is on screen.
const KeyboardCanvas = dynamic(() => import("@/components/keyboard-canvas"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="keyboard-band" />,
});

export default function KeyboardBand() {
  return <KeyboardCanvas />;
}
