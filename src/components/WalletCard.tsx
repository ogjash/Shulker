"use client";

import { useState, useEffect, useCallback } from "react";
import { Chain, WalletAccount } from "@/types/wallet";
import { getSolanaBalance, getEthereumBalance } from "@/lib/rpc";

import { IoSend } from "react-icons/io5";
import { FaArrowDownLong, FaEthereum } from "react-icons/fa6";
import { FaArrowRotateRight } from "react-icons/fa6";
import { LuCopy } from "react-icons/lu";
import { LuCopyCheck } from "react-icons/lu";
import { SiSolana } from "react-icons/si";


interface Props {
  wallet: WalletAccount;
  chain: Chain;
  onSend: (wallet: WalletAccount) => void;
}

export default function WalletCard({ wallet, chain, onSend }: Props) {
  const [balance, setBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const fetchBalance = useCallback(async () => {
    setLoading(true);
    const bal =
      chain === "solana"
        ? await getSolanaBalance(wallet.address)
        : await getEthereumBalance(wallet.address);
    setBalance(bal);
    setLoading(false);
  }, [wallet.address, chain]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  const handleCopy = () => {
    navigator.clipboard.writeText(wallet.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncate = (addr: string) =>
    `${addr.slice(0, 8)}...${addr.slice(-6)}`;

  const symbol = chain === "ethereum" ? "ETH" : "SOL";
  const isEth = chain === "ethereum";

  return (
    <div className="p-5 rounded-xl border border-[#27272a] bg-[#09090b] transition-all hover:border-[#3f3f46]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg border border-[#27272a] flex items-center justify-center text-[#a1a1aa] text-sm font-mono bg-[#18181b]">
            {isEth ? <FaEthereum/> : <SiSolana/>}
          </div>
          <div>
            <p className="text-xs text-[#71717a] font-medium">
              {isEth ? "Ethereum" : "Solana"} · Wallet {wallet.index + 1}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-[#a1a1aa] text-xs font-mono hover:text-white transition-colors"
              >
                {expanded ? wallet.address : truncate(wallet.address)}
              </button>
              <button
                onClick={handleCopy}
                className="text-[#52525b] hover:text-[#a1a1aa] transition-colors text-xs"
                title="Copy address"
              >
                {copied ? <LuCopyCheck/> : <LuCopy/>}
              </button>
            </div>
          </div>
        </div>

        <div className="text-right">
          {loading ? (
            <div className="flex flex-col items-end gap-1">
              <div className="h-5 w-20 bg-[#18181b] rounded animate-pulse" />
              <div className="h-3 w-10 bg-[#18181b] rounded animate-pulse" />
            </div>
          ) : (
            <div>
              <p className="text-white font-semibold text-base leading-tight">{balance}</p>
              <p className="text-[#52525b] text-xs">{symbol}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onSend(wallet)}
          className="flex-1 py-2 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#f4f4f5] transition-colors flex items-center justify-center gap-1.5"
        >
           <IoSend/> Send
        </button>
        <button
          onClick={handleCopy}
          className="flex-1 py-2 rounded-lg border border-[#27272a] text-[#a1a1aa] text-xs font-medium hover:border-[#3f3f46] hover:text-white transition-all flex items-center justify-center gap-1.5"
          title="Copy address to receive funds"
        >
          <FaArrowDownLong /> Receive
        </button>
        <button
          onClick={fetchBalance}
          className="px-3 py-2 rounded-lg border border-[#27272a] text-[#52525b] text-xs hover:border-[#3f3f46] hover:text-[#a1a1aa] transition-all"
          title="Refresh balance"
        >
          <FaArrowRotateRight />
        </button>
      </div>
    </div>
  );
}


