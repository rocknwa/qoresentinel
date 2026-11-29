# QoreSentinel on-chain audit attestations

This standalone Hardhat 3 module adds a publisher-controlled, read-only-verifiable **SHA-256 audit report anchor** to QoreSentinel, with no changes to native `qor1` treasury payments. It does not prove an AI audit is correct, nor does it replace human review. The contract publishes **only** the 32-byte SHA-256 digest of the exact Markdown report bytes and a timestamp. Wallet identity, report ownership, and entitlement remain enforced by FastAPI.

**Status: Deployed and exercised on QoreChain Diana testnet.** The Solidity publisher contract is `0x457962c68d6F3BeaAdAF47456402F57Fb40Fc6BF` (EVM chain ID `9800`); the first manual CLI report attestation was confirmed on **27 November 2026**. Before any testnet EVM transaction, a coin-60 (Ethereum-derived) account needs a registered ML-DSA-87 key and a hybrid-signed EVM window. A standard coin-118-only `qor1` treasury account is not interchangeable with an EVM signing account.

## Official scaffolder and active onchain implementation

The repository retains **both** the original output of the official QoreChain Hardhat CLI in [`qs-scaffold/`](../qs-scaffold/README.md) and QoreSentinel's live product implementation in **`onchain/`**. We generated the starter on 28 November 2026:

```bash
npx create-qorechain-dapp@0.14.0 qs-scaffold --template hardhat --network testnet --package-manager pnpm
```

The active project *predates* this CLI run, and its `scripts/window.ts` was adapted from the official [Workshop 1 Apache-2.0 helper](UPSTREAM_LICENSE). Both projects follow the same Hardhat 3, viem, Ignition, QoreChain SDK v0.14.x and Diana chain `9800` approach. Their roles are different:

| Area | Generated `qs-scaffold/` (reference) | Active `onchain/` (deployed on Diana testnet) |
| --- | --- | --- |
| Contract | `Counter.sol` sample | `QoreSentinelAttestation.sol` |
| Ignition deploy module | `Counter.ts` | `QoreSentinelAttestation.ts` |
| Tests | Counter unit tests | Publisher access, report digest and attestation tests |
| SDK / EVM package | `@qorechain/sdk`, `@qorechain/evm` | Same SDK / EVM package family |
| Hybrid authorization | `scripts/window.ts` with registered ML-DSA-87 key and hybrid-signed `openEvmWindowMsg` | Adapted `scripts/window.ts` for the project's hybrid EVM authorization |
| Network | Diana `9800` plus sample mainnet `9801` config | Diana `9800` only |
| Additional functionality | Starter example | `scripts/attest.ts` and `scripts/verify-hybrid.ts` for manual CLI attestation and proof inspection |

### Hybrid-signature and EVM transaction evidence

The actual signing and publishing flow demonstrates why the official starter's hybrid-window architecture matters:

1. **PQC registration:** Register the EVM/coin-60 publisher's ML-DSA-87 key on the native lane. The registration itself is distinct from a hybrid window-opening transaction.
2. **Hybrid authorization:** Open an EVM authorization window using a **native transaction signed hybrid (secp256k1 + ML-DSA-87)**, rather than relying on a classical EVM private key alone. The QoreChain SDK / window helper handles this.
3. **EVM contract write:** During the authorized window, the publisher signs and sends `attest(bytes32)` to `0x457962c68d6F3BeaAdAF47456402F57Fb40Fc6BF` (Diana `9800`).
4. **On-chain verification:** Read back the attested report digest using `npm run attest -- ./report.md --read` and inspect the EVM transaction receipt and native hybrid-window proof.

| Evidence | Confirmed testnet value |
| --- | --- |
| Authorized EVM publisher | `0x28ae5289681319a1b0c05b3ffbbb658d15ad33e9` |
| Native **hybrid** EVM window transaction (deployment era) | `B8F95A264E7B9CAA9F4B2D8CE60ECBEDAB238AF6315580CB93813FE0DCC17B42` |
| Native signature result | `PQCHybridSignature` extension + `pqc_hybrid_verify=verified`, chain-reported |
| Deployed contract | `0x457962c68d6F3BeaAdAF47456402F57Fb40Fc6BF` |
| First confirmed terminal/CLI EVM attestation (27 Nov 2026) | `0xb459bf705f905e584f57e76f604373e29fca51a95892f76421b12e7eec24c3fe` — block `10857269` |
| CLI attestation SHA-256 | `0xf64c18db2d4beeeb35c97976fc2ea8b28dd3ffee8a716fdc91c12a6768e2b0a7` |
| CLI confirmation observed (UTC) | `2026-11-27 15:45:03` |

**Evidence boundary:** The `0xb459bf...` hash is the confirmed **manual CLI EVM contract write** (block `10857269`, observed at `2026-11-27 15:45:03 UTC`). The native `B8F95A...` hash is a separately verified, earlier **hybrid EVM authorization-window transaction**; it is not an EVM attestation hash. The exact native window-opening hash associated with the CLI write is not established here, so we do not conflate the two.


