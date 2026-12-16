---
title: "The Post Quantum PKI Disparity"
slug: pqc-pki-disparity
authors: cavella
tags: [post-quantum]
---

Quick clarification on a recent homelab post: I mentioned my new EJBCA deployment was CNSA 2.0 (PQC) compliant. That was a typo—my lab is currently CNSA 1.0 compliant, and I am actively working toward PQC / CNSA 2.0 readiness wherever supported.

Working in the PKI space, the fragmented state of real-world implementations still surprises me. The PKI community has some of the clearest, most thorough RFCs in the industry, yet vendor implementations diverge wildly. Revocation handling, private key generation and storage, CSR workflows, and trust store management vary drastically from system to system—even when the underlying standards leave little room for ambiguity.

{/* truncate */}

Now, with accelerated AI/SI developments and the NSA advising an immediate transition to Post-Quantum Cryptography (PQC), the urgency is higher than ever: [NSA Press Release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

To make sure I am ready to execute both personally and professionally, I stood up a parallel PQC-compliant trust chain in my homelab and started auditing what devices I can migrate.

The reality across consumer and SOHO gear is sobering. Across my network, I keep finding actively supported hardware—including a 2022-era QNAP 1U NAS running firmware released less than three weeks ago—that still offers RSA-1024 key generation and lacks elliptic curve (EC) support altogether.

I don't expect enterprise-grade crypto on SOHO appliances, but seeing RSA-1024 still exposed in 2026 says a lot about where the industry stands on foundational PKI hygiene. As the NSA emphasized, the time to transition is now—and in an era of AI-accelerated attacks, non-enterprise and edge environments are just as much an active attack surface as high-value enterprise networks.

![PQC Disparity](./img/1797161877701.jpeg)