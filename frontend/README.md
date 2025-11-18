# Balancer Charity Vault Frontend

A Next.js/React frontend for the Balancer Charity Vault smart contract, built with `wagmi` and `RainbowKit`.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- MetaMask or another Web3 wallet

### Installation

```bash
npm install
# or
yarn install
```

### Configuration

1. Get a WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Update `.env.local` with:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - Your WalletConnect project ID
   - `NEXT_PUBLIC_VAULT_ADDRESS` - Deployed vault contract address
   - `NEXT_PUBLIC_BPT_ADDRESS` - Balancer Pool Token address
   - `NEXT_PUBLIC_BAL_ADDRESS` - BAL token address
   - `NEXT_PUBLIC_GAUGE_ADDRESS` - Balancer Gauge address
   - `NEXT_PUBLIC_PUBLIC_GOOD_WALLET` - Public good wallet address
   - `NEXT_PUBLIC_CHAIN_ID` - Chain ID (e.g., 11155111 for Sepolia)

### Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Project Structure

```
frontend/
├── app/
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/
│   ├── DepositForm.tsx    # Deposit form component
│   ├── WithdrawForm.tsx   # Withdraw form component
│   ├── DonateYieldButton.tsx # Donate yield button
│   └── VaultStats.tsx     # Vault statistics display
├── lib/
│   ├── wagmi.ts           # Wagmi configuration
│   ├── contracts.ts       # Contract ABIs
│   └── config.ts          # App configuration
├── styles/
│   └── globals.css        # Global styles
└── public/                # Static assets
```

## 🎯 Features

- **Connect Wallet**: Connect using MetaMask or WalletConnect
- **Deposit BPT**: Stake Balancer Pool Tokens in the vault
- **Withdraw BPT**: Withdraw staked tokens anytime
- **View Stats**: See your shares, vault total assets, and BPT balance
- **Donate Yield**: Claim BAL rewards and donate to public good wallet
- **Real-time Updates**: Live data from smart contracts

## 🔗 Smart Contract Integration

The frontend integrates with the `BalancerCharityVault` contract via wagmi hooks:

- `deposit(assets, receiver)` - Deposit BPT tokens
- `withdraw(assets, receiver, owner)` - Withdraw BPT tokens
- `donateYield()` - Claim and donate BAL rewards
- `balanceOf(account)` - Get user's vault shares
- `totalAssets()` - Get total staked BPT

## 🛠 Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **wagmi** - Ethereum React hooks
- **RainbowKit** - Wallet connection UI
- **Tailwind CSS** - Styling
- **viem** - Ethereum utilities

## 📝 Building for Production

```bash
npm run build
npm start
```

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT
