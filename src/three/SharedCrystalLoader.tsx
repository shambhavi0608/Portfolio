"use client";

import dynamic from "next/dynamic";

const SharedCrystalCanvas = dynamic(
  () =>
    import("@/three/SharedCrystalCanvas").then((mod) => ({
      default: mod.SharedCrystalCanvas,
    })),
  { ssr: false }
);

export function SharedCrystalLoader() {
  return <SharedCrystalCanvas />;
}
