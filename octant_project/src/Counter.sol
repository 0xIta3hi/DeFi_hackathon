
pragma solidity ^0.8.20;

import {IERC20} from "../../lib/openzeppelin-contracts/contracts/token/ERC20/IERC20.sol";

interface IGauge {
    function balanceOf(address account) external view returns (uint256);
    function deposit(uint256 amount) external;
    function withdraw(uint256 amount) external;
    function claim_rewards() external;
}

contract BalancerCharityVault {

    IERC20 public immutable bpt;
    IERC20 public immutable balToken;
    IGauge public immutable balancerGauge;
    address public publicGoodWallet;

    mapping(address => uint256) public balanceOf;
    uint256 public totalSupply;

    string public name = "Balancer Charity Vault";
    string public symbol = "bcV";
    uint8 public decimals = 18;

    constructor(
        address _bptAddress,    
        address _gaugeAddress,
        address _balTokenAddress,
        address _publicGoodWallet
    ) {
        bpt = IERC20(_bptAddress);
        balancerGauge = IGauge(_gaugeAddress);
        balToken = IERC20(_balTokenAddress);
        publicGoodWallet = _publicGoodWallet;
    }

    function totalAssets() public view returns (uint256) {
        return balancerGauge.balanceOf(address(this));
    }

    function deposit(uint256 assets) external returns (uint256 shares) {
        require(assets > 0, "Cannot deposit 0");
        
        // Transfer BPT from user to contract
        bpt.transferFrom(msg.sender, address(this), assets);
        
        // Approve and stake in gauge
        bpt.approve(address(balancerGauge), assets);
        balancerGauge.deposit(assets);
        
        // Mint shares (1:1 ratio for simplicity)
        shares = assets;
        balanceOf[msg.sender] += shares;
        totalSupply += shares;
        
        return shares;
    }

    function withdraw(uint256 assets) external returns (uint256 shares) {
        require(assets > 0, "Cannot withdraw 0");
        
        // Calculate shares to burn (1:1 ratio)
        shares = assets;
        require(balanceOf[msg.sender] >= shares, "Insufficient balance");
        
        // Burn shares
        balanceOf[msg.sender] -= shares;
        totalSupply -= shares;
        
        // Unstake from gauge
        balancerGauge.withdraw(assets);
        
        // Transfer BPT back to user
        bpt.transfer(msg.sender, assets);
        
        return shares;
    }

    /// @notice Claims BAL rewards from the gauge and donates them to the public good wallet
    function donateYield() external {
        // Claim BAL rewards from the gauge
        balancerGauge.claim_rewards();
        
        // Get the current BAL balance of this contract
        uint256 balBalance = balToken.balanceOf(address(this));
        
        // Transfer 100% of BAL tokens to the public good wallet
        require(balBalance > 0, "No BAL rewards to donate");
        balToken.transfer(publicGoodWallet, balBalance);
    }
}