"use client";

import { Buffer } from "buffer";

const SOLANA_RPC = "https://api.mainnet-beta.solana.com";
const ETHEREUM_RPC = "https://cloudflare-eth.com";

export async function getSolanaBalance(address: string): Promise<string> {
  try {
    const { Connection, PublicKey, LAMPORTS_PER_SOL } = await import(
      "@solana/web3.js"
    );
    const connection = new Connection(SOLANA_RPC, "confirmed");
    const publicKey = new PublicKey(address);
    const balance = await connection.getBalance(publicKey);
    return (balance / LAMPORTS_PER_SOL).toFixed(4);
  } catch (err) {
    console.error("Solana balance error:", err);
    return "—";
  }
}

export async function getEthereumBalance(address: string): Promise<string> {
  try {
    const { ethers } = await import("ethers");
    const provider = new ethers.JsonRpcProvider(ETHEREUM_RPC);
    const balance = await provider.getBalance(address);
    return parseFloat(ethers.formatEther(balance)).toFixed(6);
  } catch (err) {
    console.error("Ethereum balance error:", err);
    return "—";
  }
}

export async function sendSolana(
  fromPrivateKeyHex: string,
  toAddress: string,
  amount: number
): Promise<string> {
  const {
    Connection,
    Keypair,
    PublicKey,
    Transaction,
    SystemProgram,
    LAMPORTS_PER_SOL,
    sendAndConfirmTransaction,
  } = await import("@solana/web3.js");

  const connection = new Connection(SOLANA_RPC, "confirmed");
  const secretKey = Buffer.from(fromPrivateKeyHex, "hex");
  const fromKeypair = Keypair.fromSecretKey(secretKey);
  const toPublicKey = new PublicKey(toAddress);

  const transaction = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: fromKeypair.publicKey,
      toPubkey: toPublicKey,
      lamports: Math.round(amount * LAMPORTS_PER_SOL),
    })
  );

  const signature = await sendAndConfirmTransaction(connection, transaction, [
    fromKeypair,
  ]);
  return signature;
}

export async function sendEthereum(
  fromPrivateKey: string,
  toAddress: string,
  amount: string
): Promise<string> {
  const { ethers } = await import("ethers");
  const provider = new ethers.JsonRpcProvider(ETHEREUM_RPC);
  const wallet = new ethers.Wallet(fromPrivateKey, provider);
  const tx = await wallet.sendTransaction({
    to: toAddress,
    value: ethers.parseEther(amount),
  });
  await tx.wait();
  return tx.hash;
}
