# Where we are

Updated on 22 December 2026. **Start here when resuming the project.**

## In short

The design is settled for the pilot and a demo shows it. No real software, contract or service exists yet, and no
installer has been involved. The next move is CarTrace's: its answer on the link and its business area.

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
| CarTrace | An answer on the requests, R-4, R-6 and R-9 first; then its business area |
| *Motorizzazione* | L4: from when the ten years run for a replacement tank. L5: whether the tank must be replaced or can be revised. The questions have not been sent |
| An adviser | Privacy roles; legal basis for reminders to customers |

## When resuming

1. Read CarTrace's answer and update CARTRACE-LINK.
2. Send the two questions to the *Motorizzazione*.
3. Build the service that gives the tank's code (R-7) and publish the rules for CarTrace (R-8). It can start once
   R-7 and the format of serial numbers are agreed; it does not need the business area.
4. Find one accredited installer for the pilot.

## Not covered yet

- CNG: in the structure, but its rules are not verified, so it stays switched off in the real product.
- The demo has no unreadable serial number, no car with several cylinders, no removal.
- The name TankTrace is provisional: trademark registers not checked.
- Recalls: rules not verified, D-13 put off.
