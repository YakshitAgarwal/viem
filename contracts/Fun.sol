//SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Fun {
    uint256 public x;

    constructor(uint256 _x) {
        x = _x;
    }

    function changeX(uint256 _x) external {
        x = _x;
    }
}
