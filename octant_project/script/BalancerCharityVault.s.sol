pragma solidity ^0.8.20;

import {Script} from "forge-std/Script.sol";
import {BalancerCharityVault} from "../src/Counter.sol";

contract DeployBalancerCharityVault is Script {
    function setUp() public {}

    function run() external {
        vm.startBroadcast();

        // TODO: Replace with actual addresses for your target chain
        address bptAddress = 0x0000000000000000000000000000000000000000;
        address gaugeAddress = 0x0000000000000000000000000000000000000000;
        address balTokenAddress = 0x0000000000000000000000000000000000000000;
        address publicGoodWallet = 0x0000000000000000000000000000000000000000;

        BalancerCharityVault vault = new BalancerCharityVault(
            bptAddress,
            gaugeAddress,
            balTokenAddress,
            publicGoodWallet
        );

        vm.stopBroadcast();
    }
}
