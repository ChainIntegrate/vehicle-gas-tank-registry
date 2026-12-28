# Where we are

Updated on 28 December 2026. **Start here when resuming the project.**

## In short

The design is settled for the pilot and a demo shows it. No real software, contract or service exists yet, and no
installer has been involved. CarTrace has answered on the link, and on 28 December the two projects went through the
cases together: the rules that came out are D-18 to D-24, **proposed**. The next move is the project owner's.

## Done

| What | Where |
|---|---|
| LPG rules checked on the official texts, with what is still unclear | [REGULATIONS.md](REGULATIONS.md) |
| Decisions D-01 to D-17 (D-13, recalls, put off) | [DECISIONS.md](DECISIONS.md) |
| Design: tank's code, data, deadlines, link with the car | [DESIGN.md](DESIGN.md) |
| Which business may record what; 14 gaps found | [COMBINATIONS.md](COMBINATIONS.md) |
| Requests to CarTrace: R-3, R-4, R-6 to R-9 | [CARTRACE-LINK.md](CARTRACE-LINK.md) |
| Proposed structure of CarTrace's business area | [BUSINESS-AREA.md](BUSINESS-AREA.md) |
| Demo: installer, dealer, owner; Italian and English; invented data | `demo/index.html` |

## The structure in five lines

1. This project makes the tank: its code, its data, its deadline rules.
2. CarTrace joins the tank to the car, through the VIN's code.
3. Businesses use one site, CarTrace, with levels opened by ChainIntegrate.
4. "Tank data" is for whoever finds a tank on a car; "gas systems" for accredited businesses that work on it.
5. Tank manufacturers come later, on a site of their own, here.

## Waiting for

| Who | What |
|---|---|
| The project owner | Approval of CarTrace's proposal (its `docs/BUSINESS-AREA.md`, now on its `main`; merging it was not the approval) together with D-18 to D-24 |
| CarTrace | Its business area. Its roadmap (its pull request 34, to be approved) puts gas systems at stage 6 of 7, but fixes the record's format at stage 3 |
| *Motorizzazione* | L4: from when the ten years run for a replacement tank. L5: whether the tank must be replaced or can be revised. Imported cars: which first registration counts (G-14). The questions have not been sent |
| An adviser | Privacy roles; legal basis for reminders to customers |

## When resuming

1. Once CarTrace's proposal is approved, bring its changes and D-18 to D-24 into CARTRACE-LINK, DESIGN and COMBINATIONS:
   - the mileage once per visit, block type `tanktrace.tank`, level name `gas-systems` (the one for "tank data" to agree);
   - a proof of a level lasts 7 days and is renewed when less than 3 are left;
   - a tank record needs a connection, to obtain the tank's code;
   - certified cars are not a level: the role decides them;
   - rules handed over as a versioned file, copied into CarTrace at build;
   - a job without a valid level is shown with a notice, its deadline "not attested".
2. Write version 1 of the tank block, with the `confirmed` event and the reason of a correction, and its words in
   Italian and English. **CarTrace needs it at its stage 3**, before any gas job: records cannot be rewritten.
3. Send the three questions to the *Motorizzazione*.
4. Build the service that gives the tank's code (R-7) and publish the rules for CarTrace (R-8). It can start once
   R-7 and the format of serial numbers are agreed; it does not need the business area.
5. Find one accredited installer for the pilot.

## How the work is organised

- This project and CarTrace have separate repositories and separate conversations. What passes between them is
  [CARTRACE-LINK.md](CARTRACE-LINK.md), carried by the project owner. A hand-over in Italian, with the requests and five
  questions, was prepared for CarTrace on 22 December 2026.
- No haste: decisions are weighed one at a time with the project owner ([CLAUDE.md](../CLAUDE.md)).
- Nothing here is deployed: no server, no contract, no public site.

## To be decided

| What | Who | Before |
|---|---|---|
| After how many days a record counts as late (proposed: 7) | Project owner | CarTrace's stage 3 |
| How serial numbers are written on real plates, and whether they can repeat | This project | The code service |
| Where the code service runs, and who keeps its key | Project owner | The code service |
| Whether a suspended business is refused the tank's code | Project owner | The code service |
| The owner's own note about a tank (COMBINATIONS §3) | Project owner | CarTrace's stage 6 |
| How an installer stops following a tank replaced elsewhere (G-5) | Project owner | CarTrace's stage 6 |
| Final name and trademark check (D-03) | Project owner | Any public use |

## Not covered yet

- CNG: in the structure, but its rules are not verified, so it stays switched off in the real product.
- The demo has no unreadable serial number, no car with several cylinders, no removal.
- The name TankTrace is provisional: trademark registers not checked.
- Recalls: rules not verified, D-13 put off.
