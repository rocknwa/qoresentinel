# SimpleEscrow — Illustrative Smart-Contract Security Report

> This demonstration report is handcrafted; it is NOT a completed live QoreSentinel AI audit.

## Summary
A deliberately vulnerable buyer/seller escrow is used to demonstrate source evidence, attack-path reasoning, impact and remediation recommendations in a security report.

## Critical — Anyone can replace the seller
Location: SimpleEscrow.changeSeller(address)
Evidence: function changeSeller(address nextSeller) external { seller = nextSeller; }
Attack path: A third party invokes changeSeller(attacker), becomes the new seller, then invokes release() and receives the escrow balance.
Impact: a malicious address can redirect and withdraw escrowed ETH.
Remediation: restrict seller changes to a mutually authorized process and prevent unilateral changes once funds are deposited.

## High — Seller can unilaterally release escrow
Location: SimpleEscrow.release()
Evidence: require(msg.sender == buyer || msg.sender == seller, "Unauthorized");
Attack path: The seller calls release() before the buyer approves delivery. The code explicitly allows the seller to self-release.
Impact: premature payment if the intended policy requires buyer approval.
Remediation: implement explicit escrow states, buyer confirmation and a clearly documented dispute path.

## Solidity excerpt (intentionally vulnerable)
pragma solidity ^0.8.24;
contract SimpleEscrow {
  address public buyer;
  address public seller;
  constructor(address initialSeller) payable { buyer = msg.sender; seller = initialSeller; }
  function changeSeller(address nextSeller) external { seller = nextSeller; }
  function release() external {
    require(msg.sender == buyer || msg.sender == seller, "Unauthorized");
    (bool ok, ) = payable(seller).call{value: address(this).balance}("");
    require(ok, "Payment failed");
  }
}

## Suggested checks
Reproduce the issues using local test accounts and add regression tests before considering a fix complete.

## Provenance
This is an illustrative report format example, not a paid or free AI model output and not a historical QoreSentinel audit job.
