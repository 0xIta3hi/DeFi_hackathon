"use client";

import { useState } from "react";
import { useWriteContract, useReadContract } from "wagmi";
import { parseUnits } from "viem";
import { VAULT_ADDRESS, BPT_TOKEN_ADDRESS } from "@/lib/config";
import { BALANCER_CHARITY_VAULT_ABI, ERC20_ABI } from "@/lib/contracts";

interface DepositFormProps {
  userAddress?: `0x${string}`;
}

export default function DepositForm({ userAddress }: DepositFormProps) {
  const [amount, setAmount] = useState("");
  const [isApproving, setIsApproving] = useState(false);
  const [isDepositing, setIsDepositing] = useState(false);

  const { data: allowance } = useReadContract({
    address: BPT_TOKEN_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "allowance",
    args: [userAddress || "0x0", VAULT_ADDRESS as `0x${string}`],
  });

  const { writeContract: approveToken } = useWriteContract();
  const { writeContract: depositToVault } = useWriteContract();

  const handleApprove = async () => {
    if (!userAddress || !amount) return;
    setIsApproving(true);

    try {
      approveToken({
        address: BPT_TOKEN_ADDRESS as `0x${string}`,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [VAULT_ADDRESS as `0x${string}`, parseUnits(amount, 18)],
        account: userAddress,
      });
    } catch (error) {
      console.error("Approval failed:", error);
    } finally {
      setIsApproving(false);
    }
  };

  const handleDeposit = async () => {
    if (!userAddress || !amount) return;
    setIsDepositing(true);

    try {
      depositToVault({
        address: VAULT_ADDRESS as `0x${string}`,
        abi: BALANCER_CHARITY_VAULT_ABI,
        functionName: "deposit",
        args: [parseUnits(amount, 18), userAddress],
        account: userAddress,
      });
    } catch (error) {
      console.error("Deposit failed:", error);
    } finally {
      setIsDepositing(false);
      setAmount("");
    }
  };

  const needsApproval = !allowance || allowance < parseUnits(amount || "0", 18);

  return (
    <div className="bg-slate-700 rounded-lg p-6">
      <h3 className="text-2xl font-bold text-white mb-4">📥 Deposit BPT</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Amount (BPT)
          </label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-600 text-white rounded px-4 py-2 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <p className="text-xs text-slate-400">
          Deposit your Balancer Pool Tokens to start earning BAL rewards!
        </p>

        <div className="flex gap-3">
          {needsApproval && (
            <button
              onClick={handleApprove}
              disabled={isApproving || !amount}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white font-semibold py-2 px-4 rounded transition-colors"
            >
              {isApproving ? "Approving..." : "Approve"}
            </button>
          )}
          <button
            onClick={handleDeposit}
            disabled={isDepositing || !amount || needsApproval}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold py-2 px-4 rounded transition-colors"
          >
            {isDepositing ? "Depositing..." : "Deposit"}
          </button>
        </div>
      </div>
    </div>
  );
}
