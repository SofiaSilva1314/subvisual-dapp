// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {

    uint public votesA;
    uint public votesB;

    mapping(address => bool) public hasVoted;

    function voteA() public {
        require(hasVoted[msg.sender] == false, "Already voted");

        votesA = votesA + 1;
        hasVoted[msg.sender] = true;
    }

    function voteB() public {
        require(hasVoted[msg.sender] == false, "Already voted");

        votesB = votesB + 1;
        hasVoted[msg.sender] = true;
    }

    function getVotes() public view returns (uint, uint) {
        return (votesA, votesB);
    }
}
