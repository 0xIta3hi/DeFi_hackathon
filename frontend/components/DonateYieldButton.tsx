"use client";

import { useState } from "react";
import { useWriteContract } from "wagmi";
import { VAULT_ADDRESS } from "@/lib/config";
import { BALANCER_CHARITY_VAULT_ABI } from "@/lib/contracts";

interface DonateYieldButtonProps {
  userAddress?: `0x${string}`;
}

export default function DonateYieldButton({ userAddress }: DonateYieldButtonProps) {
  const [isDonating, setIsDonating] = useState(false);

  const { writeContract: donateYield } = useWriteContract();

  const handleDonate = async () => {
    if (!userAddress) return;
    setIsDonating(true);

    try {
      donateYield({
        address: VAULT_ADDRESS as `0x${string}`,
        abi: BALANCER_CHARITY_VAULT_ABI,
        functionName: "donateYield",
        args: [],
        account: userAddress,
      });
    } catch (error) {
      console.error("Donation failed:", error);
    } finally {
      setIsDonating(false);
    }
  };

  return (
    <button
      onClick={handleDonate}
      disabled={isDonating || !userAddress}
      className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors text-lg"
    >
      {isDonating ? "Processing..." : "🎁 Claim & Donate Rewards"}
    </button>
  );
}
