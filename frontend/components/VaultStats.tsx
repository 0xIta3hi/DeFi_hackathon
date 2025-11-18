"use client";

import { formatUnits } from "viem";
import { BALANCER_CHARITY_VAULT_ABI, ERC20_ABI } from "@/lib/contracts";
import { VAULT_ADDRESS, BPT_TOKEN_ADDRESS } from "@/lib/config";
import { useReadContract } from "wagmi";

interface VaultStatsProps {
  userShares?: bigint;
  totalAssets?: bigint;
  userAddress?: `0x${string}`;
}

export default function VaultStats({
  userShares,
  totalAssets,
  userAddress,
}: VaultStatsProps) {
  const { data: userBPTBalance } = useReadContract({
    address: BPT_TOKEN_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: [userAddress || "0x0"],
  });

  const { data: vaultName } = useReadContract({
    address: VAULT_ADDRESS as `0x${string}`,
    abi: BALANCER_CHARITY_VAULT_ABI,
    functionName: "name",
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* User Shares */}
      <div className="bg-blue-900 rounded-lg p-6 border border-blue-700">
        <h3 className="text-sm font-semibold text-blue-200 mb-2">Your Shares</h3>
        <p className="text-3xl font-bold text-white">
          {userShares ? parseFloat(formatUnits(userShares, 18)).toFixed(2) : "0.00"}
        </p>
        <p className="text-xs text-blue-300 mt-2">bcV tokens held</p>
      </div>

      {/* Total Assets */}
      <div className="bg-purple-900 rounded-lg p-6 border border-purple-700">
        <h3 className="text-sm font-semibold text-purple-200 mb-2">
          Total Assets in Vault
        </h3>
        <p className="text-3xl font-bold text-white">
          {totalAssets ? parseFloat(formatUnits(totalAssets, 18)).toFixed(2) : "0.00"}
        </p>
        <p className="text-xs text-purple-300 mt-2">BPT staked</p>
      </div>

      {/* User BPT Balance */}
      <div className="bg-green-900 rounded-lg p-6 border border-green-700">
        <h3 className="text-sm font-semibold text-green-200 mb-2">
          Your BPT Balance
        </h3>
        <p className="text-3xl font-bold text-white">
          {userBPTBalance
            ? parseFloat(formatUnits(userBPTBalance, 18)).toFixed(2)
            : "0.00"}
        </p>
        <p className="text-xs text-green-300 mt-2">available to deposit</p>
      </div>
    </div>
  );
}
