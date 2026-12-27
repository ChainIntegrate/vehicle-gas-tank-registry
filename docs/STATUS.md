# Where we are

Updated on 27 December 2026. **Start here when resuming the project.**

## In short

The design is settled for the pilot and a demo shows it. No real software, contract or service exists yet, and no
installer has been involved. CarTrace has answered on the link: the next move is the project
owner's, who approves its proposal or asks for changes.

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
| The project owner | Approval of CarTrace's proposal (its `docs/BUSINESS-AREA.md`, commit `a46082a`, not on its `main` at 27 December 2026) |
| CarTrace | Its business area, in the order given there |
| *Motorizzazione* | L4: from when the ten years run for a replacement tank. L5: whether the tank must be replaced or can be revised. The questions have not been sent |
| An adviser | Privacy roles; legal basis for reminders to customers |

## When resuming

1. Once CarTrace's proposal is approved, bring its changes into CARTRACE-LINK, DESIGN and COMBINATIONS:
   - the mileage once per visit, block type `tanktrace.tank`, level name `gas-systems` (the one for "tank data" to agree);
   - a proof of a level lasts 7 days and is renewed when less than 3 are left;
   - a tank record needs a connection, to obtain the tank's code;
   - certified cars are not a level: the role decides them;
   - rules handed over as a versioned file, copied into CarTrace at build;
   - a job without a valid level is shown with a notice, its deadline "not attested".
2. Send the two questions to the *Motorizzazione*.
3. Build the service that gives the tank's code (R-7) and publish the rules for CarTrace (R-8). It can start once
   R-7 and the format of serial numbers are agreed; it does not need the business area.
4. Find one accredited installer for the pilot.

## How the work is organised

- This project and CarTrace have separate repositories and separate conversations. What passes between them is
  [CARTRACE-LINK.md](CARTRACE-LINK.md), carried by the project owner. A hand-over in Italian, with the requests and five
  questions, was prepared for CarTrace on 22 December 2026.
- No haste: decisions are weighed one at a time with the project owner ([CLAUDE.md](../CLAUDE.md)).
- Nothing here is deployed: no server, no contract, no public site.

## Not covered yet

- CNG: in the structure, but its rules are not verified, so it stays switched off in the real product.
- The demo has no unreadable serial number, no car with several cylinders, no removal.
- The name TankTrace is provisional: trademark registers not checked.
- Recalls: rules not verified, D-13 put off.
