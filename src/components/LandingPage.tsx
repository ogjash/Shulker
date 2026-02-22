"use client";

import Image from "next/image";
import { AppStep } from "@/types/wallet";

import { LuImport } from "react-icons/lu";
import { IoCreateOutline } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { ImSpades } from "react-icons/im";


interface Props {
    onSelect: (step: AppStep) => void;
}


export default function LandingPage({ onSelect }: Props) {
    return (
        <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center p-6">
            <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                    <Image
                        src="/logo.svg"
                        alt="Shulker"
                        width={50}
                        height={50}
                        className="rounded-lg"
                    />
                    <h1 className="text-4xl font-bold text-white tracking-tight">
                        Shulker
                    </h1>
                </div>
                <p className="flex text-[#71717a] text-sm max-w-xs mx-auto leading-relaxed">
                The only crypto wallet you need for Ethereum and Solana.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-xl mb-10">
                <button
                onClick={() => onSelect("create-phrase")}
                className="group p-6 rounded-xl border border-[#27272a] bg-[#09090b] hover:bg-[#18181b] hover:border-[#3f3f46] transition-all duration-200 text-left cursor-pointer"
                >
                    <div className="w-9 h-9 rounded-lg border border-[#27272a] flex items-center justify-center text-white text-base mb-4">
                        <IoCreateOutline />
                    </div>
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                        Create New Wallet
                    </h2>
                    <p className="text-[#71717a] text-xs leading-relaxed mb-4">
                        Generate a fresh 12-word recovery phrase and derive Ethereum and
                        Solana wallets.
                    </p>
                    <span className="inline-flex items-center gap-1 text-[#a1a1aa] text-xs group-hover:text-white transition-colors">
                        Get started{" "}
                        <span className="group-hover:translate-x-0.5 transition-transform inline-block">
                        <FaArrowRightLong />
                        </span>
                    </span>
                </button>

                <button
                onClick={() => onSelect("import")}
                className="group p-6 rounded-xl border border-[#27272a] bg-[#09090b] hover:bg-[#18181b] hover:border-[#3f3f46] transition-all duration-200 text-left cursor-pointer"
                >
                    <div className="w-9 h-9 rounded-lg border border-[#27272a] flex items-center justify-center text-white text-base mb-4">
                        <LuImport />
                    </div>
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                        Import Wallet
                    </h2>
                    <p className="text-[#71717a] text-xs leading-relaxed mb-4">
                        Restore an existing wallet using your 12 or 24-word secret recovery
                        phrase.
                    </p>
                    <span className="inline-flex items-center gap-1 text-[#a1a1aa] text-xs group-hover:text-white transition-colors">
                        Import now{" "}
                        <span className="group-hover:translate-x-0.5 transition-transform inline-block">
                        <FaArrowRightLong />
                        </span>
                    </span>
                </button>
            </div>

            <p className="flex items-center gap-1 text-xs text-[#3f3f46] text-center max-w-sm">
                Made with love by Jashan <ImSpades/>
            </p>
            
        </div>
    );
}
