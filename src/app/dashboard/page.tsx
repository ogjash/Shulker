"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import WalletDashboard from "@/components/WalletDashboard";

const MNEMONIC_KEY = "shulker_mnemonic";

export default function DashboardPage() {
  const router = useRouter();
  const [mnemonic, setMnemonic] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(MNEMONIC_KEY);
    if (!saved) {
      router.replace("/");
    } else {
      setMnemonic(saved);
    }
  }, [router]);

  const handleReset = () => {
    localStorage.removeItem(MNEMONIC_KEY);
    router.replace("/");
  };

  if (!mnemonic) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-[#27272a] text-2xl">⬡</div>
      </div>
    );
  }

  return <WalletDashboard mnemonic={mnemonic} onReset={handleReset} />;
}
