// Contract Addresses (Update these with your deployed addresses)
export const VAULT_ADDRESS = process.env.NEXT_PUBLIC_VAULT_ADDRESS || "";
export const BPT_TOKEN_ADDRESS = process.env.NEXT_PUBLIC_BPT_ADDRESS || "";
export const BAL_TOKEN_ADDRESS = process.env.NEXT_PUBLIC_BAL_ADDRESS || "";
export const GAUGE_ADDRESS = process.env.NEXT_PUBLIC_GAUGE_ADDRESS || "";
export const PUBLIC_GOOD_WALLET = process.env.NEXT_PUBLIC_PUBLIC_GOOD_WALLET || "";

// Chain ID
export const CHAIN_ID = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || "1");

// WalletConnect Project ID
export const WALLETCONNECT_PROJECT_ID =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "";
