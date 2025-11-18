"use client";

import { useState } from "react";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import DepositForm from "@/components/DepositForm";
import WithdrawForm from "@/components/WithdrawForm";
import DonateYieldButton from "@/components/DonateYieldButton";
import VaultStats from "@/components/VaultStats";
import {
  VAULT_ADDRESS,
  BPT_TOKEN_ADDRESS,
  BAL_TOKEN_ADDRESS,
} from "@/lib/config";
import { BALANCER_CHARITY_VAULT_ABI } from "@/lib/contracts";

export default function Home() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">(
    "deposit"
  );

  const { data: userShares } = useReadContract({
    address: VAULT_ADDRESS as `0x${string}`,
    abi: BALANCER_CHARITY_VAULT_ABI,
    functionName: "balanceOf",
    args: [address || "0x0"],
  });

  const { data: totalAssets } = useReadContract({
    address: VAULT_ADDRESS as `0x${string}`,
    abi: BALANCER_CHARITY_VAULT_ABI,
    functionName: "totalAssets",
  });

  return (
    <div className="space-y-8">
      {/* Connection Status */}
      <div className="flex justify-between items-center bg-slate-700 rounded-lg p-4">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">Wallet</h2>
          <p className="text-slate-300">
            {isConnected ? `Connected: ${address?.slice(0, 6)}...${address?.slice(-4)}` : "Not connected"}
          </p>
        </div>
        <ConnectButton />
      </div>

      {isConnected ? (
        <>
          {/* Vault Stats */}
          <VaultStats
            userShares={userShares}
            totalAssets={totalAssets}
            userAddress={address}
          />

          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab("deposit")}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === "deposit"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              Deposit BPT
            </button>
            <button
              onClick={() => setActiveTab("withdraw")}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === "withdraw"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              Withdraw BPT
            </button>
          </div>

          {/* Forms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeTab === "deposit" && (
              <DepositForm userAddress={address} />
            )}
            {activeTab === "withdraw" && (
              <WithdrawForm userAddress={address} />
            )}

            {/* Donate Yield Section */}
            <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                🎁 Donate Yield
              </h3>
              <p className="text-green-100 mb-6">
                Claim your BAL token rewards and donate them to help public good causes. Every donation makes a difference!
              </p>
              <DonateYieldButton userAddress={address} />
              
              <div className="mt-6 bg-green-800 rounded p-4">
                <p className="text-sm text-green-100">
                  <strong>How it works:</strong>
                  <br />
                  1. Your staked BPT earns BAL rewards in the gauge
                  <br />
                  2. Click the button to claim those rewards
                  <br />
                  3. 100% of rewards go to the public good wallet
                  <br />
                  4. Help fund charitable initiatives! 🌍
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-slate-700 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Welcome!</h3>
          <p className="text-slate-300 mb-6">
            Connect your wallet to start depositing BPT and earning rewards for charity.
          </p>
          <ConnectButton />
        </div>
      )}
    </div>
  );
}
