"use client";

import { useState } from "react";
import { useWriteContract } from "wagmi";
import { parseUnits } from "viem";
import { VAULT_ADDRESS } from "@/lib/config";
import { BALANCER_CHARITY_VAULT_ABI } from "@/lib/contracts";

interface WithdrawFormProps {
  userAddress?: `0x${string}`;
}

export default function WithdrawForm({ userAddress }: WithdrawFormProps) {
  const [amount, setAmount] = useState("");
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const { writeContract: withdrawFromVault } = useWriteContract();

  const handleWithdraw = async () => {
    if (!userAddress || !amount) return;
    setIsWithdrawing(true);

    try {
      withdrawFromVault({
        address: VAULT_ADDRESS as `0x${string}`,
        abi: BALANCER_CHARITY_VAULT_ABI,
        functionName: "withdraw",
        args: [parseUnits(amount, 18), userAddress, userAddress],
        account: userAddress,
      });
    } catch (error) {
      console.error("Withdrawal failed:", error);
    } finally {
      setIsWithdrawing(false);
      setAmount("");
    }
  };

  return (
    <div className="bg-slate-700 rounded-lg p-6">
      <h3 className="text-2xl font-bold text-white mb-4">📤 Withdraw BPT</h3>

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
          Withdraw your BPT tokens and any accrued rewards. Your shares will be burned.
        </p>

        <button
          onClick={handleWithdraw}
          disabled={isWithdrawing || !amount}
          className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          {isWithdrawing ? "Withdrawing..." : "Withdraw"}
        </button>
      </div>
    </div>
  );
}
