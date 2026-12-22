# Decisions

Every decision with what was weighed. Status: **Accepted** (by the project owner), **Proposed** (a
recommendation waiting for an answer), **Open** (not enough information), **Superseded**. An accepted
decision is not rewritten: a new one supersedes it.

| # | Decision | Status |
|---|---|---|
| D-01 | A separate public repository | Accepted, 22 Dec 2026 |
| D-02 | License: all rights reserved | Accepted, 22 Dec 2026 |
| D-03 | Working name TankTrace | Proposed |
| D-04 | Built on CarTrace: the car is identified by its `vehicleId` | Accepted, 22 Dec 2026 |
| D-05 | Languages and words | Accepted, 22 Dec 2026 |
| D-06 | LPG first, CNG later | Proposed |
| D-07 | Pilot without new contracts | Proposed |
| D-08 | The tank is an object of its own | Proposed |
| D-09 | One shared tank registry, or one per manufacturer | Open |
| D-10 | The link between tank and car is not public | Proposed |
| D-11 | The installer sends the reminders in the pilot | Proposed |
| D-12 | The expiry is calculated and explained | Proposed |
| D-13 | Recalls go through the platform | Proposed |

## D-01 · A separate public repository

- **Inside CarTrace**: shared code at hand, but another audience and another pace in a repository with its own
  track of work.
- **Separate** (chosen): its own design, reviews and history. The cost is keeping the shared parts aligned.

Public like the other ChainIntegrate products, hence the rule on sensitive data in [CLAUDE.md](../CLAUDE.md).
The name `vehicle-gas-tank-registry` describes the content, covers LPG and CNG, and survives a change of the
product's name.

## D-02 · License: all rights reserved

- **MIT**, as Cross_Chain: easier adoption, but anyone could sell the product.
- **All rights reserved** (chosen), as CarTrace: the code can be read and verified, used only with permission.

## D-03 · Working name TankTrace

For: in line with CarTrace and GasTrace, short, valid for LPG and CNG. Against: an unrelated product called
"Tank Track" exists; the word may say little to an Italian car owner. A quick web search found no product
with the same name; **the trademark registers have not been checked**. Needed before any public use.

## D-04 · Built on CarTrace

- **A car identifier of our own**: independent, but the same car would have two histories.
- **CarTrace's `vehicleId`** (chosen): the same opaque code for every business, the VIN never published, the
  owner's account and claims already designed. The cost is a dependency on CarTrace's service and timetable.

## D-05 · Languages and words

Repository in English; app always in Italian and English; no technical words in what clients see, allowed in
the repository. Same rule as CarTrace and GasTrace.

## D-06 · LPG first, CNG later (proposed)

| | LPG | CNG |
|---|---|---|
| Rule | One deadline | Periods that depend on type, approval and maker |
| Who works on it | Ordinary installers, if accredited | A dedicated circuit to be understood |
| Data already written down | Most, in the workshop's declaration; the serial is on the tank and its certificate | To verify |
| Reason to adopt | The workshop gets the replacement job | Less clear |

Against: it leaves out the case with the more frequent deadlines. The data model covers both from the start,
so that CNG needs no redesign.

## D-07 · Pilot without new contracts (proposed)

- **Full version at once**: the right roles and the manufacturer, but contracts, a review and a manufacturer
  are needed before knowing whether installers use it.
- **Pilot on CarTrace's registers** (recommended): the installer is registered as a workshop; the tank's data
  goes inside the encrypted record. Limits: the public role says "workshop", no manufacturer, no recall.

**Dependency**: at 22 December 2026 CarTrace's README lists its business area, where a workshop records a
service, as "next". The pilot cannot start before it, or needs a minimal page of its own (DESIGN §9).

## D-08 · The tank is an object of its own (proposed)

- **Only a field of a car's record**: simplest, but a tank's history is lost when it is removed, and a recall
  cannot find it.
- **An object with its own life** (recommended), fitted to a car from one date to another. In the pilot it is
  a structured block inside the record, already carrying the tank's identity, so that it can become a real
  object later without asking for the data again.

## D-09 · One shared tank registry, or one per manufacturer (open)

| | One register per manufacturer (GasTrace's model) | One shared registry (CarTrace's vehicle model) |
|---|---|---|
| Tank whose maker does not take part | Has no place | Entered by the installer |
| Maker joining later | Clean start, past tanks elsewhere | Its verified entries take precedence |
| Maker's control | Full, its own register | Over its own entries only |
| Contracts | Mostly exist | To adapt from `VehicleRegistry` |

The initial idea was the first. The second looks stronger, because most tanks on the road will have a maker
that does not take part. To decide after the pilot and a talk with a manufacturer.

## D-10 · The link between tank and car is not public (proposed)

- **Public link** `tankId` ↔ `vehicleId`: simple and checkable by anyone. But a manufacturer knows its serials:
  it could follow each car's visits and workshops.
- **Encrypted link, with a public commitment** (recommended): readable by whoever holds the record's key, and
  impossible to change afterwards. The cost: matching a recall needs another way (D-13).

## D-11 · The installer sends the reminders in the pilot (proposed)

The content is encrypted, so the server does not know the deadlines.

| Who calculates | For | Against |
|---|---|---|
| **The installer** (recommended for the pilot) | Has the customer, the date and a reason to call; works if the owner is not registered | Stops if the installer leaves |
| The owner's phone | Nothing leaves the phone | Only registered owners with the app; to be built |
| The server, with the month and a contact given on consent | Reliable | ChainIntegrate learns a deadline and a contact |

The three can coexist later. The owner's phone is the natural second step.

## D-12 · The expiry is calculated and explained (proposed)

- **Store only a date**: simple, but nobody can tell where it comes from, and it cannot be corrected if a rule
  changes.
- **Store the facts and the rule** (recommended): how the tank was fitted, the starting date, the rule applied
  and its version, with the resulting date. The page shows the reason next to the date.

## D-13 · Recalls go through the platform (proposed)

- **Give the manufacturer the owners' contacts**: fast, but discloses who they are.
- **Publish the recalled serials**: open to all, but only those who look find out.
- **The platform matches and notifies** (recommended): the manufacturer signs a list of serials; the platform
  finds the linked cars and notifies owners and installers; the manufacturer gets only totals. The platform
  must then hold the tank–car pairs, as opaque codes: to be stated in the privacy notice.
