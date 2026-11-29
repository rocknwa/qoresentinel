# QoreSentinel Roadmap

**Current milestone (November 2026): working end-to-end Diana testnet dApp.** QoreSentinel's Next.js frontend, FastAPI backend, PostgreSQL persistence and QoreChain integrations are connected. A wallet-owned audit was submitted, saved and successfully attested from the browser on 28 November 2026; the report digest was confirmed on Diana testnet in EVM transaction `0x4ba2f6d45ce7afe5a0eef16c34f820d4528a29149890633860e38e79e9f2a958` against contract `0x457962c68d6F3BeaAdAF47456402F57Fb40Fc6BF`.

## Completed on Diana testnet

- **Wallet onboarding and access:** QoreX native wallet connection, extension-install guidance, unlock/network error handling, wallet-approved hybrid native authentication, session restoration, low-balance checks and faucet guidance.
- **Smart-contract auditing:** Solidity paste/file/ZIP ingestion, persistent wallet-owned projects, twelve specialist security agents and final judge, job progress, generated Markdown reports, report-derived finding summaries, private audit history and follow-up discussion.
- **Post-quantum readiness:** QoreScan cryptographic inventory, source evidence, algorithm classification, generated CycloneDX 1.6 CBOM and report exports.
- **On-chain verification:** Hybrid-signature transaction evidence, deployed Diana attestation contract, and successfully confirmed browser-initiated SHA-256 audit-report publication.
- **Integrated testnet operations:** Free/Pro allowances enforced server-side, native fUSD payment intents and on-chain verification logic, persistent subscriptions and transaction views.

The application is operational as a **testnet MVP with a complete integrated user journey**. This does not mean every security finding is proven or that production deployment has already occurred.

## Phase 1 — QoreChain mainnet migration and Claude API integration

**One coordinated mainnet release.** QoreSentinel's Diana testnet MVP continues using the currently configured cost-conscious/free-tier models. Because Claude API inference is paid, **the planned upgrade to Anthropic Claude as the primary audit provider is coupled to mainnet migration**, rather than being introduced as an additional testnet operating cost. Neither the paid-Claude rollout nor a QoreChain mainnet deployment is claimed as complete.

### Mainnet AI auditing and quality

- Move the twelve specialist agents and final judge to the **paid Anthropic Claude API** for production audits at mainnet launch.
- Upgrade and validate the existing Anthropic adapter with a currently supported Claude model, response handling, timeouts, token budgets, provider failover and secure server-side credentials.
- Introduce model-level cost/usage controls and benchmark against known vulnerable and fixed Solidity contracts, tracking false positives, missed findings, severity agreement and evidence quality.
- Require stronger review and reproducible exploit evidence for material security claims; model output alone must not be treated as proof of exploitability.

### Mainnet infrastructure and security

- Review wallet authentication, ownership checks, payment processing, report publication and the attestation Solidity contract before mainnet use.
- Replace disposable testnet publisher credentials with production-grade key custody, restricted publisher permissions and operational safeguards.
- Validate QoreX, native hybrid signing, EVM authorization windows, RPCs and transaction verification for the intended QoreChain mainnet network.
- Deploy and verify a **separate mainnet attestation contract** and publish its actual address and transaction evidence only after successful deployment.
- Update chain-specific addresses, fees, confirmation rules, explorers, wallet prompts, payment assets, pricing and treasury; remove reliance on testnet faucet and testnet fUSD assumptions.
- Complete load, security, recovery and end-to-end regression testing; publish deployment and rollback procedures, and keep testnet and mainnet histories distinct.

**Exit milestone:** A security-reviewed, operational QoreChain mainnet release with paid Claude as the primary auditing provider and measured improvements in audit quality.

## Phase 2 — Fuzzing, automated contract and GitHub security monitoring

**Future expansion after the mainnet release.** Extend QoreSentinel from on-demand audits into continuously monitored smart-contract security workflows.

- **Automated fuzzing and invariant tests:** Generate and run Solidity fuzz/property-based test campaigns, exercise transaction sequences and edge cases, reproduce potential exploits and connect failing test cases to relevant audit findings.
- **Live deployed-contract checks:** Let users register deployed contract addresses and networks; retrieve available verified source and bytecode, periodically reanalyze changes and monitor proxy implementation upgrades or other contract changes when detectable.
- **GitHub smart-contract security checks:** With explicit repository authorization, scan Solidity code in connected GitHub repositories on relevant commits, pull requests or scheduled checks; compare results against earlier scans to surface newly introduced vulnerabilities.
- **Actionable security alerts:** Notify project owners when new high-priority findings, suspicious contract changes or significant security regressions are detected. Support severity-based filtering, deduplication, alert history and user-controlled notification channels.
- **Reproducible evidence:** Attach source/commit or contract-version references and test evidence to findings, distinguishing unverified model suggestions from reproducible issues.

**Exit milestone:** Opt-in continuous security checks with reproducible results and actionable alerts. Monitoring does not guarantee detection of every vulnerability.

## Phase 3 — Broader security intelligence and developer experience

- Improve cross-model finding consistency, developer remediation guidance and audit reproducibility.
- Expand PQC inventory coverage and track cryptographic migration progress over time.
- Enhance reporting, integration ergonomics and operational resilience based on verified production usage.

No fixed launch date is promised. Roadmap priorities are subject to testing, security review, provider availability and QoreChain network readiness.

**Working product:** https://qoresentinel.vercel.app  
**Demo:** https://youtu.be/CSMvaQGLfg0  
**Architecture and testnet evidence:** [README.md](README.md)  
**AI provenance and provider disclosure:** [AI_USAGE.md](AI_USAGE.md)
