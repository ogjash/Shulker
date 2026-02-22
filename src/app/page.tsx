"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LandingPage from "@/components/LandingPage";

const MNEMONIC_KEY = "shulker_mnemonic";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem(MNEMONIC_KEY);
    if (saved) {
      router.replace("/dashboard");
    }
  }, [router]);

  return (
    <LandingPage
      onSelect={(step) => {
        if (step === "create-phrase") router.push("/create");
        if (step === "import") router.push("/import");
      }}
    />
  );
}

