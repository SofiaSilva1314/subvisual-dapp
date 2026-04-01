# Voting dApp

This project is a simple decentralized application (dApp) that allows users to vote between two options using a smart contract deployed on a local blockchain.
The goal of this project is to demonstrate core Web3 concepts such as wallet connection, smart contract interaction, and transaction handling in a clear and simple way.

## Features
* Connect wallet using MetaMask
* Vote for option A or option B
* Prevent users from voting more than once
* Display current vote results
* Interaction between frontend and smart contract

## Architecture
This project does not use a traditional backend.
Instead, it follows this architecture:

Frontend → MetaMask → Blockchain (Hardhat) → Smart Contract

* Frontend: Handles user interface and interactions
* MetaMask: Manages wallet connection and transaction signing
* Blockchain (Hardhat): Local Ethereum network used for development
* Smart Contract: Stores and controls voting logic

In this architecture, the smart contract replaces the traditional backend.

## How It Works

1. The user connects their wallet using MetaMask
2. The frontend connects to the blockchain using ethers.js
3. A contract instance is created using the contract address and ABI
4. The user clicks a button to vote
5. MetaMask asks for transaction confirmation
6. The transaction is sent to the blockchain
7. The smart contract updates the vote count
8. The frontend reads and displays updated results

## Wallet Behavior

The application connects to the currently selected account in MetaMask.
There is no wallet selector implemented in the frontend UI.

To switch accounts:

1. Open MetaMask
2. Select another account
3. Refresh the page
4. Click "Connect Wallet" again

This decision was made to keep the frontend simple and focused on core functionality.

## Smart Contract

Location:
contracts/contracts/Voting.sol

### Responsibilities

* Store vote counts
* Track which addresses have voted
* Prevent double voting

The contract was intentionally kept simple to ensure clarity, correctness, and ease of testing.

## Tests

The project includes automated tests for the smart contract using Hardhat and Chai.

Location:
contracts/test/Voting.js

### What is tested

* The contract starts with 0 votes
* A user cannot vote more than once

These tests ensure that:

* The contract behaves correctly
* The core logic is reliable

### How to run tests

---bash
cd contracts
npx hardhat test

Expected result:

2 passing

## Technical Decisions

This project was intentionally designed to be simple and focused.

* Simplicity over complexity
  The goal was to clearly demonstrate Web3 fundamentals rather than build a complex system

* Hardhat
  Used for local blockchain, deployment, and testing

* Ethers.js
  Used to interact with the smart contract from the frontend

* MetaMask
  Used as the wallet provider and transaction signer

* Vite
  Used for a fast and minimal frontend setup

## How to Run Locally

### 1. Start Hardhat node

---bash
cd contracts
npx hardhat node

### 2. Deploy the contract

---bash
npx hardhat run scripts/deploy.js --network localhost

Copy the contract address.

### 3. Setup MetaMask

Add a new network:

* Network Name: Hardhat Local
* RPC URL: http://127.0.0.1:8545
* Chain ID: 31337
* Currency Symbol: ETH

Import one of the test accounts using a private key from the Hardhat node.
### 4. Run the frontend

---bash
cd frontend
npm install
npm run dev

Open in browser:

http://localhost:5173

## How to Test

1. Click "Connect Wallet"
2. Approve MetaMask connection
3. Click "Vote A" or "Vote B"
4. Confirm the transaction
5. Verify that vote counts update

### Test double voting

* Vote once
* Try voting again with the same account
* The transaction should fail

### Test multiple users

* Switch account in MetaMask
* Refresh the page
* Connect again and vote

## Notes

* Uses a local Hardhat blockchain
* ETH is simulated (no real value)
* MetaMask is required to interact with the application
* If the node is restarted, the contract must be redeployed

## Author

Sofia Silva
