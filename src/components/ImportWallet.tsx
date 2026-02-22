"use client";

import { useState } from "react";
import { validateMnemonic } from "@/lib/walletUtils";
import { FaArrowLeftLong } from "react-icons/fa6";
import { GrValidate } from "react-icons/gr";
import { VscLoading } from "react-icons/vsc";


interface Props {
  onImport: (mnemonic: string) => void;
  onBack: () => void;
}

export default function ImportWallet({ onImport, onBack }: Props) {
  const [phrase, setPhrase] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const words = phrase.trim() ? phrase.trim().split(/\s+/) : [];
  const wordCount = words.length;
  const isValidLength = wordCount === 12 || wordCount === 24;

  const handleImport = async () => {
    if (!isValidLength) return;
    setLoading(true);
    setError("");

    const isValid = await validateMnemonic(phrase.trim());
    if (!isValid) {
      setError("Invalid recovery phrase. Please check your words and try again.");
      setLoading(false);
      return;
    }

    onImport(phrase.trim().toLowerCase());
    setLoading(false);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setPhrase(text.trim());
      setError("");
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-lg">
            <button
                onClick={onBack}
                className="flex items-center gap-1 text-[#71717a] hover:text-white mb-8 transition-colors text-sm"
            >
                <FaArrowLeftLong /> Back
            </button>

            <div className="mb-7">
                <h1 className="text-xl font-semibold text-white mb-1">Import Wallet</h1>
                <p className="text-[#71717a] text-xs">
                    Enter your 12 or 24-word secret recovery phrase to restore your wallet.
                </p>
            </div>

            <div className="p-5 rounded-xl border border-[#27272a] bg-[#18181b] mb-4">
                <div className="flex items-center justify-between mb-3">
                    <label className="text-xs text-[#a1a1aa] font-medium">Secret Recovery Phrase</label>
                    <button
                        onClick={handlePaste}
                        className="text-xs text-[#71717a] hover:text-white transition-colors"
                    >
                        Paste
                    </button>
                </div>

                <textarea
                    value={phrase}
                    onChange={(e) => { setPhrase(e.target.value); setError(""); }}
                    placeholder="word1 word2 word3 ..."
                    rows={4}
                    className="w-full bg-[#09090b] text-white rounded-lg p-3 border border-[#27272a] focus:border-[#52525b] focus:outline-none resize-none placeholder-[#3f3f46] text-sm leading-relaxed font-mono"
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                />
                <div className="flex justify-between mt-2 text-xs">
                    <span className="text-[#52525b]">
                        {wordCount > 0 ? `${wordCount} word${wordCount !== 1 ? "s" : ""}` : "0 words"}
                    </span>
                    {wordCount > 0 && (
                    isValidLength
                        ? <span className="text-white flex items-center gap-1"><GrValidate/> Valid length</span>
                        : <span className="text-[#71717a]">Need {wordCount < 12 ? 12 : 24} words</span>
                    )}
                </div>
            </div>

            {isValidLength && (
                <div className="grid grid-cols-4 gap-1.5 mb-4">
                    {words.map((word, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-[#18181b] border border-[#27272a]"
                    >
                        <span className="text-[#52525b] text-xs w-4 shrink-0">{i + 1}.</span>
                        <span className="text-[#a1a1aa] text-xs font-mono truncate">{word}</span>
                    </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 rounded-lg border border-[#27272a] bg-[#18181b] text-[#a1a1aa] text-xs">
                    {error}
                </div>
            )}

            <button
                onClick={handleImport}
                disabled={loading || !isValidLength}
                className="w-full py-3 rounded-lg bg-white text-black font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f4f4f5] transition-colors"
            >
                {loading ? <div className="flex items-center gap-1">Validating <VscLoading className="animate-spin"/></div> : "Import Wallet"}
            </button>
        </div>
    </div>
  );
}
