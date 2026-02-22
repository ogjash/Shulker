"use client";

import { Buffer } from "buffer";

export async function generateMnemonic(): Promise<string> {
  const bip39 = await import("bip39");
  return bip39.generateMnemonic(128); // 12 words
}

export async function validateMnemonic(mnemonic: string): Promise<boolean> {
  const bip39 = await import("bip39");
  return bip39.validateMnemonic(mnemonic.trim().toLowerCase());
}

export async function deriveEthereumWallet(
  mnemonic: string,
  index: number
): Promise<{ address: string; privateKey: string }> {
  const { ethers } = await import("ethers");
  const hdNode = ethers.HDNodeWallet.fromPhrase(
    mnemonic.trim(),
    undefined,
    `m/44'/60'/0'/0/${index}`
  );
  return {
    address: hdNode.address,
    privateKey: hdNode.privateKey,
  };
}

export async function deriveSolanaWallet(
  mnemonic: string,
  index: number
): Promise<{ address: string; privateKey: string }> {
  const bip39 = await import("bip39");
  const { derivePath } = await import("ed25519-hd-key");
  const { Keypair } = await import("@solana/web3.js");

  const seed = bip39.mnemonicToSeedSync(mnemonic.trim());
  const path = `m/44'/501'/${index}'/0'`;
  const derived = derivePath(path, seed.toString("hex"));
  const keypair = Keypair.fromSeed(derived.key);

  return {
    address: keypair.publicKey.toBase58(),
    privateKey: Buffer.from(keypair.secretKey).toString("hex"),
  };
}
