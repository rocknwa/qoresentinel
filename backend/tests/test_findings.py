"""Report heading extraction only; reported issues are not independently verified."""
from app.findings import extract_findings


def test_reported_findings_are_browsable_without_rerunning_audit():
    report = '''# Vulnerability Report — POAPDapp

## Summary
This is untrusted AI-generated analysis.

## Confirmed Findings
### [High] `updateCode` — code disclosed in event
**Attack path:** event exposes the string.

### [Medium] Mint authorization bypass
**Proof:** example source.

## Leads (unverified)
### [High] This is not a confirmed finding
'''
    findings = extract_findings(report)
    assert len(findings) == 2
    assert [f['severity'] for f in findings] == ['High', 'Medium']
    assert all(not f['verified'] and f['source'] == 'audit-report' for f in findings)
    assert 'Attack path' in findings[0]['evidence']


def test_report_without_confirmed_findings():
    report = '''# Vulnerability Report — POAPNFT
## Confirmed Findings
**None.**
## Leads (unverified)
- Soulbound override might be incorrect.
'''
    assert extract_findings(report) == []


def test_unrelated_markdown_does_not_count_as_findings():
    assert extract_findings('## Leads\n### [High] Unconfirmed issue') == []
    assert extract_findings('') == []


def test_unbracketed_severity_headings_from_real_judge_report():
    report = '''# Vulnerability Report — CommunityGrantVault

## Summary
**2 confirmed findings** and **4 leads**.

## Confirmed Findings

### Critical — Withdraw Reentrancy (Balance Updated After External Call)
CommunityGrantVault.withdraw · Confidence: **100**
**Attack path:** External call before state update.

### High — Replayable Grant Signature (No Nonce / Used-Signature Tracking)
CommunityGrantVault.claimGrant · Confidence: **90**
**Attack path:** Owner signature can be reused.

## Leads (unverified, worth manual follow-up)
### High — Unverified grant issue
'''
    findings = extract_findings(report)
    assert len(findings) == 2
    assert [(f['severity'], f['title']) for f in findings] == [
        ('Critical', 'Withdraw Reentrancy (Balance Updated After External Call)'),
        ('High', 'Replayable Grant Signature (No Nonce / Used-Signature Tracking)'),
    ]
    assert 'Attack path' in findings[0]['evidence']
    assert all(f['verified'] is False for f in findings)


def test_unbracketed_colon_dash_and_case_variants():
    report = '''## Confirmed Findings
### medium: Unexpected fee handling
Proof
### LOW - Read-only inconsistency
Evidence
### [Informational] Advisory
Comment
## Leads
### Critical — Not confirmed
'''
    findings = extract_findings(report)
    assert [f['severity'] for f in findings] == ['Medium', 'Low', 'Informational']
    assert len(findings) == 3
