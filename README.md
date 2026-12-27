# Vehicle Gas Tank Registry

A verifiable history for the LPG and CNG (methane) tanks fitted to cars, on LUKSO: who made the tank, who
installed it and on which car, its inspections, its replacement and its expiry. The history is linked to
the car's record in [CarTrace](https://github.com/ChainIntegrate/MyCarBookService). Personal data is
encrypted and shown only with the owner's consent.

> **Status: design and a demo with invented data.** Nothing here is deployed or in use.
> Where the project stands: [docs/STATUS.md](docs/STATUS.md). The product's working name is
> **TankTrace**, provisional until a trademark check ([D-03](docs/DECISIONS.md)).

## Why

Gas tanks on cars have limits set by law: a maximum life, periodic inspections, or both. Today that
information is spread over plates, workshop certificates and the registration document, and the owner often
finds out at the roadworthiness test, or after buying a used car.

| Who | What they get |
|---|---|
| Car owner | The tank's expiry in the car's history, a reminder before it, evidence at resale |
| Installer, workshop | Installations and replacements recorded and signed; the customer comes back in time |
| Tank or system manufacturer | In a recall, the affected cars can be reached |
| Used-car buyer | The recorded state of the gas system before buying |

It records what professionals declare. It does not certify that a tank is safe, and it does not replace any
document or inspection required by law.

## Documents

| Document | Content |
|---|---|
| [docs/DESIGN.md](docs/DESIGN.md) | How it should work: roles, data, encryption, contracts, pilot, open points |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Every decision with its alternatives, reasons and status |
| [docs/CARTRACE-LINK.md](docs/CARTRACE-LINK.md) | What passes between this project and CarTrace |
| [docs/BUSINESS-AREA.md](docs/BUSINESS-AREA.md) | Proposed structure of CarTrace's business area, with levels |
| [docs/COMBINATIONS.md](docs/COMBINATIONS.md) | Which business may record what, and the gaps found |
| [docs/REGULATIONS.md](docs/REGULATIONS.md) | Italian and European rules on LPG and CNG tanks, with sources and what is still to verify |
| [docs/AUDIT.md](docs/AUDIT.md) | Register of the reviews |
| [CLAUDE.md](CLAUDE.md) | Working rules of the repository |
| [SECURITY.md](SECURITY.md) | How to report a vulnerability |

## Demo

`demo/index.html` opens in any browser, with no installation. It shows an installer and a dealer recording
tanks and the owner seeing the deadline, in Italian and English. The data is invented and nothing is stored or sent.

```bash
npm run build:demo   # rebuilds it from demo/src
npm test             # rules, languages, forbidden words
npm run test:demo    # the demo in a browser; needs Playwright with Chromium, not installed by this repository
```

## Related projects

- [CarTrace](https://github.com/ChainIntegrate/MyCarBookService): the car's record and the anonymous vehicle
  identifier this project links to.
- [GasTrace](https://github.com/ChainIntegrate/gas-cylinder-registry): registers of industrial gas cylinders,
  the model for the tank as an object.
- [ChainIntegrate Account](https://github.com/ChainIntegrate/up-onboarding): the single sign-in for businesses
  and private people.

## License

All rights reserved: the source is public for transparency and verification. See [LICENSE](LICENSE) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
