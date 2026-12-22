# Working rules

## Where we are

`docs/STATUS.md` says what is done, what is awaited and how to resume. Read it first when the project is taken up
again or when asked at what point it is; update it at the end of each stretch of work.

## This repository is public

- No sensitive data, ever, in files, commit messages, issues or examples: names of customers, prospects or
  contacts, commercial agreements and prices, real plates, VINs, tank serial numbers or documents, private
  addresses, credentials, keys, server details.
- Examples use invented data, and say so.
- Open security problems are described in general terms until fixed; the detail comes with the fix.

## Language

- **Repository**: English (documents, code, comments, commits). Names of Italian legal acts stay in Italian.
- **App, site, e-mails**: always bilingual, Italian and English, both complete in the same change.

## Words the clients see

- Client-facing text never mentions blockchain, chain, token, wallet, crypto, NFT, LUKSO, mint, network fees
  or the like, not even to say they are not needed. Use everyday words: sealed, encrypted, signed, never
  published. This repository's documents may use the technical words.
- "Gas" is allowed only for the fuel. An automatic check like CarTrace's (`scripts/build-site.js`) refuses
  the forbidden words; its list must be adapted to this project.
- Direct, impersonal sentences. No "not X, but Y" constructions, no three-item lists for effect, no "not even
  we can access it".
- Never say a tank is "safe" or "compliant": say what was recorded, by whom and when.

## Decisions

- Every decision is weighed before it is taken: alternatives, for and against, reason. It goes in
  `docs/DECISIONS.md` with a status. Only the project owner accepts a decision; until then it is "Proposed".
- Design before code: `docs/DESIGN.md` is updated in the same change as what it describes.
- A legal rule is used in the product only once its row in `docs/REGULATIONS.md` is "Verified" on the
  official text.

## Security

- RPC proxy with a closed list of methods and contracts, and no state override in `eth_call`.
- EIP-712 signatures with an expiry and a single-use nonce.
- New deployments with a dedicated key that has no permission on ChainIntegrate's Universal Profile.
- LUKSO dependencies pinned to exact versions.
- Each security fix comes with a test that fails without it. Reviews are recorded in `docs/AUDIT.md`.

## Git

- Changes go straight to `main`, without a pull request, unless asked otherwise.
- CarTrace's code is changed only in its own repository, after coordinating with its track of work.
