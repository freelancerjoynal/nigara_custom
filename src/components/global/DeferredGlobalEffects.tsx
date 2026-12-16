"use client";

import dynamic from "next/dynamic";

const Atmosphere = dynamic(() => import("./Atmosphere"), { ssr: false });
const LanguagePrompt = dynamic(() => import("./LanguagePrompt"), { ssr: false });

export default function DeferredGlobalEffects() {
  return (
    <>
      <Atmosphere />
      <LanguagePrompt />
    </>
  );
}
