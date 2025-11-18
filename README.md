# 🤝 Balancer Charity Vault - Full-Stack dApp

A charitable Web3 application built for the Octant Hackathon. Users stake Balancer Pool Tokens (BPT) to earn BAL rewards, which are automatically donated to public good causes.

## 🎯 Project Overview

**The Problem**: Many users want to support public goods but don't have an easy way to do so while also earning yield on their assets.

**The Solution**: Balancer Charity Vault - A tokenized vault where:
1. Users deposit Balancer Pool Tokens (BPT)
2. The vault stakes their BPT in a Balancer Gauge
3. Users earn BAL token rewards
4. With a single click, earned BAL rewards go to a public good wallet
5. Users receive shares (bcV tokens) representing their stake

## 🏗 Architecture

### Smart Contract Layer (Solidity)
- **BalancerCharityVault.sol** - ERC4626 vault contract
  - Inherits from OpenZeppelin's ERC4626 standard
  - Implements deposit/withdrawal logic
  - Stakes BPT into Balancer Gauge
  - Claims and donates BAL rewards

### Frontend Layer (Next.js/React)
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **wagmi** - Ethereum React hooks for smart contract interaction
- **RainbowKit** - Beautiful wallet connection UI
- **Tailwind CSS** - Modern, responsive styling

## 📁 Project Structure

```
octant_project/
├── octant_project/                    # Solidity project
│   ├── src/
│   │   └── Counter.sol               # BalancerCharityVault contract
│   ├── test/
│   │   └── Counter.t.sol             # Foundry tests
│   ├── script/
│   │   └── BalancerCharityVault.s.sol # Deployment script
│   └── foundry.toml
├── frontend/                          # Next.js frontend
│   ├── app/
│   │   ├── layout.tsx                # Root layout with providers
│   │   └── page.tsx                  # Home page
│   ├── components/
│   │   ├── DepositForm.tsx           # Deposit interface
│   │   ├── WithdrawForm.tsx          # Withdraw interface
│   │   ├── DonateYieldButton.tsx     # Yield donation button
│   │   └── VaultStats.tsx            # Vault statistics
│   ├── lib/
│   │   ├── wagmi.ts                  # Wagmi config
│   │   ├── contracts.ts              # Contract ABIs
│   │   └── config.ts                 # App configuration
│   ├── styles/
│   │   └── globals.css               # Global styles
│   ├── .env.local                    # Environment variables
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── README.md
├── DEPLOYMENT_GUIDE.md               # Deployment instructions
└── README.md                          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Foundry (for contract development)
- MetaMask or another Web3 wallet
- Git

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/octant-charity-vault.git
cd octant_project
```

### 2. Deploy Smart Contract
```bash
cd octant_project

# Install dependencies (if needed)
forge install

# Set up environment variables
cp .env.example .env

# Deploy to testnet
forge script script/BalancerCharityVault.s.sol --rpc-url $RPC_URL --private-key $PRIVATE_KEY --broadcast
```

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

### 3. Setup Frontend
```bash
cd ../frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with deployed contract addresses

# Run development server
npm run dev
```

Visit http://localhost:3000

## 🔧 Smart Contract Details

### BalancerCharityVault

**Inheritance**: ERC4626 (Tokenized Vault)

**Constructor**
```solidity
constructor(
    address _bptAddress,           // Balancer Pool Token
    address _gaugeAddress,         // Balancer Gauge
    address _balTokenAddress,      // BAL Token
    address _publicGoodWallet      // Public good wallet
)
```

**Key Functions**

- `deposit(uint256 assets, address receiver)` → `uint256 shares`
  - Deposits BPT and receives vault shares (bcV)
  - Automatically stakes in gauge

- `withdraw(uint256 assets, address receiver, address owner)` → `uint256 shares`
  - Withdraws BPT and burns shares
  - Automatically unstakes from gauge

- `donateYield()` (External)
  - Claims BAL rewards from gauge
  - Transfers 100% to public good wallet
  - Callable by anyone

- `totalAssets()` → `uint256`
  - Returns total BPT staked in gauge

**Events**: All ERC4626 standard events

## 🎨 Frontend Features

### Dashboard
- **Wallet Connection**: Connect with MetaMask or WalletConnect
- **Vault Statistics**: View shares, total assets, and BPT balance
- **Real-time Updates**: Live data from smart contracts

### Deposit Interface
- Input BPT amount
- One-click approval (if needed)
- Deposit to vault
- Receive vault shares

### Withdraw Interface
- Input BPT amount to withdraw
- Burn corresponding shares
- Receive BPT back

### Yield Donation
- See current rewards status
- One-click to claim and donate BAL rewards
- Visual confirmation of donation

## 🧪 Testing

### Run Contract Tests
```bash
cd octant_project
forge test -v
```

### Test Coverage
```bash
forge coverage
```

### Manual Testing Checklist
- [ ] Deposit BPT → receive shares
- [ ] Withdraw BPT → burn shares
- [ ] Donate yield → BAL transfers to wallet
- [ ] Multiple deposits/withdrawals
- [ ] Partial withdrawal
- [ ] Redeem shares

## 📊 Key Metrics

- **Gas Optimized**: Uses ERC4626 standard for efficiency
- **Secure**: Inherited from OpenZeppelin contracts
- **Charitable**: 100% of yields donated
- **User-Friendly**: Simple, intuitive interface

## 🔐 Security Considerations

- Smart contract inherits from audited OpenZeppelin ERC4626
- No custom logic in critical functions
- Uses standard ERC20 interface
- Gauge interaction follows Balancer specs
- Frontend uses wagmi for safe contract interactions

### Recommendations for Production
- [ ] Smart contract audit
- [ ] Frontend security review
- [ ] Rate limiting on frontend
- [ ] Admin pause functionality
- [ ] Emergency withdrawal function

## 🌍 Supported Networks

Currently configured for:
- Sepolia Testnet (for testing)
- Ethereum Mainnet
- Polygon
- Optimism
- Arbitrum
- Base

(Update based on where Balancer is deployed)

## 📚 Technologies Used

### Smart Contracts
- Solidity ^0.8.20
- OpenZeppelin Contracts
- Forge/Foundry

### Frontend
- Next.js 14
- React 18
- TypeScript 5
- wagmi 2
- RainbowKit 2
- Tailwind CSS 3
- viem 2

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- **Balancer Protocol** - For the gauge and BAL token
- **OpenZeppelin** - For battle-tested contract standards
- **Octant** - For organizing this amazing hackathon
- **Wagmi & RainbowKit** - For excellent Web3 libraries

## 📞 Support & Questions

- **Smart Contract Questions**: Check [Balancer Docs](https://docs.balancer.fi/)
- **Frontend Questions**: See [wagmi Docs](https://wagmi.sh/) and [RainbowKit Docs](https://www.rainbowkit.com/)
- **General Help**: Open an issue in this repository

## 🎉 Next Steps

1. Deploy to testnet
2. Test thoroughly with real BPT and BAL tokens
3. Participate in Octant Hackathon
4. Gather community feedback
5. Plan future enhancements

### Future Enhancements
- [ ] Multi-gauge support
- [ ] Dynamic allocation strategies
- [ ] Governance token
- [ ] Fee sharing with partners
- [ ] Mobile app
- [ ] Analytics dashboard
- [ ] API for aggregators

---

**Built with ❤️ for the Octant Hackathon**
