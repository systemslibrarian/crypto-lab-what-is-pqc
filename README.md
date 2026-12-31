# What Is PQC

**[Live demo](https://systemslibrarian.github.io/crypto-lab-what-is-pqc/)** · the Crypto Lab
suite's way in to post-quantum cryptography, for someone who has never met any.

## Curve status · Dec 2026

Reviewed **31 December 2026**. This is news about rules and warnings. No attack method has been published in these announcements.

**OFFICIAL ACTION**

- **Five U.S. agencies · 30 December:** A new list says what to replace first. **Fix right away:** DSA (an older way to sign messages), some old Diffie–Hellman groups (used to agree on keys) and **pairing-based cryptography** (used by some privacy tools). **Replace soon:** most smaller curves, such as P-256 and Ed25519. The list gives no attack method. [Statement](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)
- **NIST · 30 December:** NIST sets U.S. government rules for cryptography, and it published new dates. Curves smaller than 384 bits are **being phased out now**. After **2027** they may only be used to check or open things that were already protected. RSA, P-384 and P-521 start to be phased out after **2028**. NIST plans to stop allowing these older public-key methods after **2032**. [NIST dates](https://csrc.nist.gov/projects/crypto-transitions)
- **NSA · 2 December:** The U.S. government wants its National Security Systems to move to post-quantum protection sooner. Its checklist flags curves other than **P-384 and P-521** when used to agree on keys or sign messages. It also flags other methods. The two exceptions do not make those curves post-quantum. It names **RSA-3072 or P-384** for temporary use at the top of a trust chain. [NSA][nsa] · [checklist][nsa-pdf]
- **Chrome · 3 December, clarified 11 December:** A certificate authority, or **CA**, helps a browser check who runs a website. From **15 March 2027**, Chrome plans to reject a website's trust chain if any CA in it uses **P-256**. This includes middle links in the chain. The rule applies to chains ending in Chrome's own root list. Affected sites will show a full-page warning. A website's own P-256 key is not blocked by this rule, though Chrome asks sites to change it. Private trust lists are excluded. A replacement chain must use other CA keys. Chrome prefers keys that meet the government's CNSA 1.0 rules. It recommends a **hybrid: old and new methods together** (X25519MLKEM768). It plans a new kind of certificate, called MTC, for early 2027. It names no specific finding behind this rule. [Chrome][chrome] · [scope][chrome-scope]
- **Ethereum Foundation · 6 December:** It warns that **BN254**, a curve used by some privacy tools, should be treated as insecure even without quantum computers. It gives no attack method, cost, or security level. It says Ethereum's main network and ordinary wallets are unaffected. [Warning][ef]

**REPORTED**

The **New York Times** reported a weakness in a weaker form of curve cryptography on 7 December. It did not name the curve. The AI labs have not confirmed that detail. [Report][nyt] · [NYT article republished on 8 December][nyt-copy]

**NOT NAMED**

On **5 December**, **Anthropic and OpenAI** said tests of unreleased models found weaknesses in some internet cryptography. They did not name an affected curve or method. **secp256k1 and BLS12-381 are not named as affected curves in that statement or the Ethereum warning.** The 30 December list does not name them either, but it covers the groups that they belong to. Not named does not mean proven protection. [Joint statement][joint]

## What It Is

A browser demo that runs the same job twice: **X25519** (RFC 7748) and **ML-KEM-768**
(FIPS 203). The two panels measure the key-agreement messages and show the secret each
participant obtains. The lesson explains the different assumptions behind the exchanges.

The point it exists to make is a correction. **Post-quantum cryptography is not simply a
stronger lock.** It rests on a *different hard problem*, because the problem behind the first
exchange has a known quantum solution. Security depends on the construction, its settings,
and the attacks being considered. Future quantum computers
are one reason to change. Current government, browser and Ethereum Foundation notices also
call for action now. The December 2026 notice separates official actions from reporting and
unnamed findings. A test checks that no sentence calls PQC stronger, including the sentences
the page generates at runtime.

Both primitives are real, from published implementations of published standards:
[`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum)'s ML-KEM-768 and
[`@noble/curves`](https://github.com/paulmillr/noble-curves)' X25519. Nothing is simulated,
approximated or drawn to look right.

**The maths is hidden, not faked.** The words *lattice*, *LWE*, *polynomial*, *ring* and *NTT*
appear nowhere on the page except one sentence pointing at
[Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/), which is the
lab that builds that picture up by hand. There is no byte-level panel, no decomposition of the
ciphertext, no parameter table. What is shown instead is **size**, because it is the one thing a
beginner can check with arithmetic alone and because it is the real engineering consequence of
the change.

**Security model.** Everything runs in the browser; there is no backend. Every key is generated
per interaction, lives in memory, and is gone when the tab closes. **Not production crypto — a
teaching demo.** The page says so on the page, not only here.

**Reading load.** The long-form half of each panel sits behind a `<details>` summary. The dated
news notice starts visible and can be dismissed; its source links stay in Further reading.
Four things may never move behind a summary and a claims test enforces it: the "not a stronger lock" rule, the teaching-demo line, the
scope of the quantum claim, and the negative claim in exhibit 5. Progressive disclosure must not
hide the qualifications that make an exhibit truthful.

**Getting started.** No coding is needed. Both exchanges run when the page opens;
students can use “Run it again with fresh values” in panels 1 and 2, then compare
their message sizes. “Start with the first exchange” moves keyboard focus to
panel 1, with its heading clear of the sticky header. Tab then reaches its run
button. Linked sections leave room for the header when scrolling.

## Explanation sources reviewed 12 December 2026

The beginner lesson now separates ML-KEM's shared-secret establishment, ML-DSA's signatures, AES data protection, and SHA-2 digests. It qualifies the blanket “no efficient attack” sentence using the [CIRG assessment of 30 November 2026](https://cirg.org/statements/1/): theoretical scaling improvements are distinct from practical attacks on the current standardized parameters. The no-maths beginner boundary and all measured exchange bytes remain intact.

Primary references are [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final), [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final), [FIPS 197](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.197-upd1.pdf), [FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final), and [NIST's PQC FAQ](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs). The supplied CEO Economy explainers on [ML-KEM and ML-DSA](https://ceoeconomy.com/article/lattice-post-quantum-cryptography-explained-ml-kem-ml-dsa) and [AES and SHA-2](https://ceoeconomy.com/article/aes-sha-symmetric-encryption-hashing-explained-quantum-grover) are labeled secondary reading, with standards and original research supporting the technical wording.

### Verified DOI links

The five standards with a DOI open the [Further reading](#further-reading) list: the two exchanges
first, followed by glossary sources. DOI metadata and catalog identities were checked on **21 December
2026 UTC**. This bibliographic check grants no new scientific reading or claim-review
credit; [the verification record](docs/doi-verification.json) preserves that scope, with each
standard's full title. For FIPS 197 the catalog's year cell says 2001; the citation identifies the
2023 edition verified at NIST and Crossref.

## Exhibits

1. **Two people agree on a secret, in the open** — a real X25519 exchange. Rae and Dev each
   publish one value and each combine it with something they never sent; both end up holding the
   same 32 bytes. Quantum computers already exist. Fault tolerance lets a machine control
   errors as it computes. A reliable machine may still lack the capacity or speed to finish
   a particular job. **Q-Day** means it can compromise a deployed public-key system at real
   key sizes in a practical time. No public demonstration has reached that milestone.
   The demo runs on an ordinary computer. Follow the link to
   [Shor](https://systemslibrarian.github.io/crypto-lab-shor/) for the mechanism.

2. **The same thing, on a different hard problem** — a real ML-KEM-768 encapsulation and
   decapsulation. Rae publishes a key, Dev seals a box to it, Rae opens the box, both sides
   match. Same layout, same labels, same colours as exhibit 1, rendered by the same function, so
   a reader sees two things doing the same job.

3. **What actually changed** — the comparison, as arithmetic and as two bars drawn to scale.
   1,184 bytes and 1,088 bytes against 32 and 32: **2,272 bytes of key-agreement messages instead
   of 64, which is 35.5 times bigger**. Scoped to those messages and to nothing else — not a whole
   connection's traffic, and not its speed. The 32-byte agreed secret is kept out of the bars and
   the rows, in its own "never sent" block, because counting it as traffic would be wrong. Neither
   bar is accented: size is a bandwidth trade-off, not a security meter. Every number is measured
   from the byte arrays the two panels actually produced, never typed in, and a claims test reads
   the painted bar widths back to check the picture agrees with the arithmetic.

4. **Break one byte** — **guess first**: does one changed byte raise an error, change the secret,
   or do nothing? Then flip the bit and let Rae open the box anyway. The guess is graded against
   what the run measured, never against a stored answer — if ML-KEM ever started throwing here, the
   page would start marking "it will raise an error" correct without an edit. Both secrets
   are printed side by side, and two questions are answered **separately**: do they match (no),
   and did ML-KEM report an error (no). Keeping those apart is the point — collapsing them is how
   a reader concludes that ML-KEM detected the tampering. FIPS 203 specifies that behaviour rather
   than an error. A real protocol does catch it, one layer up, through key confirmation or an
   authentication tag — not by sending the secrets to each other to compare. Rendered as a
   *difference, not an error*, because nothing crashed and that is exactly the trap.
   [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/) is the depth treatment.

5. **Who sent that key?** — **guess first** again: if someone hands Dev a key and says it is
   Rae's, do the checks fail, do they all pass, or does ML-KEM warn you? The third option is what
   most people expect and this construction cannot produce it — the answer key reads whether
   anything actually raised, so the absence of a warning is a measurement rather than a claim. Then
   the same flawless exchange, with a choice of who handed Dev the
   public key. Pick the impostor and every check on the page still reports success: the exchange
   completes, both sides match, the sizes are the published sizes. Three participants are drawn —
   Dev, the key's actual owner holding the same bytes, and Rae holding nothing. The verdict reads
   **"Same secret on both sides — and Rae is not one of them."** There is no failure code for
   this, because ML-KEM was never asked whose key it was. And it is not a post-quantum
   shortcoming: an unauthenticated X25519 exchange, exactly as shown in exhibit 1, has the same
   hole for the same reason, which the panel says so a reader does not trade one misunderstanding
   for another.

6. **Recorded today, read later** — the harvest-now case in plain story form and as a three-frame
   strip: record all of it, keep it, read this afternoon. Labelled an illustration rather than a
   computation, with no invented arrival date, and its one number is panel 1's measured wire total.
   Links out to
   [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/),
   [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/) and
   [PQ Chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/).

## When to Use It

- **Use it** as someone's first contact with post-quantum cryptography — a class, an onboarding
  session, a link in a thread where someone has just called PQC "stronger encryption".
- **Use it** to settle the size question concretely, and to scope it. The claim people argue
  about is usually "the handshake got 35 times bigger"; what this page shows is that the
  key-agreement messages did — 2,272 bytes against 64, with the arithmetic and a pair of
  to-scale bars beside it, and nothing said about a whole connection or about speed.
- **Do NOT use it** to decide what to migrate. It explains exchange behavior and summarizes
  dated notices; it does not assess your systems or choose a migration plan.
  [PQ Chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/) and
  [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/) cover those decisions.
- **Do NOT use it** as a source for how ML-KEM works. It is the door, not the building. That is
  [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/) and
  [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/).
- **Do NOT lift its code into anything.** No key here is stored, rotated, authenticated or
  bound to an identity, and exhibit 5 exists to show why that last one matters.

## Live Demo

**<https://systemslibrarian.github.io/crypto-lab-what-is-pqc/>**

You can run both exchanges as many times as you like with fresh keys, change a byte of the
ciphertext and put it back, and switch who handed over the public key. Nothing is pre-recorded;
every value on screen was computed in your tab when you looked at it.

## What Can Go Wrong

Three real failure modes, two of them visible on the page.

- **A changed ciphertext can still return a secret.** FIPS 203 §7.3 requires an ML-KEM-768
  ciphertext to be exactly 1,088 bytes. Truncating or extending it fails input validation.
  Changing a byte preserves its length. If the re-encryption check then fails, *implicit
  rejection* returns a secret derived from the received ciphertext and a per-key rejection value. The caller gets 32 perfectly
  well-formed bytes that are simply not the other side's 32 bytes. Software that treats "no
  exception" as "the exchange worked" is silently broken. **Exhibit 4.** NIST's own published
  vectors say so too: five of the ten ML-KEM-768 decapsulation test cases are marked
  `"modified ciphertext"` and every one of them has an expected shared secret rather than an
  expected failure.

- **A KEM proves nothing about who is on the other end.** Running ML-KEM establishes a shared
  secret with *whoever owns the key you were given*. Authentication is a separate problem solved
  by a separate primitive — something signs the key, or a transcript binds it to an identity.
  **Exhibit 5**, where every check passes and the peer is still unproven. A reader who leaves
  thinking "post-quantum" means "safe" has been taught wrongly.

- **The sizes break things that are not cryptography.** 1,184-byte keys and 1,088-byte
  ciphertexts do not fit where 32-byte ones did: single-packet handshakes, fixed-width database
  columns, QR codes, embedded buffers. A hybrid exchange adds more bytes, so it makes these
  deployment constraints more important. See
  [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/) and
  [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/).

## Real-World Usage

ML-KEM is the NIST-standardised key encapsulation mechanism, published as **FIPS 203** in
August 2024 and derived from CRYSTALS-Kyber. ML-KEM-768 is the parameter set most deployments
have picked. It is already carrying live traffic: hybrid X25519+ML-KEM-768 key agreement is
deployed in TLS 1.3 by major browsers and CDNs, and in SSH. Signal's PQXDH pairs X25519 with
the same lattice idea, but its [specification](https://signal.org/docs/specifications/pqxdh/)
gives CRYSTALS-KYBER-1024 — the pre-standard Kyber, not ML-KEM-768 — as its KEM example.
Hybrid key establishment combines secrets from both exchanges. As [RFC 9794 §5](https://www.rfc-editor.org/rfc/rfc9794.html#section-5)
explains, confidentiality depends on a component remaining secure against the relevant
attacker and a combiner that preserves that protection. X25519 by itself cannot provide
confidentiality against a cryptographically relevant quantum computer.

**Standards reviewed 15 November 2026:** the PQXDH specification (Revision 3, last updated
2024-01-23) defines `pqkem` with the example "Crystals-Kyber-1024" and names
CRYSTALS-KYBER-1024 in its worked parameter choice; it does not mention ML-KEM. This section
previously listed PQXDH among the X25519+ML-KEM-768 deployments.

X25519 (RFC 7748) is the older method shown in this lesson. The December 2026 statements do
not name it as the subject of the AI labs' findings. That is not a guarantee of protection.
The harvest story illustrates one future quantum risk; it is not a claim that all present
risks require quantum computers. Chrome recommends a hybrid: old and new methods together.
This lab runs the exchanges separately for comparison and does not implement that hybrid.

## How to Run Locally

```bash
git clone https://github.com/systemslibrarian/crypto-lab-what-is-pqc.git
cd crypto-lab-what-is-pqc
npm install
npm run dev
```

Then the full gate, which is what CI runs:

```bash
npm test             # unit and known-answer tests
npm run build        # tsc --noEmit, then the production bundle
npm run test:a11y    # axe WCAG 2.1 A/AA at 1280 / 390 / 320 px
npm run test:claims  # what the page says and concludes, plus verdict coverage
npm run test:mutation  # applies each recorded mutation and judges the kill
```

`npm run test:mutation` needs a clean working tree: it archives `HEAD` into a temporary
directory so a crash cannot strand an inverted condition in a file that also holds real work.

## Further reading

<!-- BEGIN GENERATED FURTHER READING -->

The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.

- **Panel 1.** A. Langley, M. Hamburg and S. Turner. Elliptic Curves for Security. RFC 7748, RFC Editor, 2016. [doi:10.17487/RFC7748](https://doi.org/10.17487/RFC7748). Section 6.1 describes the X25519 exchange used by the first panel.
- **Panel 2.** National Institute of Standards and Technology (US). FIPS 203: ML-KEM, 2024. [doi:10.6028/NIST.FIPS.203](https://doi.org/10.6028/NIST.FIPS.203). The primary standard for shared-secret establishment.
- **Start-here glossary.** National Institute of Standards and Technology (US). FIPS 204: ML-DSA, 2024. [doi:10.6028/NIST.FIPS.204](https://doi.org/10.6028/NIST.FIPS.204). The primary standard for the separate job of signing and verifying messages.
- **Start-here glossary.** National Institute of Standards and Technology (US). FIPS 197: AES, updated 2023. [doi:10.6028/NIST.FIPS.197-upd1](https://doi.org/10.6028/NIST.FIPS.197-upd1). The encryption standard cited in the glossary.
- **Start-here glossary.** National Institute of Standards and Technology (US). FIPS 180-4: secure hashes, 2015. [doi:10.6028/NIST.FIPS.180-4](https://doi.org/10.6028/NIST.FIPS.180-4). The standard for the digest functions described in the glossary.
- **Original Curve25519 paper.** D. J. Bernstein. Curve25519: New Diffie-Hellman Speed Records. Public Key Cryptography – PKC 2006, Springer, 2006. [doi:10.1007/11745853_14](https://doi.org/10.1007/11745853_14). Introduced Curve25519 for Diffie-Hellman key agreement, the curve behind the X25519 exchange that panel 1 runs.
- **Quantum attack behind panel 1.** P. W. Shor. Algorithms for quantum computation: discrete logarithms and factoring. Proceedings of the 35th Annual Symposium on Foundations of Computer Science, IEEE, 1994. [doi:10.1109/SFCS.1994.365700](https://doi.org/10.1109/SFCS.1994.365700). Gives quantum algorithms for discrete logarithms and factoring, two problems that several cryptosystems are built on: the quantum shortcut that panel 1 names and links rather than demonstrates.
- **Elliptic-curve cost estimate.** M. Roetteler, M. Naehrig, K. M. Svore and K. Lauter. Quantum Resource Estimates for Computing Elliptic Curve Discrete Logarithms. Advances in Cryptology – ASIACRYPT 2017, Springer, 2017. [doi:10.1007/978-3-319-70697-9_9](https://doi.org/10.1007/978-3-319-70697-9_9). Estimates the quantum resources needed to compute elliptic-curve discrete logarithms, a measure of how large the machine in the page's Q-Day sentence would have to be for an elliptic-curve exchange like panel 1's.
- **Authenticated key exchange.** W. Diffie, P. C. van Oorschot and M. J. Wiener. Authentication and Authenticated Key Exchanges. Designs, Codes and Cryptography 2(2), 1992. [doi:10.1007/BF00124891](https://doi.org/10.1007/BF00124891). On authentication and authenticated key exchange: proving who is on the other end, the separate job that panel 4 says neither ML-KEM nor panel 1's exchange does on its own.
- **Recorded today, read later.** M. Mosca. Cybersecurity in an Era with Quantum Computers: Will We Be Ready? IEEE Security & Privacy 16(5), 2018. [doi:10.1109/MSP.2018.3761723](https://doi.org/10.1109/MSP.2018.3761723). Bases the assessment of quantum risk on three quantities: how long information must stay secure, how long migration takes, and how long until quantum computers can break the security in use; the reasoning behind the page's advice on secrets that must stay confidential for years.
- **Overview of the field.** D. J. Bernstein and T. Lange. Post-quantum cryptography. Nature 549, 2017. [doi:10.1038/nature23461](https://doi.org/10.1038/nature23461). A review article on post-quantum cryptography in Nature, for a reader who wants the wider field beyond this page's two exchanges.
- **Questions and answers.** National Institute of Standards and Technology (US). [NIST's PQC FAQ](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs). Additional explanation of the roles and quantum-attack considerations for symmetric cryptography.
- **Overview article.** CEO Economy, 10 December 2026. [CEO Economy: ML-KEM and ML-DSA explained](https://ceoeconomy.com/article/lattice-post-quantum-cryptography-explained-ml-kem-ml-dsa). Secondary reading. The standards and original research above support the technical distinctions.
- **Overview article.** CEO Economy, 10 December 2026. [CEO Economy: AES and SHA-2 explained](https://ceoeconomy.com/article/aes-sha-symmetric-encryption-hashing-explained-quantum-grover). Secondary reading. The standards and original research above support the technical distinctions.
- **Curve status notice.** Shared Crypto Lab notice, reviewed 31 December 2026. [Curve status · Dec 2026](https://github.com/systemslibrarian/crypto-lab/blob/main/docs/curve-status-2026-12.md). The shared dated text, official notices and reported claims. These sources stay available after you dismiss the notice.
- **Browser policy.** Chrome, 3 December 2026. [Chrome's December update](https://blog.google/security/keeping-https-connections-safe-in-chrome/). Why Chrome recommends old and new key methods together.
- **Curve warning.** Ethereum Foundation, 6 December 2026. [Ethereum Foundation's BN254 warning](https://blog.ethereum.org/2026/12/06/bn254-security-warning). The named curve warning about attacks using ordinary computers.
- **AI labs statement.** Anthropic and OpenAI, 5 December 2026. [Anthropic and OpenAI's joint statement](https://www.anthropic.com/news/joint-statement-cryptography). What the labs have said, and what they have not named.

<!-- END GENERATED FURTHER READING -->

## Related demos

<!-- BEGIN GENERATED RELATED DEMOS -->

- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/)
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/)
- [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/)
- [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/)
- [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/)
- [PQ Chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/)

<!-- END GENERATED RELATED DEMOS -->

## Build & Verify

**55 unit tests** across five files and **46 browser tests** across three Playwright projects.

**Known-answer tests, with their provenance kept separate** — because "pinned from the
specification" and "reproduced from a validated implementation" are not the same evidence, and
`test/fixtures/PROVENANCE.md` says which is which:

| Primitive | Vectors | Where from |
|---|---|---|
| ML-KEM-768 | 3 keyGen, 3 encapsulation, 10 decapsulation | NIST's published **ACVP** vector sets, pinned to upstream commit `975de31e`, copied byte-for-byte. FIPS 203 itself contains no vectors. |
| X25519 | 2 scalar-multiplication, 1 worked exchange | **RFC 7748** §5.2 and §6.1 — the RFC's own printed bytes. |

The decapsulation group is taken whole because five of its ten cases carry
`"reason": "modified ciphertext"`, and NIST's published answer for each is a specific different
shared secret rather than an error. That is exhibit 4's claim, checked against the publication
rather than against this lab's own behaviour.

**The accessibility gate** (`e2e/a11y.spec.ts`) drives the lab through thirty states and runs
nine oracles at each, at three viewport widths — 1280, 390, and 320, the width WCAG 1.4.10 names.
Each of the eight disclosures is opened through its own `<summary>`, scanned, and shut again, then
all eight are scanned open at once; the shut state is scanned too, because it is the one every
reader arrives at. Panel 3 is driven from the keyboard rather than by clicking, because its one
defect was a keyboard defect that clicking could not see.
Three keyboard-entry cases also check the skip link, notice-dismiss focus, the first
exchange heading's clearance below the sticky header, and Tab reaching its run button.
Beyond axe's WCAG A/AA rules it asserts axe's `incomplete` bucket, computes text contrast
arithmetically (including inside `aria-hidden` subtrees, which both axe and the default walk
skip), measures non-text contrast and generated content against a ratcheted baseline, and checks
reflow, scroller keyboard reachability and invisible focus targets. `e2e/nontext-baseline.ts` is
**empty**, and that is a measured terminal state rather than an unrun check — see its header for
how it was proved.

**The claims suite** (`e2e/claims.spec.ts`) checks that the page tells the truth: each verdict
cross-checked against the values printed beside it, the growth factor re-derived by division from
the two totals on screen, the four wire rows summed to those totals, retirement and no-op
behaviour, the §4.1d negative claim with its evidence fixture, and the brief's two hard rules —
that no sentence calls PQC stronger, and that the hidden maths words appear only in the one
sentence pointing at Lattice Gentle.

**Mutation discipline** (`scripts/mutate.mjs`, `e2e/verdict-mutations.json`). Ten recorded
mutations cover all seven verdict markers. Each is a concrete patch — file, an anchor that must
occur exactly once, and its replacement — never a sentence describing an edit. The runner
applies each in an isolated `git archive HEAD` tree and enforces four rules before calling
anything a kill: the owning test passed unmutated in the same run; the patch actually changed
the file and round-trips; the run served the mutated code (the bundle hash moved, and the
failure does not match a shape meaning the code never ran); and the failure is that marker's own
named assertion. **Every `observed` record in the ledger is written by the run that produced
it**, carrying the three bundle hashes and the sha the tree was archived from. Nothing in it is
typed by hand.

Enforcement does not rest on those records: `e2e/global-teardown.ts` fails any run in which a
recorded kill's assertion did not actually execute, read from what the helpers ran rather than
from the spec's source text — because a mention is not an assertion.

## Central assignments pending

Two values belong to the catalog, not to this repository, and are deliberately not chosen here:

- **`--accent`** — `src/style.css` holds the fleet's documented fallback (`#35d6bb`, the value
  `.cl-topbar` uses when `--accent` is undefined) behind a comment saying so. Applying the
  assigned accent is that one line. Nothing the a11y gate measures depends on which hue lands:
  accent is used only for low-percentage washes behind body text and for borders mixed toward an
  ink token, never as a text colour and never as a fill under text. Re-run `npm run test:a11y`
  when it changes anyway.
- **The favicon emoji** — `index.html` carries a comment where the single inline `data:` URI
  goes, in the form template §3.4 requires.

The catalog card's **category** is assigned centrally too, and lives in the catalog repo.

---

*One of the browser demos in the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite.*

*"So whether you eat or drink or whatever you do, do it all for the glory of God." — 1 Corinthians 10:31*

[nsa]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
[nsa-pdf]: https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF
[nsa-copy]: https://omb.report/downloads/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-national-security-systems-national-security-agency-central-security-service-press-relea/pdf
[chrome]: https://blog.google/security/keeping-https-connections-safe-in-chrome/
[chrome-scope]: https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o
[ef]: https://blog.ethereum.org/2026/12/06/bn254-security-warning
[nyt]: https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html
[nyt-copy]: https://www.inquirer.com/news/nation-world/ai-national-security-break-encryption-elliptic-curve-cryptography-anthropic-openai-china-20261208.html
[joint]: https://www.anthropic.com/news/joint-statement-cryptography
