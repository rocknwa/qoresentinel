import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowUpRight,Download,ShieldCheck,FileText} from 'lucide-react';
import './examples.css';
export const metadata:Metadata={title:'Sample Audit Reports | QoreSentinel',description:'Explore public example audit reports without connecting a wallet or using AI tokens.'};
const examples = [
  {
    "slug": "community-grant-vault",
    "title": "CommunityGrantVault",
    "type": "Historical audit · curated excerpt",
    "historical": true,
    "description": "An archived AI report excerpt showing reported findings, evidence, remediation and verification notes.",
    "report": "# CommunityGrantVault — Curated Historical Audit Excerpt\n\n> Derived from an actual QoreSentinel AI audit of CommunityGrantVault.\n> Curated and annotated for public demonstration; not an unedited private report or verified exploit certificate.\n\n## Summary\nThe twelve-specialist audit engine and final judge analyzed an ETH vault with deposits, withdrawals and owner-authorized grants. The original AI output listed two candidate findings (Critical and High) and four additional leads. Severity labels describe model output, not independently verified exploit impact.\n\n## AI-reported finding: High — Replayable grant signature\nLocation: claimGrant(uint256 amount, bytes signature)\nEvidence: bytes32 digest = keccak256(abi.encodePacked(msg.sender, amount));\nAttack path: A recipient with one valid owner signature can submit the same signature repeatedly. The signed message does not contain a nonce, expiry, chain identifier or verifying-contract address, and no used-authorization mapping prevents replay.\nPotential impact: repeated authorized-looking payments may consume other depositors' ETH.\nRemediation: use EIP-712 domain separation and a unique per-grant nonce that is included in the signed digest, then mark the nonce consumed before making the transfer.\nValidation: Code-supported concern, subject to controlled proof-of-concept reproduction.\n\n## AI-reported finding: Critical — Withdraw reentrancy (unverified)\nLocation: withdraw(uint256 amount)\nEvidence: The function makes an external ETH call before reducing the caller's recorded balance.\nThe AI report claimed recursive calls could drain the vault. This impact was not independently established. Solidity ^0.8.24 includes checked subtraction; underflow during reentrant unwinding may revert the whole transaction and undo transfers.\nRemediation: follow checks-effects-interactions and consider a reentrancy guard, but do not claim a successful drain without a reproducible exploit test.\n\n## Other investigation leads\nThe original model also raised signature domain separation, signature parsing, gross-balance accounting and zero-value receive inconsistencies. These were leads, not independently verified issues.\n\n## Note\nThis selected historical excerpt demonstrates report structure, investigation logic and remediation guidance, with additional validation notes. No private wallet report URL, user data or audit identifier is published.",
    "summary": [
      "High · Replayable grant authorization",
      "Critical · Withdraw reentrancy (unverified)"
    ]
  },
  {
    "slug": "simple-escrow",
    "title": "SimpleEscrow",
    "type": "Illustrative example · not a live run",
    "historical": false,
    "description": "A deliberately vulnerable escrow example showing the analysis format and suggested fixes.",
    "report": "# SimpleEscrow — Illustrative Smart-Contract Security Report\n\n> This demonstration report is handcrafted; it is NOT a completed live QoreSentinel AI audit.\n\n## Summary\nA deliberately vulnerable buyer/seller escrow is used to demonstrate source evidence, attack-path reasoning, impact and remediation recommendations in a security report.\n\n## Critical — Anyone can replace the seller\nLocation: SimpleEscrow.changeSeller(address)\nEvidence: function changeSeller(address nextSeller) external { seller = nextSeller; }\nAttack path: A third party invokes changeSeller(attacker), becomes the new seller, then invokes release() and receives the escrow balance.\nImpact: a malicious address can redirect and withdraw escrowed ETH.\nRemediation: restrict seller changes to a mutually authorized process and prevent unilateral changes once funds are deposited.\n\n## High — Seller can unilaterally release escrow\nLocation: SimpleEscrow.release()\nEvidence: require(msg.sender == buyer || msg.sender == seller, \"Unauthorized\");\nAttack path: The seller calls release() before the buyer approves delivery. The code explicitly allows the seller to self-release.\nImpact: premature payment if the intended policy requires buyer approval.\nRemediation: implement explicit escrow states, buyer confirmation and a clearly documented dispute path.\n\n## Solidity excerpt (intentionally vulnerable)\npragma solidity ^0.8.24;\ncontract SimpleEscrow {\n  address public buyer;\n  address public seller;\n  constructor(address initialSeller) payable { buyer = msg.sender; seller = initialSeller; }\n  function changeSeller(address nextSeller) external { seller = nextSeller; }\n  function release() external {\n    require(msg.sender == buyer || msg.sender == seller, \"Unauthorized\");\n    (bool ok, ) = payable(seller).call{value: address(this).balance}(\"\");\n    require(ok, \"Payment failed\");\n  }\n}\n\n## Suggested checks\nReproduce the issues using local test accounts and add regression tests before considering a fix complete.\n\n## Provenance\nThis is an illustrative report format example, not a paid or free AI model output and not a historical QoreSentinel audit job.",
    "summary": [
      "Critical · Unrestricted seller replacement",
      "High · Seller-controlled early release"
    ]
  }
];
export default function ExamplesPage(){
 return <div className="sample-root">
  <header className="sample-header"><Link className="sample-brand" href="/">⬡ QoreSentinel</Link><div><Link href="/">Home</Link><Link href="/overview">Workspace</Link></div></header>
  <main className="sample-main">
   <div className="sample-kicker"><ShieldCheck size={17}/> PUBLIC AUDIT EXAMPLES / NO TOKEN USAGE</div>
   <h1>See the reports.<br/><span>Without running an audit.</span></h1>
   <p className="sample-intro">Explore example findings, attack paths and recommendations for Solidity contracts. These public, read-only examples require no wallet authentication, audit quota or live LLM request.</p>
   <div className="sample-cards">{examples.map(example=><article className="sample-card" key={example.slug}>
    <div className="sample-overline"><span className={example.historical?'sample-label':'sample-label sample-label-alt'}>{example.type}</span></div>
    <h2>{example.title}</h2><p>{example.description}</p>
    <div className="sample-chips">{example.summary.map(item=><span key={item}>{item}</span>)}</div>
    <div className="sample-actions"><a href={`/sample-audits/${example.slug}.md`} download><Download size={15}/> Download Markdown</a></div>
    <details><summary><FileText size={16}/> Read full public report</summary><pre>{example.report}</pre></details>
   </article>)}</div>
   <section className="sample-disclosure"><strong>Provenance matters.</strong> CommunityGrantVault is a curated excerpt from a real QoreSentinel AI audit, with additional validation notes; the model's findings are not independently certified. SimpleEscrow is an illustrative report created for this gallery, not a historical audit. Private reports remain wallet-scoped.</section>
   <section className="sample-bottom"><div><h2>Run your own security analysis</h2><p>The live testnet application supports audits when free-tier model capacity is available.</p></div><Link href="/new-audit">Launch QoreSentinel <ArrowUpRight size={17}/></Link></section>
  </main><footer className="sample-footer">QoreSentinel · Built on QoreChain Diana testnet</footer>
 </div>;
}