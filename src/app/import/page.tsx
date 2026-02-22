"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ImportWallet from "@/components/ImportWallet";

const MNEMONIC_KEY = "shulker_mnemonic";

export default function ImportPage() {
  const router = useRouter();

  // Already has a wallet → go to dashboard
  useEffect(() => {
    const saved = localStorage.getItem(MNEMONIC_KEY);
    if (saved) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleImport = (phrase: string) => {
    localStorage.setItem(MNEMONIC_KEY, phrase);
    router.push("/dashboard");
  };

  return (
    <ImportWallet
      onImport={handleImport}
      onBack={() => router.push("/")}
    />
  );
}
