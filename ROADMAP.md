# QoreSentinel Roadmap

**Current milestone (November 2026): working end-to-end Diana testnet dApp.** QoreSentinel's Next.js frontend, FastAPI backend, PostgreSQL persistence and QoreChain integrations are connected. A wallet-owned audit was submitted, saved and successfully attested from the browser on 28 November 2026; the report digest was confirmed on Diana testnet in EVM transaction `0x4ba2f6d45ce7afe5a0eef16c34f820d4528a29149890633860e38e79e9f2a958` against contract `0x457962c68d6F3BeaAdAF47456402F57Fb40Fc6BF`.

## Completed on Diana testnet

- **Wallet onboarding and access:** QoreX native wallet connection, extension-install guidance, unlock/network error handling, wallet-approved hybrid native authentication, session restoration, low-balance checks and faucet guidance.
- **Smart-contract auditing:** Solidity paste/file/ZIP ingestion, persistent wallet-owned projects, twelve specialist security agents and final judge, job progress, generated Markdown reports, report-derived finding summaries, private audit history and follow-up discussion.
- **Post-quantum readiness:** QoreScan cryptographic inventory, source evidence, algorithm classification, generated CycloneDX 1.6 CBOM and report exports.
- **On-chain verification:** Hybrid-signature transaction evidence, deployed Diana attestation contract, and successfully confirmed browser-initiated SHA-256 audit-report publication.
- **Integrated testnet operations:** Free/Pro allowances enforced server-side, native fUSD payment intents and on-chain verification logic, persistent subscriptions and transaction views.

The application is operational as a **testnet MVP with a complete integrated user journey**. This does not mean every security finding is proven or that production deployment has already occurred.

## Phase 1 — Claude API as the primary audit engine

**Planned, not yet deployed as the primary production model.**

- Replace reliance on current free-tier inference providers with the paid **Anthropic Claude API** for the twelve specialists and final judge.
- Upgrade the existing Anthropic adapter to a currently supported Claude model and verify request formats, response handling, token budgets, timeout behavior and fallback policy.
- Track model version, token consumption, provider errors, cost and latency; protect provider credentials server-side.
- Compare Claude-generated findings with the current pipeline on a reproducible benchmark set; track false positives, missed bugs, severity agreement and evidence quality.
- Add reproducible proof-of-concept and regression tests for material findings, plus a secondary review path for critical/high claims.

**Exit milestone:** Measured improvement in audit quality and a reliable, cost-controlled paid-model workflow. Claude integration alone does not guarantee secure or correct audits.

## Phase 2 — Production security and reliability

- Independent review of wallet authentication, wallet-scoped API authorization, Solidity source ingestion, billing logic and deployed attestation contract.
- Production-grade signer/key management for the attestation publisher; prevent testnet development keys or recovery codes from being carried into production.
- Load tests, background job recovery, rate limiting, observability and operational incident handling.
- Verified backup and recovery procedures for persistent project, audit and subscription records.
- End-to-end regression coverage for contract submissions, report access, PQC scans, hybrid verification, attestations and payments.

**Exit milestone:** Documented security review results, passing integration tests and an operational readiness checklist.

## Phase 3 — QoreChain mainnet migration

- Validate QoreX compatibility, native hybrid signing, authorization windows and RPC behavior on the intended QoreChain mainnet before production rollout.
- Deploy and verify a **new mainnet attestation contract** with production publisher permissions and separately documented contract addresses and transaction evidence.
- Move network-specific settings—RPC endpoints, EVM chain ID, native denominations, explorers, fees, transaction confirmations and wallet-network prompts—from Diana testnet to mainnet as appropriate.
- Replace testnet-only faucet assumptions and confirm the real mainnet payment asset, pricing, treasury and settlement policies before enabling paid subscriptions.
- Run the complete workflow against mainnet-safe fixtures, verify on-chain reads/writes and protect existing testnet history from accidental cross-network mixing.
- Publish deployment notes, rollback/recovery procedures and security disclosures.

**Exit milestone:** An independently reviewed, auditable and operational QoreChain mainnet release. **Mainnet is a future milestone; QoreSentinel currently runs on Diana testnet.**

## Phase 4 — Post-launch development

- Improve cross-model finding consistency, developer remediation guidance and audit reproducibility.
- Extend PQC inventory coverage and track cryptographic migration status over time.
- Expand operational monitoring, API performance and user-facing reporting based on verified usage.

No fixed launch date is promised. Roadmap priorities are subject to testing, security review, provider availability and QoreChain network readiness.

**Working product:** https://qoresentinel.vercel.app  
**Demo:** https://youtu.be/CSMvaQGLfg0  
**Architecture and testnet evidence:** [README.md](README.md)  
**AI provenance and provider disclosure:** [AI_USAGE.md](AI_USAGE.md)
