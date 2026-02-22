"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Chain, WalletAccount } from "@/types/wallet";
import { deriveEthereumWallet, deriveSolanaWallet } from "@/lib/walletUtils";
import WalletCard from "./WalletCard";
import SendModal from "./SendModal";
import { FaEthereum, FaPlus } from "react-icons/fa6";
import { SiSolana } from "react-icons/si";
import { LuCopy, LuCopyCheck } from "react-icons/lu";

interface Props {
  mnemonic: string;
  onReset: () => void;
}

const ETH_COUNT_KEY = "shulker_eth_count";
const SOL_COUNT_KEY = "shulker_sol_count";

export default function WalletDashboard({ mnemonic, onReset }: Props) {
  const [activeChain, setActiveChain] = useState<Chain>("ethereum");
  const [ethWallets, setEthWallets] = useState<WalletAccount[]>([]);
  const [solWallets, setSolWallets] = useState<WalletAccount[]>([]);
  const [addingWallet, setAddingWallet] = useState(false);
  const [sendWallet, setSendWallet] = useState<WalletAccount | null>(null);
  const [phraseVisible, setPhraseVisible] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const init = async () => {
      const ethCount = parseInt(
        localStorage.getItem(ETH_COUNT_KEY) ?? "1",
        10
      );
      const solCount = parseInt(
        localStorage.getItem(SOL_COUNT_KEY) ?? "1",
        10
      );

      const [ethResults, solResults] = await Promise.all([
        Promise.all(
          Array.from({ length: ethCount }, (_, i) =>
            deriveEthereumWallet(mnemonic, i).then((w) => ({
              index: i,
              address: w.address,
            }))
          )
        ),
        Promise.all(
          Array.from({ length: solCount }, (_, i) =>
            deriveSolanaWallet(mnemonic, i).then((w) => ({
              index: i,
              address: w.address,
            }))
          )
        ),
      ]);

      setEthWallets(ethResults);
      setSolWallets(solResults);
      setInitializing(false);
    };

    init();
  }, [mnemonic]);

  const addWallet = async () => {
    setAddingWallet(true);
    if (activeChain === "ethereum") {
      const next = ethWallets.length;
      const { address } = await deriveEthereumWallet(mnemonic, next);
      const newWallets = [...ethWallets, { index: next, address }];
      setEthWallets(newWallets);
      localStorage.setItem(ETH_COUNT_KEY, String(newWallets.length));
    } else {
      const next = solWallets.length;
      const { address } = await deriveSolanaWallet(mnemonic, next);
      const newWallets = [...solWallets, { index: next, address }];
      setSolWallets(newWallets);
      localStorage.setItem(SOL_COUNT_KEY, String(newWallets.length));
    }
    setAddingWallet(false);
  };

  const handleReset = () => {
    localStorage.removeItem(ETH_COUNT_KEY);
    localStorage.removeItem(SOL_COUNT_KEY);
    onReset();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(mnemonic);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const wallets = activeChain === "ethereum" ? ethWallets : solWallets;
  const mnemonicWords = mnemonic.split(" ");

  return (
    <div className="min-h-screen bg-[#09090b]">
      <header className="border-b border-[#27272a] sticky top-0 z-30 bg-[#09090b]/95 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image src="/logo.svg" alt="Shulker" width={28} height={28} className="rounded-md" />
            <span className="text-white text-sm font-semibold tracking-tight">Shulker</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPhraseVisible(!phraseVisible)}
              className={`text-xs border rounded-md px-3 py-1.5 transition-all ${
                phraseVisible
                  ? "border-[#3f3f46] text-white bg-[#18181b]"
                  : "border-[#27272a] text-[#71717a] hover:text-white hover:border-[#3f3f46]"
              }`}
            >
              Recovery phrase
            </button>
            <button
              onClick={handleReset}
              className="text-xs text-[#52525b] hover:text-[#a1a1aa] transition-colors px-2 py-1.5"
            >
              Disconnect
            </button>
          </div>
        </div>
      </header>

      {phraseVisible && (
        <div className="border-b border-[#27272a] bg-[#18181b]">
          <div className="max-w-2xl mx-auto px-5 py-4">
            <div className="flex">
                <p className="w-full text-[#71717a] text-xs mb-3">
                Keep this secret — never share with anyone
                </p>
                <button
                    onClick={handleCopy}
                    className="flex justify-end w-full text-[#a1a1aa] hover:text-white transition-all text-xs"
                >
                    {copied ? <LuCopyCheck className="size-4"/> : <LuCopy className="size-4"/>}
                </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {mnemonicWords.map((word, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-[#09090b] border border-[#27272a]"
                >
                  <span className="text-[#3f3f46] text-xs w-4 shrink-0 text-right">{i + 1}.</span>
                  <span className="text-[#a1a1aa] text-xs font-mono truncate">{word}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="max-w-2xl mx-auto px-5 py-7">
        <div className="flex gap-1 p-1 bg-[#18181b] border border-[#27272a] rounded-lg mb-7 w-fit">
          {(["ethereum", "solana"] as Chain[]).map((chain) => (
            <button
              key={chain}
              onClick={() => setActiveChain(chain)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-all ${
                activeChain === chain
                  ? "bg-white text-black shadow-sm"
                  : "text-[#71717a] hover:text-white"
              }`}
            >
              <span>{chain === "ethereum" ? <FaEthereum/> : <SiSolana/>}</span>
              <span className="capitalize">{chain}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeChain === chain ? "bg-black/10 text-black" : "bg-[#27272a] text-[#71717a]"
                }`}
              >
                {chain === "ethereum" ? ethWallets.length : solWallets.length}
              </span>
            </button>
          ))}
        </div>

        {initializing ? (
          <div className="flex flex-col gap-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-24 rounded-xl bg-[#18181b] border border-[#27272a] animate-pulse"
              />
            ))}
          </div>
        ) : wallets.length === 0 ? (
          <div className="text-center py-12 text-[#52525b] text-sm">No wallets yet</div>
        ) : (
          <div className="flex flex-col gap-3">
            {wallets.map((wallet) => (
              <WalletCard
                key={`${activeChain}-${wallet.index}`}
                wallet={wallet}
                chain={activeChain}
                onSend={setSendWallet}
              />
            ))}
          </div>
        )}

        {!initializing && (
          <button
            onClick={addWallet}
            disabled={addingWallet}
            className="mt-4 w-full py-3 rounded-xl border border-dashed border-[#27272a] text-[#52525b] hover:border-[#3f3f46] hover:text-[#a1a1aa] transition-all text-xs flex items-center justify-center gap-2 disabled:cursor-not-allowed"
          >
            {addingWallet ? "Deriving wallet…" : <div className="flex items-center gap-1"><FaPlus/>Add {activeChain === "ethereum" ? "Ethereum" : "Solana"} wallet</div>}
          </button>
        )}

      </main>

      {sendWallet && (
        <SendModal
          wallet={sendWallet}
          chain={activeChain}
          mnemonic={mnemonic}
          onClose={() => setSendWallet(null)}
        />
      )}
    </div>
  );
}
