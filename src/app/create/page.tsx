"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import MnemonicDisplay from "@/components/MnemonicDisplay";

const MNEMONIC_KEY = "shulker_mnemonic";

export default function CreatePage() {
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem(MNEMONIC_KEY);
    if (saved) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleConfirm = (phrase: string) => {
    localStorage.setItem(MNEMONIC_KEY, phrase);
    router.push("/dashboard");
  };

  return (
    <MnemonicDisplay
      onConfirm={handleConfirm}
      onBack={() => router.push("/")}
    />
  );
}
