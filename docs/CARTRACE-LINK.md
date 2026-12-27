# The link with CarTrace

Two projects, one site for installers and owners (D-15). This project makes the **tank**: its code, its data, its
deadline rules and, later, its manufacturers. CarTrace joins the tank to the **car**. This document is the
agreement between them; a change that touches it is agreed by both before the code.

Status: **answered by CarTrace on 22 December 2026**: every request accepted, with changes, in a proposal the project
owner has still to approve (`docs/BUSINESS-AREA.md` in `ChainIntegrate/MyCarBookService`, commit `a46082a`, branch `claude/tender-galileo-26ihjj`).
This text is still the one that was sent, written on CarTrace's commit `9fc2bc3`.

## 1. Who does what

| | CarTrace | This project |
|---|---|---|
| The car: VIN to `vehicleId`, owner, claim, sale | Yes | Never handles a VIN |
| The business: account, register, authorization, keys | Yes | No |
| The installer's pages: recording, deadlines, reminders | Yes, in the "gas systems" level | Words, steps and demo to start from |
| The tank: `tankId`, format of the tank block, deadline rules | Uses them | Yes |
| Joining tank and car | Yes, in the installer's signed record | Defines what the record holds |
| The owner's view | Yes, in the car's story | Format and words |
| Manufacturers, recalls (full version) | Shows the result to the owner | Yes, on a site of their own |

## 2. How a tank is recorded in the pilot

1. In its settings the business has the "gas systems" level, opened by ChainIntegrate. A dealer with "tank data"
   records a tank already on the car in the same way.
2. The installer enters the car (VIN) and the tank (approval and serial number).
3. CarTrace turns the VIN into `vehicleId`, and asks this project's service for the `tankId`.
4. The installer signs one record on the car, with the tank block encrypted inside.

The tank comes into being here, at the first record that names it: no manufacturer is needed. When a manufacturer
joins and enters the same tank, the code is the same and the two match.

## 3. What is asked of CarTrace

R-1, R-2 and R-5 concerned a second site and are withdrawn; numbers are not reused.

| # | Request | Why | Alternative weighed |
|---|---|---|---|
| R-3 | The tank block shown in the car's story and in shared stories | The owner sees the tank where the car is | A page here: one more place for the owner |
| R-4 | A business's encrypted record made of blocks with a version, one of them the tank | Other levels can be added the same way | A format for gas only: to be redone at the next level |
| R-6 | Levels in the business's settings, "gas systems" among them | Each business sees only what it does | Every function shown to everyone |
| R-7 | `tankId` asked by CarTrace's server to this project's service, never by the browser | The key stays here, and manufacturers will use the same service | The key inside CarTrace: one service fewer, but manufacturers would depend on CarTrace |
| R-8 | Deadline rules taken from this project, with their version written in the record | One source for the rules | A copy kept by hand: the two would drift apart |
| R-9 | The level written in each record with ChainIntegrate's signature and its dates, short-lived and renewed by itself | The public role may say "tyre shop" on a gas job, and the server cannot read the encrypted record to refuse it | A list of levels asked to the server when reading: simpler, but it would not prove what was in force on the day |

R-4, R-6 and R-9 come first: they shape CarTrace's business area, not built yet.

**R-6 in detail** (D-16): the business asks, ChainIntegrate opens. Several levels together, one public role. Two of
them concern gas: "tank data" and "gas systems" (D-17). The administrator chooses which levels each
phone uses. All the cases: [COMBINATIONS.md](COMBINATIONS.md). A structure for the whole business area:
[BUSINESS-AREA.md](BUSINESS-AREA.md).

## 4. What each side may rely on

- `vehicleId` and `tankId` never change, and are never shown as if they were the VIN or the serial number.
- The service that computes `tankId` receives no VIN, plate, `vehicleId` or business name.
- The tank block carries a version; a new version is added beside the old one.
- A reader that does not know a field ignores it and shows the rest.
- Neither side publishes that a record concerns a gas tank.
- No key or secret of one service is readable by the other.