### Build / run commands

| CLI starter (`cd qs-scaffold`) | Active QoreSentinel (`cd onchain`) |
| --- | --- |
| `pnpm install` | `npm install` |
| `pnpm build` / `pnpm test` | `npm run build` / `npm run test` |
| `pnpm window status` | `npm run window -- status` |
| `pnpm window recovery-code` | `npm run window -- recovery-code` |
| `pnpm window register` | `npm run window -- register` |
| `pnpm window open` | `npm run window -- open` |
| `pnpm deploy:testnet` (Counter example) | `npm run deploy:testnet` (QoreSentinelAttestation) |
| No report publisher in starter | `npm run attest -- ./report.md`; `npm run verify:hybrid -- <native-window-hash>` |

For `onchain/`, the same prerequisite as the starter applies: the EVM publisher must have its correct ML-DSA-87 key registered and a usable native hybrid-signed window. Windows are limited by blocks, transactions and total value/fees; opening a new one replaces the earlier window and advances the account nonce. The keys and PQC recovery code must correspond to the registered publisher. **Use disposable testnet-only credentials; never commit `.env`, private keys, or recovery codes.**

The `qs-scaffold/` directory is retained to show the unmodified sample structure, **not** as a second deployment of QoreSentinel or evidence that its `Counter` contract was deployed. Our attestation contract was built before generating the starter and is not presented as CLI-generated.

### Reproduce manual CLI attestation (existing contract)

The manual route is available in `onchain/` using `npm run attest -- ./report.md` with the authorized testnet publisher key, valid ML-DSA-87 registration and sufficient EVM window capacity. Preserve the *exact* report bytes when recomputing the SHA-256; a different report produces a different digest. The recorded CLI transaction is a historical proof, **not** a request to broadcast again: the contract rejects a second publication of an already-attested digest. Read status without publishing using `npm run attest -- ./report.md --read`.

## Local verification

Requires Node 22.13+, npm and internet to install dependencies and download the Solidity compiler:
```sh
cd onchain
npm install
npm run test
npm run build
npm run typecheck
```

## Diana deployment (operator action; uses a fresh disposable testnet-only key)

1. `cp .env.example .env` and set a **new testnet-only** EVM/coin-60 `PRIVATE_KEY`. Never commit private keys, PQC recovery codes, or mnemonics, and don't share them in chat.
2. Generate a PQC code: `npm run window -- recovery-code`. Store it as `QORE_PQC_RECOVERY_CODE`; keep it and the private key separate. Or use a purpose-built `QORE_MNEMONIC` for the same coin-60 account.
3. `npm run window -- status`. Fund the returned **qor1** address from the [Diana faucet](https://dashboard.qorechain.io/faucet).
4. `npm run window -- register` once, then `npm run window -- open` to send the required *hybrid-signed* message. Preserve this **native** hash and register the associated qor1 address on the hackathon project page.
5. After the window is live, `npm run deploy:testnet` (chain 9800). A scoped window with `allowed_targets` cannot admit contract creation; deploy using a window that admits creation and use a scoped window for later calls.
6. Copy the deployed EVM `0x...` contract address into `onchain/.env` as `QORE_ATTESTATION_CONTRACT`. Keep private keys and PQC recovery codes out of Git and screenshots.
7. Export the exact completed report Markdown without changing its bytes, then run `npm run attest -- ./report.md` with a live EVM window and the configured publisher. Use `npm run attest -- ./report.md --read` for read-only verification; do not re-publish a digest that is already recorded.
8. `npm run verify:hybrid -- <native-window-hash>` verifies the registered hybrid proof, where the REST response must contain a `PQCHybridSignature` extension and `pqc_hybrid_verify` with status `verified`.
9. Add only independently established deployment and publication evidence to the hackathon project page; do not infer an EVM deployment transaction hash from the deployed contract address. Switch [explore.qore.network](https://explore.qore.network) to Testnet when inspecting evidence.

## Threat model and limitations

* A digest commit is evidence a publisher recorded these report bytes at a time; it does **not** establish a vulnerability was real or source code was audited correctly.
* Only the deployment publisher can publish digests, so attestation authority is deliberately centralised.
* Public digests can link otherwise private reports when their content is already known; do not publish sensitive source or report material.
* Contract reads via `eth_call` are free and need no EVM window. Contract deployments and writes require a live window opened with a hybrid native transaction.
* Hashing uses SHA-256 of raw report UTF-8 bytes. Export without normalisation to reproduce the digest.
* The current contract and transaction evidence are **testnet-only**; no QoreSentinel attestation contract is claimed as deployed on mainnet. A separately reviewed and configured **mainnet deployment is planned**, subject to the security and migration milestones in [ROADMAP.md](../ROADMAP.md).
