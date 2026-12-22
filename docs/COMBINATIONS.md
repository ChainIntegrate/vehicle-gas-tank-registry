# Who does what: the combinations checked

Every kind of business against every thing that can happen to a tank, looking for gaps (22 December 2026).
CarTrace's roles read at commit `9fc2bc3`. "Proposed" means not decided yet.

## 1. Role and levels are two things

| | Role | Level |
|---|---|---|
| What it is | The business's main activity, public | What the business may record and see in CarTrace |
| How many | One, written in the register at creation, never changed | Any number, together |
| Who sets it | ChainIntegrate | ChainIntegrate, at the business's request (D-16) |
| Example | Tyre shop | Tyres + body work + gas systems |

So a tyre shop that is also a body shop, or a gas installer, needs one register and several levels. No contract
changes.

**One exception found.** In CarTrace only the roles dealer and car manufacturer may issue a certified car
(`ServiceRoles.canIssueVehicles`). A workshop that also sells cars and wants to certify them must be registered as a
dealer from the start: the role cannot be changed later, only a second register created. ChainIntegrate has to ask
this before creating the register.

## 2. Two gas levels (D-17)

| Level | For whom | Evidence asked by ChainIntegrate |
|---|---|---|
| **Tank data** | Dealer, workshop, tyre shop, body shop, inspection centre, fleet | None beyond the business itself |
| **Gas systems** | Whoever fits, replaces or removes tanks, whatever the main activity | Accreditation (L12) |

"Gas systems" includes "tank data". A dealer with an accredited workshop asks for both.

**Levels change over time**; the role does not.

- Added, suspended or removed by ChainIntegrate at any moment, with effect from that day.
- Records made while a level was in force stay valid. The business keeps seeing its tanks and deadlines after
  losing it.
- Earlier records are not promoted: a tank recorded with "tank data" stays so when the business later gets "gas
  systems".
- The signed proof of a level (R-9) lasts a short time and renews by itself, so that a suspended business cannot go
  on using an old one. How long is to be agreed: shorter stops sooner, longer lets a phone work without a
  connection.

## 3. Who may record what

| Event | Tank data | Gas systems | Owner |
|---|---|---|---|
| Tank the car was born with (`found`, origin factory) | Yes | Yes | Note only |
| Tank already on a used car (`found`) | Yes | Yes | Note only |
| New system (`installed`) | No | Yes | No |
| Replacement (`replaced`) | No | Yes | No |
| Removal, car back to petrol (`removed`) | No | Yes | No |
| Taken off and refitted for a repair (`refitted`, new) | No | Yes | No |
| CNG requalification (`requalified`) | No | To verify (C7) | No |

Whoever records a tank first **creates** it: its code comes into being then, whether at the dealer's or at the
installer's (D-17). The next business finds the same code.

The owner's note, marked "entered by the owner", creates no tank and is never shown as attested. Proposed.

## 4. The dealer's cases

| Case | Covered? |
|---|---|
| New car born with LPG, already registered | Yes: `found`, factory, ten years from first registration |
| New car born with LPG, **not registered yet** | **Gap G-1**: no starting date yet |
| New car on which an installer fits a system | Yes: the installer records it; the start is the inspection. G-1 until it takes place |
| Used car with a tank, papers complete | Yes: `found`, with the date from the papers |
| Used car with a tank, **papers or serial missing** | **Gaps G-2 and G-3** |
| Used car with an expired tank | Yes: shown as expired; the replacement is the installer's |
| Tank replaced by an outside installer before the sale | Yes: two businesses, same car; the installer's record prevails (G-4) |
| Sale to the customer | Yes: CarTrace's handover of the car and of its records |

## 5. Gaps found

| # | Gap | Answer | Status |
|---|---|---|---|
| G-1 | The starting date does not exist yet: car not registered, or new system waiting for its inspection | The tank is recorded with the deadline "waiting for the date"; a second record adds it. The page reminds the business | In the format, §4.2, and in the demo |
| G-2 | The starting date exists but nobody knows it | "Deadline not known", never an estimate. The page says which paper to look for | In the format, §4.2, and in the demo |
| G-3 | Serial number not readable | Recorded without a code, marked as such. It cannot match any other record until the serial is read. Never an invented code | In the format, §4.2 |
| G-4 | Two businesses give different data for the same tank | Both stay visible. The deadline shown is the earlier one, with a notice, until a business with "gas systems" confirms | Proposed, shown in the demo |
| G-5 | The tank is replaced elsewhere, or the car sold: the first installer still sees it as due and reminds the wrong person | The list lets the installer close a tank as "no longer followed"; the message says to ignore it if already done | Message in the demo; the rest proposed |
| G-6 | The public role says "tyre shop" on a gas job: the owner cannot tell whether it was entitled to it | Every tank record carries the level in force, signed by ChainIntegrate with its dates; the car's story shows "authorized for gas systems" | Proposed, R-9 |
| G-7 | Records are encrypted: the server cannot refuse a gas record from a business without the level | The page does not offer it, and whoever reads the record checks the signed level (G-6) and shows it as not authorized if missing | Proposed, R-9 |
| G-8 | Accreditation lost or business closed | The level gets an end date. Earlier records stay valid: they were made while it was in force | Proposed, R-9 |
| G-9 | In a mixed business, the phone of whoever changes tyres could record a tank | The administrator chooses the levels of each phone. A limit of the page: the register knows only whether a phone is authorized | Proposed, R-6 |
| G-10 | A tank taken off and refitted for body repairs has no event | `refitted` added; it does not change the deadline | In the format, §4.2 |
| G-11 | More than one cylinder on a car, common with CNG | Already a list in the format; the earliest deadline is shown first. The demo shows one tank only | Covered in the format |
| G-12 | Same tank on two cars, recorded by two businesses | Not detectable in the pilot, by choice (D-10): it needs the pairs of §7.3 | Accepted limit of the pilot |
| G-13 | Car scrapped, tank destroyed or reused | No dismantler in CarTrace's roles; an installer can record `scrapped`. A role for dismantlers belongs to the full version | Later |
| G-14 | Imported car: which first registration counts, the foreign or the Italian one | Not found. Until verified the earlier date is used | To verify, L4 with it |

## 6. Combinations of businesses

| Business | Role | Levels | Note |
|---|---|---|---|
| Tyre shop and body shop | The main one | Tyres, body work, tank data | |
| Tyre shop and gas installer | Tyre shop or workshop | Tyres, gas systems | G-6 matters here |
| Workshop and gas installer | Workshop | Servicing, gas systems | |
| Gas installer only | Workshop | Gas systems | No "gas installer" role in the pilot (D-07) |
| Dealer without a workshop | Dealer | Car sales, tank data | |
| Dealer with an accredited workshop | Dealer | Car sales, servicing, gas systems | |
| Workshop that also sells cars | **Dealer**, if it certifies cars | Servicing, car sales, others | §1, the exception |
| Dealer with several sites | One register per site | Each site its own | A site sees its own tanks only |
| Fleet with its own workshop | Fleet | Servicing, tank data; gas systems if accredited | |
| Inspection centre | Inspection centre | Inspections, tank data | It does not confirm a deadline, only what it saw |

Levels other than the two for gas are named here as examples: CarTrace decides them.
