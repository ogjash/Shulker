export type Chain = "ethereum" | "solana";

export type AppStep = "create-phrase" | "import";

export interface WalletAccount {
  index: number;
  address: string;
}

export interface WalletState {
  mnemonic: string;
  ethereumWallets: WalletAccount[];
  solanaWallets: WalletAccount[];
}
