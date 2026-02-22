"use client";

import { useState, useEffect } from "react";
import { generateMnemonic } from "@/lib/walletUtils";

import { FaArrowLeftLong } from "react-icons/fa6";
import { PiEye, PiEyeSlash } from "react-icons/pi";
import { FiAlertCircle } from "react-icons/fi";

interface Props {
  onConfirm: (mnemonic: string) => void;
  onBack: () => void;
}

export default function MnemonicDisplay({ onConfirm, onBack }: Props) {
  const [mnemonic, setMnemonic] = useState<string>("");
  const [words, setWords] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateMnemonic().then((m) => {
      setMnemonic(m);
      setWords(m.split(" "));
      setLoading(false);
    });
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(mnemonic);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <p className="text-[#71717a] text-sm">Generating secure wallet…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-2xl">
            <button
                onClick={onBack}
                className="flex items-center gap-1 text-[#71717a] hover:text-white mb-8 transition-colors text-sm"
            >
                <FaArrowLeftLong /> Back
            </button>

            <div className="mb-6">
                <h1 className="text-xl font-semibold text-white mb-1">
                    Secret Recovery Phrase
                </h1>
                <p className="text-[#71717a] text-xs">
                    Write these 12 words down in order and store them somewhere safe.
                </p>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg border border-[#27272a] bg-[#0c0c0e] mb-5">
                <span className="text-red-500 text-sm mt-0.5"><FiAlertCircle /></span>
                <div>
                    <p className="text-white text-xs font-medium">
                    Never share your recovery phrase
                    </p>
                    <p className="text-[#71717a] text-xs mt-0.5 leading-relaxed">
                    Anyone with these words has full access to your funds.
                    </p>
                </div>
            </div>

            <div className="relative p-5 rounded-xl border border-[#27272a] bg-[#18181b] mb-3">
                <div className="grid grid-cols-3 gap-2">
                    {words.map((word, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-2 p-2.5 rounded-lg bg-[#09090b] border border-[#27272a]"
                    >
                        <span className="text-[#52525b] text-xs font-mono w-4 text-right shrink-0">
                            {i + 1}.
                        </span>
                        <span
                        className={`text-sm font-medium transition-all ${
                            hidden
                            ? "blur-sm select-none text-[#3f3f46]"
                            : "text-white"
                        }`}
                        >
                            {word}
                        </span>
                    </div>
                    ))}
                </div>

                {hidden && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-[#18181b]/80 backdrop-blur-sm gap-3">
                        <p className="text-[#a1a1aa] text-xs">Click to reveal your phrase</p>
                        <button
                            onClick={() => setHidden(false)}
                            className="px-4 py-2 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#f4f4f5] transition-colors"
                        >
                            Reveal phrase
                        </button>
                    </div>
                )}
            </div>

            <div className="flex gap-2 mb-5">
                <button
                    onClick={handleCopy}
                    disabled={hidden}
                    className="flex-1 py-2 rounded-lg border border-[#27272a] text-[#a1a1aa] hover:text-white hover:border-[#3f3f46] transition-all text-xs flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {copied ? "✓ Copied" : "Copy phrase"}
                </button>
                <button
                    onClick={() => setHidden(!hidden)}
                    className="px-4 py-2 rounded-lg border border-[#27272a] text-[#a1a1aa] hover:text-white hover:border-[#3f3f46] transition-all text-xs"
                >
                    {hidden ? <PiEyeSlash className="size-4"/> : <PiEye className="size-4"/>}
                </button>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mb-5 p-4 rounded-lg border border-[#27272a] hover:border-[#3f3f46] transition-colors">
                <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-white shrink-0"
                />
                <span className="text-[#a1a1aa] text-xs leading-relaxed">
                    I have safely stored my recovery phrase. I understand that losing
                    it means permanent loss of access to my wallet.
                </span>
            </label>

            <button
                onClick={() => onConfirm(mnemonic)}
                disabled={!confirmed || hidden}
                className="w-full py-3 rounded-lg bg-white text-black font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f4f4f5] transition-colors"
            >
                {hidden
                    ? "Reveal your phrase to continue"
                    : !confirmed
                    ? "Confirm you've saved your phrase"
                    : "Create Wallet"}
            </button>
        </div>
    </div>
  );
}
