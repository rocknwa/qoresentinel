# CommunityGrantVault — Curated Historical Audit Excerpt

> Derived from an actual QoreSentinel AI audit of CommunityGrantVault.
> Curated and annotated for public demonstration; not an unedited private report or verified exploit certificate.

## Summary
The twelve-specialist audit engine and final judge analyzed an ETH vault with deposits, withdrawals and owner-authorized grants. The original AI output listed two candidate findings (Critical and High) and four additional leads. Severity labels describe model output, not independently verified exploit impact.

## AI-reported finding: High — Replayable grant signature
Location: claimGrant(uint256 amount, bytes signature)
Evidence: bytes32 digest = keccak256(abi.encodePacked(msg.sender, amount));
Attack path: A recipient with one valid owner signature can submit the same signature repeatedly. The signed message does not contain a nonce, expiry, chain identifier or verifying-contract address, and no used-authorization mapping prevents replay.
Potential impact: repeated authorized-looking payments may consume other depositors' ETH.
Remediation: use EIP-712 domain separation and a unique per-grant nonce that is included in the signed digest, then mark the nonce consumed before making the transfer.
Validation: Code-supported concern, subject to controlled proof-of-concept reproduction.

## AI-reported finding: Critical — Withdraw reentrancy (unverified)
Location: withdraw(uint256 amount)
Evidence: The function makes an external ETH call before reducing the caller's recorded balance.
The AI report claimed recursive calls could drain the vault. This impact was not independently established. Solidity ^0.8.24 includes checked subtraction; underflow during reentrant unwinding may revert the whole transaction and undo transfers.
Remediation: follow checks-effects-interactions and consider a reentrancy guard, but do not claim a successful drain without a reproducible exploit test.

## Other investigation leads
The original model also raised signature domain separation, signature parsing, gross-balance accounting and zero-value receive inconsistencies. These were leads, not independently verified issues.

## Note
This selected historical excerpt demonstrates report structure, investigation logic and remediation guidance, with additional validation notes. No private wallet report URL, user data or audit identifier is published.
