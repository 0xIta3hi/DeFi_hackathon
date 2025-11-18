// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {BalancerCharityVault, IGauge} from "../src/Counter.sol";
import {ERC20} from "../openzeppelin/contracts/token/ERC20/ERC20.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

// Mock ERC20 Token for testing
contract MockERC20 is ERC20 {
    constructor(string memory name, string memory symbol) ERC20(name, symbol) {}

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }

    function burn(address from, uint256 amount) external {
        _burn(from, amount);
    }
}

// Mock Gauge for testing
contract MockGauge is IGauge {
    IERC20 public bptToken;
    IERC20 public balToken;
    
    mapping(address => uint256) public balances;
    uint256 public claimRewardsAmount;

    constructor(address _bptToken, address _balToken) {
        bptToken = IERC20(_bptToken);
        balToken = IERC20(_balToken);
    }

    function balanceOf(address account) external view returns (uint256) {
        return balances[account];
    }

    function deposit(uint256 amount) external {
        require(bptToken.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        balances[msg.sender] += amount;
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        require(bptToken.transfer(msg.sender, amount), "Transfer failed");
    }

    function claim_rewards() external {
        if (claimRewardsAmount > 0) {
            MockERC20(address(balToken)).mint(msg.sender, claimRewardsAmount);
        }
    }

    function setClaimRewardsAmount(uint256 amount) external {
        claimRewardsAmount = amount;
    }
}

contract BalancerCharityVaultTest is Test {
    BalancerCharityVault public vault;
    MockERC20 public bptToken;
    MockERC20 public balToken;
    MockGauge public gauge;

    address public user = address(0x1);
    address public publicGoodWallet = address(0x2);

    function setUp() public {
        // Deploy mock tokens
        bptToken = new MockERC20("Balancer Pool Token", "BPT");
        balToken = new MockERC20("Balancer Token", "BAL");

        // Deploy mock gauge
        gauge = new MockGauge(address(bptToken), address(balToken));

        // Deploy vault
        vault = new BalancerCharityVault(
            address(bptToken),
            address(gauge),
            address(balToken),
            publicGoodWallet
        );

        // Mint BPT tokens to user
        bptToken.mint(user, 1000e18);

        // Approve vault to spend BPT
        vm.prank(user);
        bptToken.approve(address(vault), type(uint256).max);
    }

    function test_VaultInitialization() public {
        assertEq(address(vault.bpt()), address(bptToken));
        assertEq(address(vault.balancerGauge()), address(gauge));
        assertEq(address(vault.balToken()), address(balToken));
        assertEq(vault.publicGoodWallet(), publicGoodWallet);
    }

    function test_Deposit() public {
        uint256 depositAmount = 100e18;

        vm.prank(user);
        uint256 shares = vault.deposit(depositAmount, user);

        assertEq(shares, depositAmount); // 1:1 ratio initially
        assertEq(vault.balanceOf(user), shares);
        assertEq(vault.totalAssets(), depositAmount);
    }

    function test_Withdraw() public {
        uint256 depositAmount = 100e18;

        // Deposit
        vm.prank(user);
        uint256 shares = vault.deposit(depositAmount, user);

        // Withdraw
        vm.prank(user);
        uint256 assets = vault.withdraw(depositAmount, user, user);

        assertEq(assets, depositAmount);
        assertEq(vault.balanceOf(user), 0);
        assertEq(vault.totalAssets(), 0);
        assertEq(bptToken.balanceOf(user), 1000e18);
    }

    function test_TotalAssets() public {
        uint256 depositAmount = 100e18;

        vm.prank(user);
        vault.deposit(depositAmount, user);

        assertEq(vault.totalAssets(), depositAmount);
    }

    function test_DonateYield() public {
        uint256 depositAmount = 100e18;
        uint256 rewardsAmount = 50e18;

        // Deposit BPT
        vm.prank(user);
        vault.deposit(depositAmount, user);

        // Set rewards to be claimed
        gauge.setClaimRewardsAmount(rewardsAmount);

        // Call donateYield
        vault.donateYield();

        // Verify BAL tokens were transferred to public good wallet
        assertEq(balToken.balanceOf(publicGoodWallet), rewardsAmount);
    }

    function test_DonateYield_NoRewards() public {
        uint256 depositAmount = 100e18;

        // Deposit BPT
        vm.prank(user);
        vault.deposit(depositAmount, user);

        // Don't set any rewards (claimRewardsAmount = 0)
        // This should revert with "No BAL rewards to donate"
        vm.expectRevert("No BAL rewards to donate");
        vault.donateYield();
    }

    function test_DonateYield_MultipleClaimsAndDonations() public {
        uint256 depositAmount = 100e18;
        uint256 rewardsAmount1 = 50e18;
        uint256 rewardsAmount2 = 30e18;

        // Deposit BPT
        vm.prank(user);
        vault.deposit(depositAmount, user);

        // First donation
        gauge.setClaimRewardsAmount(rewardsAmount1);
        vault.donateYield();
        assertEq(balToken.balanceOf(publicGoodWallet), rewardsAmount1);

        // Second donation
        gauge.setClaimRewardsAmount(rewardsAmount2);
        vault.donateYield();
        assertEq(balToken.balanceOf(publicGoodWallet), rewardsAmount1 + rewardsAmount2);
    }

    function test_VaultShareTokenProperties() public {
        assertEq(vault.name(), "Balancer Charity Vault");
        assertEq(vault.symbol(), "bcV");
        assertEq(vault.decimals(), 18);
    }

    function test_MultipleUsersDeposit() public {
        address user2 = address(0x3);
        uint256 depositAmount = 100e18;

        // Mint BPT to user2
        bptToken.mint(user2, 1000e18);

        // User1 deposits
        vm.prank(user);
        vault.deposit(depositAmount, user);

        // User2 deposits
        vm.prank(user2);
        bptToken.approve(address(vault), type(uint256).max);
        vault.deposit(depositAmount, user2);

        assertEq(vault.totalAssets(), depositAmount * 2);
        assertEq(vault.balanceOf(user), depositAmount);
        assertEq(vault.balanceOf(user2), depositAmount);
    }

    function test_PartialWithdraw() public {
        uint256 depositAmount = 100e18;
        uint256 withdrawAmount = 60e18;

        vm.prank(user);
        vault.deposit(depositAmount, user);

        vm.prank(user);
        vault.withdraw(withdrawAmount, user, user);

        assertEq(vault.balanceOf(user), depositAmount - withdrawAmount);
        assertEq(vault.totalAssets(), depositAmount - withdrawAmount);
    }

    function test_Redeem() public {
        uint256 depositAmount = 100e18;

        vm.prank(user);
        uint256 shares = vault.deposit(depositAmount, user);

        vm.prank(user);
        uint256 assets = vault.redeem(shares, user, user);

        assertEq(assets, depositAmount);
        assertEq(vault.balanceOf(user), 0);
    }
}
