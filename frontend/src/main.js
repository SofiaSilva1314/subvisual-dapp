import "./style.css";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0x2279B7A0a67DB372996a5FaB50D91eAA73d2eBe6";

const ABI = [
  "function votesA() view returns (uint256)",
  "function votesB() view returns (uint256)",
  "function voteA()",
  "function voteB()"
];

document.querySelector("#app").innerHTML = `
  <div>
    <h1>Voting dApp</h1>
    <button id="connectBtn">Connect Wallet</button>
    <p id="wallet">Not connected</p>

    <h2>Results</h2>
    <p>Votes A: <span id="votesA">0</span></p>
    <p>Votes B: <span id="votesB">0</span></p>

    <button id="voteABtn">Vote A</button>
    <button id="voteBBtn">Vote B</button>

    <p id="status"></p>
  </div>
`;

let provider;
let signer;
let contract;

async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask not found");
    return;
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  provider = new ethers.BrowserProvider(window.ethereum);
  signer = await provider.getSigner();
  contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

  const address = await signer.getAddress();
  document.getElementById("wallet").textContent = `Connected: ${address}`;

  await loadVotes();
}

async function loadVotes() {
  if (!contract) return;

  const a = await contract.votesA();
  const b = await contract.votesB();

  document.getElementById("votesA").textContent = a.toString();
  document.getElementById("votesB").textContent = b.toString();
}

async function voteA() {
  try {
    document.getElementById("status").textContent = "Sending vote A...";
    const tx = await contract.voteA();
    await tx.wait();
    document.getElementById("status").textContent = "Vote A confirmed";
    await loadVotes();
  } catch (error) {
    document.getElementById("status").textContent = "Error voting A";
    console.error(error);
  }
}

async function voteB() {
  try {
    document.getElementById("status").textContent = "Sending vote B...";
    const tx = await contract.voteB();
    await tx.wait();
    document.getElementById("status").textContent = "Vote B confirmed";
    await loadVotes();
  } catch (error) {
    document.getElementById("status").textContent = "Error voting B";
    console.error(error);
  }
}

document.getElementById("connectBtn").addEventListener("click", connectWallet);
document.getElementById("voteABtn").addEventListener("click", voteA);
document.getElementById("voteBBtn").addEventListener("click", voteB);