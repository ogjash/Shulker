"use client";

import { useState } from "react";
import { Chain, WalletAccount } from "@/types/wallet";
import { sendSolana, sendEthereum } from "@/lib/rpc";
import { deriveEthereumWallet, deriveSolanaWallet } from "@/lib/walletUtils";
import { FaEthereum } from "react-icons/fa6";
import { SiSolana } from "react-icons/si";
import { RxCross2 } from "react-icons/rx";
import { FiAlertCircle } from "react-icons/fi";

interface Props {
  wallet: WalletAccount;
  chain: Chain;
  mnemonic: string;
  onClose: () => void;
}

type Status = "idle" | "sending" | "success" | "error";

export default function SendModal({ wallet, chain, mnemonic, onClose }: Props) {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [txHash, setTxHash] = useState("");
  const [error, setError] = useState("");

  const isEth = chain === "ethereum";
  const symbol = isEth ? "ETH" : "SOL";
  const explorerBase = isEth
    ? "https://etherscan.io/tx/"
    : "https://solscan.io/tx/";

  const handleSend = async () => {
    if (!to.trim() || !amount.trim()) return;
    setStatus("sending");
    setError("");

    try {
      let hash: string;
      if (isEth) {
        const { privateKey } = await deriveEthereumWallet(mnemonic, wallet.index);
        hash = await sendEthereum(privateKey, to.trim(), amount.trim());
      } else {
        const { privateKey } = await deriveSolanaWallet(mnemonic, wallet.index);
        hash = await sendSolana(privateKey, to.trim(), parseFloat(amount));
      }
      setTxHash(hash);
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Transaction failed.");
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#09090b] border border-[#27272a] rounded-xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg border border-[#27272a] bg-[#18181b] flex items-center justify-center text-[#a1a1aa] text-sm">
                    {isEth ? <FaEthereum/> : <SiSolana/>}
                </div>
                <h2 className="text-white text-sm font-semibold">Send {symbol}</h2>
            </div>
          <button
            onClick={onClose}
            className="text-[#52525b] hover:text-white transition-colors w-7 h-7 flex items-center justify-center rounded-md hover:bg-[#18181b] text-xs"
          >
            <RxCross2 className="size-4"/>
          </button>
        </div>

        {status === "success" ? (
            <div className="text-center py-4">
                <p className="text-white font-semibold mb-1">Transaction sent</p>
                <p className="text-[#71717a] text-xs mb-5">Broadcast to the network successfully.</p>
                <div className="p-3 rounded-lg border border-[#27272a] bg-[#18181b] mb-5">
                <p className="text-xs text-[#52525b] mb-1">Transaction hash</p>
                <p className="text-[#a1a1aa] text-xs font-mono break-all">{txHash}</p>
            </div>
            <div className="flex gap-2">
                <a
                    href={`${explorerBase}${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-lg border border-[#27272a] text-[#a1a1aa] text-xs hover:border-[#3f3f46] hover:text-white transition-all"
                >
                    View on explorer ↗
                </a>
                <button
                    onClick={onClose}
                    className="flex-1 py-2.5 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#f4f4f5] transition-colors"
                >
                    Done
                </button>
            </div>
      </div>
        ) : (
          <>
            <div className="mb-4">
              <label className="block text-[#71717a] text-xs mb-2">From · Wallet {wallet.index + 1}</label>
              <div className="p-3 rounded-lg bg-[#18181b] border border-[#27272a] text-[#52525b] text-xs font-mono break-all">
                {wallet.address}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[#71717a] text-xs mb-2">To address</label>
              <input
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder={isEth ? "0x..." : "Solana address..."}
                className="w-full p-3 rounded-lg bg-[#18181b] border border-[#27272a] focus:border-[#52525b] focus:outline-none text-white text-xs placeholder-[#3f3f46] font-mono"
                autoComplete="off"
                spellCheck={false}
              />
            </div>

            <div className="mb-5">
              <label className="block text-[#71717a] text-xs mb-2">Amount ({symbol})</label>
              <div className="relative">
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  type="number"
                  step="0.000001"
                  min="0"
                  className="w-full p-3 pr-12 rounded-lg bg-[#18181b] border border-[#27272a] focus:border-[#52525b] focus:outline-none text-white text-xs placeholder-[#3f3f46]"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52525b] text-xs">{symbol}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-lg border border-[#27272a] bg-[#0c0c0e] mb-4">
              <span className="text-red-500 text-xs"><FiAlertCircle/></span>
              <p className="text-[#71717a] text-xs leading-relaxed">
                This sends real {symbol} on mainnet. Transactions are irreversible.
              </p>
            </div>

            {status === "error" && (
              <div className="mb-4 p-3 rounded-lg border border-[#27272a] bg-[#18181b] text-[#a1a1aa] text-xs">{error}</div>
            )}

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-lg border border-[#27272a] text-[#a1a1aa] hover:text-white hover:border-[#3f3f46] transition-all text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                disabled={!to.trim() || !amount.trim() || status === "sending"}
                className="flex-1 py-2.5 rounded-lg bg-white text-black font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f4f4f5] transition-colors text-xs"
              >
                {status === "sending" ? "Sending…" : `Send ${symbol}`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

