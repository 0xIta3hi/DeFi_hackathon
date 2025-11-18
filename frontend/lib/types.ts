// Type definitions and utilities for the Balancer Charity Vault

export interface VaultStats {
  userShares: bigint;
  totalAssets: bigint;
  userBPTBalance: bigint;
}

export interface ContractConfig {
  vaultAddress: string;
  bptAddress: string;
  balAddress: string;
  gaugeAddress: string;
  publicGoodWallet: string;
  chainId: number;
}

export interface Transaction {
  hash: string;
  status: "pending" | "success" | "error";
  type: "deposit" | "withdraw" | "donate" | "approve";
  amount?: string;
  timestamp: number;
}

export interface UserPosition {
  shares: bigint;
  bptValue: bigint;
  estimatedRewards?: bigint;
}

export interface DepositParams {
  amount: string;
  userAddress: `0x${string}`;
}

export interface WithdrawParams {
  amount: string;
  userAddress: `0x${string}`;
}

export type ContractFunction = 
  | "deposit" 
  | "withdraw" 
  | "donateYield" 
  | "approve";

export interface TransactionState {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error?: Error;
}

// Utility functions

/**
 * Format a bigint value to a decimal string
 * @param value - The bigint value
 * @param decimals - Number of decimal places (default 18 for ETH)
 * @returns Formatted string
 */
export function formatBigInt(value: bigint, decimals: number = 18): string {
  if (!value) return "0";
  const divisor = BigInt(10) ** BigInt(decimals);
  const quotient = value / divisor;
  const remainder = value % divisor;
  
  if (remainder === 0n) {
    return quotient.toString();
  }
  
  const padded = remainder.toString().padStart(decimals, "0").replace(/0+$/, "");
  return `${quotient}.${padded}`;
}

/**
 * Parse a string amount to bigint
 * @param amount - String amount (e.g., "1.5")
 * @param decimals - Number of decimal places (default 18)
 * @returns Bigint value
 */
export function parseToBigInt(amount: string, decimals: number = 18): bigint {
  if (!amount || isNaN(Number(amount))) return BigInt(0);
  
  const [whole, fractional] = amount.split(".");
  const wholePart = BigInt(whole || 0);
  const divisor = BigInt(10) ** BigInt(decimals);
  
  if (!fractional) {
    return wholePart * divisor;
  }
  
  const fractionalPart = BigInt(
    fractional.padEnd(decimals, "0").slice(0, decimals)
  );
  return wholePart * divisor + fractionalPart;
}

/**
 * Check if an address is valid
 * @param address - Address to check
 * @returns True if valid
 */
export function isValidAddress(address: string): address is `0x${string}` {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Truncate address for display
 * @param address - Full address
 * @returns Truncated address (0x1234...5678)
 */
export function truncateAddress(address?: string): string {
  if (!address) return "0x...";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Calculate the fee amount
 * @param amount - Input amount
 * @param feePercentage - Fee percentage (0-100)
 * @returns Fee amount
 */
export function calculateFee(amount: bigint, feePercentage: number): bigint {
  return (amount * BigInt(Math.floor(feePercentage * 100))) / BigInt(10000);
}

/**
 * Get error message from contract error
 * @param error - Error object
 * @returns User-friendly error message
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (error.message.includes("insufficient balance")) {
      return "Insufficient balance";
    }
    if (error.message.includes("allowance")) {
      return "Insufficient allowance. Please approve first.";
    }
    if (error.message.includes("reverted")) {
      return "Transaction reverted. Check your parameters.";
    }
    return error.message;
  }
  return "An unknown error occurred";
}

/**
 * Compare two addresses (case-insensitive)
 * @param addr1 - First address
 * @param addr2 - Second address
 * @returns True if addresses match
 */
export function addressesEqual(
  addr1?: string,
  addr2?: string
): boolean {
  if (!addr1 || !addr2) return false;
  return addr1.toLowerCase() === addr2.toLowerCase();
}

/**
 * Wait for a specified time
 * @param ms - Milliseconds to wait
 * @returns Promise that resolves after ms
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Export constants

export const CHAIN_IDS = {
  ETHEREUM: 1,
  SEPOLIA: 11155111,
  POLYGON: 137,
  ARBITRUM: 42161,
  OPTIMISM: 10,
  BASE: 8453,
} as const;

export const CHAIN_NAMES: Record<number, string> = {
  1: "Ethereum",
  11155111: "Sepolia",
  137: "Polygon",
  42161: "Arbitrum",
  10: "Optimism",
  8453: "Base",
};

export const TOKEN_DECIMALS = {
  ETH: 18,
  USDC: 6,
  USDT: 6,
  DAI: 18,
  BAL: 18,
  BPT: 18,
} as const;
