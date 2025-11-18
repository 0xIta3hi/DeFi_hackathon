"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { VAULT_ADDRESS, BPT_TOKEN_ADDRESS } from "@/lib/config";
import { BALANCER_CHARITY_VAULT_ABI, ERC20_ABI } from "@/lib/contracts";

export function useVaultStats(userAddress?: `0x${string}`) {
  const { data: userShares, isLoading: sharesLoading } = useReadContract({
    address: VAULT_ADDRESS as `0x${string}`,
    abi: BALANCER_CHARITY_VAULT_ABI,
    functionName: "balanceOf",
    args: [userAddress || "0x0"],
    query: {
      enabled: !!userAddress,
    },
  });

  const { data: totalAssets, isLoading: assetsLoading } = useReadContract({
    address: VAULT_ADDRESS as `0x${string}`,
    abi: BALANCER_CHARITY_VAULT_ABI,
    functionName: "totalAssets",
  });

  const { data: userBPTBalance, isLoading: bptLoading } = useReadContract({
    address: BPT_TOKEN_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: [userAddress || "0x0"],
    query: {
      enabled: !!userAddress,
    },
  });

  return {
    userShares,
    totalAssets,
    userBPTBalance,
    isLoading: sharesLoading || assetsLoading || bptLoading,
  };
}

export function useApproveToken(amount: string) {
  const { writeContract: approveToken, isPending: isApproving } =
    useWriteContract();

  const approve = (userAddress: `0x${string}`) => {
    if (!amount) return;
    
    approveToken({
      address: BPT_TOKEN_ADDRESS as `0x${string}`,
      abi: ERC20_ABI,
      functionName: "approve",
      args: [VAULT_ADDRESS as `0x${string}`, parseUnits(amount, 18)],
      account: userAddress,
    });
  };

  return { approve, isApproving };
}

export function useDeposit(amount: string) {
  const { writeContract: deposit, isPending: isDepositing } =
    useWriteContract();

  const handleDeposit = (userAddress: `0x${string}`) => {
    if (!amount) return;
    
    deposit({
      address: VAULT_ADDRESS as `0x${string}`,
      abi: BALANCER_CHARITY_VAULT_ABI,
      functionName: "deposit",
      args: [parseUnits(amount, 18), userAddress],
      account: userAddress,
    });
  };

  return { handleDeposit, isDepositing };
}

export function useWithdraw(amount: string) {
  const { writeContract: withdraw, isPending: isWithdrawing } =
    useWriteContract();

  const handleWithdraw = (userAddress: `0x${string}`) => {
    if (!amount) return;
    
    withdraw({
      address: VAULT_ADDRESS as `0x${string}`,
      abi: BALANCER_CHARITY_VAULT_ABI,
      functionName: "withdraw",
      args: [parseUnits(amount, 18), userAddress, userAddress],
      account: userAddress,
    });
  };

  return { handleWithdraw, isWithdrawing };
}

export function useDonateYield() {
  const { writeContract: donateYield, isPending: isDonating } =
    useWriteContract();

  const handleDonate = (userAddress: `0x${string}`) => {
    donateYield({
      address: VAULT_ADDRESS as `0x${string}`,
      abi: BALANCER_CHARITY_VAULT_ABI,
      functionName: "donateYield",
      args: [],
      account: userAddress,
    });
  };

  return { handleDonate, isDonating };
}
