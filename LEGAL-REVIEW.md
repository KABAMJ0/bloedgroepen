# Legal release checklist — draft, 2026-12-15

Do not merge/publish the policy drafts as final until the operator has completed the following. They are not a legal compliance certification.

- [ ] Verify the actual legal operator/controller, jurisdiction, contact mailbox ownership, and any legally required business/contact disclosures or representative/DPO.
- [ ] Audit registration, game server, asset server, reverse proxies/CDN, backups, email and Discord moderation: actual fields, logs, IP/rate-limit records, telemetry, recipients, processors and storage locations.
- [ ] Confirm legal bases, legitimate-interest balancing (especially children), age eligibility/parental involvement, retention schedule and account access/deletion process including backups. Document any international transfers and safeguards, processor agreements, and required records.
- [ ] Check the actual registration page for cookies/CAPTCHA providers, display privacy notice before collection, implement explicit terms agreement/version records if appropriate; do not bundle privacy consent with terms. Implement age/guardian safeguards as legally required.
- [ ] Verify HTTPS and credential/session encryption, password storage and rate limiting, secure asset transport and integrity, client rights and provenance, incident handling. The site's HTTP asset setting and unverified game transport are not fixed by a disclaimer.
- [ ] Check production browser network/storage and hosting response headers; no optional tracking before consent. Static page source contains no analytics/cookie calls; remote fonts were removed to avoid sending visitor IPs to a font provider.
- [ ] Verify rights to all client links, game assets, data and trademarks. Check the separate server's GPL-3.0 claim and actual license/source availability; do not apply a blanket license to third-party material. Assess applicable notice-and-action/DMCA/DSA duties if relevant.
- [ ] Review terms for local contract/consumer law, actual moderation/appeal and reporting procedures, and any future payment/donation/virtual-item features.
- [ ] Replace the draft dates/status on all pages with the actual effective date, resolve all provisional statements in privacy.html, confirm mailbox monitoring, verify links/mobile layout, and obtain appropriate legal review before publishing.
- [ ] Update notices as processing changes; communicate material changes, re-obtain consent/agreement only where required.

References: [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [Dutch AP cookie guidance](https://autoriteitpersoonsgegevens.nl/en/themes/internet-and-smart-devices/cookies), [GitHub Pages hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

Only the public website repository was inspected; this checklist deliberately does not claim that unseen services meet these requirements.
