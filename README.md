# Balancer Charity Vault 🤝⛓️

### _ERC4626-Compliant Yield Donation Protocol_

Balancer Charity Vault is a decentralized finance (DeFi) application that transforms idle assets into a perpetual engine for social good. Built for the **Octant Hackathon**, it allows users to stake **Balancer Pool Tokens (BPT)** to earn yields that are automatically routed to verified public good wallets.

## 🎯 The Economic Model

Most charitable giving is a "one-and-done" transaction. Balancer Charity Vault introduces **yield-based philanthropy**:

1. **Principal Preservation:** Users maintain 100% ownership of their deposited BPT.
    
2. **Automated Harvesting:** The vault interacts with Balancer Gauges to stake tokens and earn BAL rewards.
    
3. **Permissionless Donation:** The `donateYield()` function allows anyone to trigger the transfer of accrued rewards to the designated public good wallet, ensuring transparency.
    

## 🏗️ Architecture & Tech Stack

### **Smart Contracts (Solidity)**

- **Standard:** **ERC4626 (Tokenized Vaults)**. This ensures the vault is instantly compatible with the wider DeFi ecosystem (yield aggregators, dashboards).
    
- **Integration:** Direct interface with **Balancer V2 Gauges** for staking and reward claiming.
    
- **Security:** Inherits from OpenZeppelin’s battle-tested libraries for `SafeERC20` and `ReentrancyGuard`.
    

### **Frontend (Web3 Interface)**

- **Framework:** Next.js 14 (App Router) + TypeScript.
    
- **Providers:** `wagmi` and `viem` for robust contract interactions; `RainbowKit` for seamless wallet onboarding.
    
- **UI:** Tailwind CSS with a focus on "Clarity over Complexity."
    

## 🔐 Security & Auditing Considerations

Security is the paramount concern for any asset-holding vault:

- **Zero-Custom Logic:** We strictly adhere to the ERC4626 standard, minimizing the attack surface by avoiding "novel" accounting logic.
    
- **Reentrancy Protection:** All state-changing functions (`deposit`, `withdraw`, `donate`) are protected by non-reentrant modifiers.
    
- **External Calls:** All interactions with the Balancer Gauge use `SafeERC20` to prevent issues with non-standard token returns.
    

## 🚀 Deployment & Local Development

### **Foundry Setup**

```
cd smart-contracts
forge install
forge test # Runs comprehensive suite including edge-case withdrawals
```

### **Frontend Setup**

```
cd frontend
npm install
npm run dev
```

## 🌍 Impact Vision

By tokenizing the vault (issuing `bcV` tokens), we allow users to hold a "receipt of good" in their wallet. Future versions will explore "Soulbound Tokens" (SBTs) to represent a user's total impact history within the protocol.

_Built with ❤️ for the Octant Hackathon. Supporting Public Goods through DeFi._
