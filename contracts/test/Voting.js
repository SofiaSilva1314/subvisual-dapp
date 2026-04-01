const { expect } = require("chai");

describe("Voting", function () {
  it("deve começar com 0 votos", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();

    expect((await voting.votesA()).toString()).to.equal("0");
    expect((await voting.votesB()).toString()).to.equal("0");
  });

  it("não deve deixar votar duas vezes", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();

    await voting.voteA();

    let erro = false;

    try {
      await voting.voteA();
    } catch (e) {
      erro = true;
    }

    expect(erro).to.equal(true);
  });
});