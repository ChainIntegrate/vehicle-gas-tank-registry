# Decisions

Every decision with what was weighed. Status: **Accepted** (by the project owner), **Proposed** (a
recommendation waiting for an answer), **Deferred** (to be taken later, on purpose), **Open** (not enough
information), **Superseded**. An accepted
decision is not rewritten: a new one supersedes it.

| # | Decision | Status |
|---|---|---|
| D-01 | A separate public repository | Accepted, 22 Dec 2026 |
| D-02 | License: all rights reserved | Accepted, 22 Dec 2026 |
| D-03 | Working name TankTrace, final name before any public use | Accepted, 22 Dec 2026 |
| D-04 | Built on CarTrace: the car is identified by its `vehicleId` | Accepted, 22 Dec 2026 |
| D-05 | Languages and words | Accepted, 22 Dec 2026 |
| D-06 | LPG starts; CNG is part of the project, on the same structure | Accepted, 22 Dec 2026 |
| D-07 | Pilot without new contracts | Accepted, 22 Dec 2026 |
| D-08 | The tank is an object of its own | Accepted, 22 Dec 2026 |
| D-09 | The register is built around the installers; manufacturers join later | Accepted, 22 Dec 2026 |
| D-10 | The link between tank and car is not public | Accepted, 22 Dec 2026 |
| D-11 | The installer sends the reminders in the pilot | Accepted, 22 Dec 2026 |
| D-12 | The expiry is calculated and explained | Accepted, 22 Dec 2026 |
| D-13 | Recalls go through the platform | Deferred until after the pilot |
| D-14 | How tank, installer, manufacturer and car are joined | Accepted, 22 Dec 2026 |
| D-15 | The tank register here, the installer's pages in CarTrace | Accepted, 22 Dec 2026; the link is to agree with CarTrace |
| D-16 | ChainIntegrate opens the levels; a business may have several | Accepted, 22 Dec 2026 |
| D-17 | The dealer too can create a tank; two gas levels | Accepted, 22 Dec 2026 |
| D-18 | Corrections: the original stays visible, with the reason | Principle accepted, 28 Dec 2026; the rules are proposed |
| D-19 | Two deadlines for the same tank; "attested" and "confirmed" | Proposed |
| D-20 | A tank whose serial number cannot be read | Proposed |
| D-21 | Records made late, or after a suspension | Proposed |
| D-22 | A key for each job; the reader is told that something was left out | Proposed |
| D-23 | Without a connection every job stays a draft | Proposed |
| D-24 | New cars: the two starting dates, and the car's fuel | Proposed; the date asked at delivery accepted, 28 Dec 2026 |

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
with the same name; **the trademark registers have not been checked**.

Accepted as a working name only: the final one is chosen before any public use, after that check.

## D-04 · Built on CarTrace

- **A car identifier of our own**: independent, but the same car would have two histories.
- **CarTrace's `vehicleId`** (chosen): the same opaque code for every business, the VIN never published, the
  owner's account and claims already designed. The cost is a dependency on CarTrace's service and timetable.

## D-05 · Languages and words

Repository in English; app always in Italian and English; no technical words in what clients see, allowed in
the repository. Same rule as CarTrace and GasTrace.

## D-06 · LPG starts, CNG is part of the project

| | LPG | CNG |
|---|---|---|
| Rule | One deadline | Periods that depend on type, approval and maker |
| Who works on it | Ordinary installers, if accredited | A dedicated circuit to be understood |
| Data already written down | Most, in the workshop's declaration; the serial is on the tank and its certificate | To verify |
| Reason to adopt | The workshop gets the replacement job | Less clear |

Decided: the pilot starts with LPG, whose rules are checked, and CNG is not left out. Format, screens and
identities are designed for both from the first version; CNG is switched on when its rules are verified.

The structure is the same, with three differences it must bear from the start: a car may have several
cylinders; each is requalified more than once in its life; and at requalification a cylinder may be exchanged
for another already requalified (REGULATIONS C11), so moving from car to car is normal for CNG, while for LPG it
is an exception.

## D-07 · Pilot without new contracts

- **Full version at once**: the right roles and the manufacturer, but contracts, a review and a manufacturer
  are needed before knowing whether installers use it.
- **Pilot on CarTrace's registers** (chosen): the installer is registered as a workshop; the tank's data
  goes inside the encrypted record. Limits: the public role says "workshop", no manufacturer, no recall.

**Dependency**: at 22 December 2026 CarTrace's README lists its business area, where a workshop records a
service, as "next". Two routes were weighed: a minimal page here, independent but with sign-in, keys and
recording built twice; or **the tank added to CarTrace's business area** (chosen), built once and useful to
both, on CarTrace's timetable. To agree with CarTrace. Meanwhile, here: the data format and a demo with invented
data.

## D-08 · The tank is an object of its own

- **Only a field of a car's record**: simplest, but a tank's history is lost when it is removed, and a recall
  cannot find it.
- **An object with its own life** (chosen), fitted to a car from one date to another. In the pilot it is
  a structured block inside the record, already carrying the tank's identity, so that it can become a real
  object later without asking for the data again.

## D-09 · The register is built around the installers

| | One register per manufacturer (GasTrace's model) | One shared registry (CarTrace's vehicle model) |
|---|---|---|
| Tank whose maker does not take part | Has no place | Entered by the installer |
| Maker joining later | Clean start, past tanks elsewhere | Its verified entries take precedence |
| Maker's control | Full, its own register | Over its own entries only |
| Contracts | Mostly exist | To adapt from `VehicleRegistry` |

The initial idea was the first. It would leave out most tanks on the road, whose maker does not take part.

Decided: the register is **vertical on the installers**. They are the ones who have tank and car in front of
them, and the register has value with them alone. Manufacturers join later, on tanks already recorded, without
moving any data. The way it is done is D-14.

## D-10 · The link between tank and car is not public

- **Public link** `tankId` ↔ `vehicleId`: simple and checkable by anyone. But a manufacturer knows its serials:
  it could follow each car's visits and workshops.
- **Encrypted link, with a public commitment** (chosen): readable by whoever holds the record's key, and
  impossible to change afterwards. The cost: matching a recall needs another way (D-13).

## D-11 · The installer sends the reminders in the pilot

The content is encrypted, so the server does not know the deadlines.

| Who calculates | For | Against |
|---|---|---|
| **The installer** (chosen for the pilot) | Has the customer, the date and a reason to call; works if the owner is not registered | Stops if the installer leaves |
| The owner's phone | Nothing leaves the phone | Only registered owners with the app; to be built |
| The server, with the month and a contact given on consent | Reliable | ChainIntegrate learns a deadline and a contact |

The three can coexist later. The owner's phone is the natural second step.

## D-12 · The expiry is calculated and explained

- **Store only a date**: simple, but nobody can tell where it comes from, and it cannot be corrected if a rule
  changes.
- **Store the facts and the rule** (chosen): how the tank was fitted, the starting date, the rule applied
  and its version, with the resulting date. The page shows the reason next to the date.

## D-13 · Recalls go through the platform (deferred)

- **Give the manufacturer the owners' contacts**: fast, but discloses who they are.
- **Publish the recalled serials**: open to all, but only those who look find out.
- **The platform matches and notifies** (recommended): the manufacturer signs a list of serials; the platform
  finds the linked cars and notifies owners and installers; the manufacturer gets only totals. The platform
  must then hold the tank–car pairs, as opaque codes: to be stated in the privacy notice.

Deferred until a manufacturer takes part. The structure of D-14 keeps this way open.

## D-14 · How tank, installer, manufacturer and car are joined

The joint is not a place where everyone writes: it is the **tank's code** (`tankId`), computed by the service from
approval and serial number, and always the same for the same tank. As CarTrace does with the car's code, each
business writes in its own register and the pieces meet through the codes.

**Where tanks are recorded**

| | For | Against |
|---|---|---|
| A shared contract, one token per tank | One place, one current state | Who holds the token, who may change it, disputes between installers; a new contract before the pilot |
| **One register per installer, joined by the code** (chosen) | CarTrace's model; each installer owns its data; works in the pilot; a manufacturer adds a register of its own | The state of a tank is computed by reading several registers |

**How the installation is recorded**

| | For | Against |
|---|---|---|
| Two records, one for the car and one for the tank | Each history is public on its own side | Same installer, same minute: whoever knows the tank's code finds the car, against D-10 |
| **One record, on the car, with the tank sealed inside** (chosen) | One signature; nothing to correlate; the owner receives it as any CarTrace record | From the tank's side the car is found only by the installer or through the platform |

**When the manufacturer joins**, it enters its tanks in its own register: code public, data encrypted. A tank
already recorded by an installer has the same code, so the two match with no migration. The match is made by the
platform from pairs of codes that installers send (DESIGN §7.3), never by the manufacturer.

What it costs: the platform would know which opaque tank is on which opaque car. In the pilot it does not need
to, so the pairs are not collected; installers can send them later, since they keep their own data. An installer
that has left cannot.

## D-15 · The tank register here, the installer's pages in CarTrace

| | For | Against |
|---|---|---|
| Everything inside CarTrace | One project | Manufacturers and tank rules are foreign to a product about cars |
| A separate site for installers | Its own pace; a product of its own | A workshop that also does servicing would use two sites; sign-in, keys and recording built twice; two places to protect |
| **Tank register here, pages in CarTrace** (chosen) | One site and one key for the workshop; each project keeps its subject | The pilot waits for CarTrace's business area |

- In CarTrace a business asks for the **levels** it needs in its settings (D-16); "gas systems" is one of them.
- This project makes the tank: code, format, deadline rules. CarTrace joins it to the car.
- **Manufacturers get a site of their own**, here, when they come: their work is far from that of owners, dealers
  and workshops.
- The two projects keep separate repositories and conversations; what passes between them is
  [CARTRACE-LINK.md](CARTRACE-LINK.md).

## D-16 · ChainIntegrate opens the levels; a business may have several

- **The business opens them itself**: immediate, but anyone could present itself as a gas installer.
- **ChainIntegrate opens them on request** (chosen): one more step, and the owner can rely on it.

Real businesses mix activities: tyre shop and body shop, tyre shop and gas installer. The register keeps one public
role, the main activity; the levels add up. All the cases: [COMBINATIONS.md](COMBINATIONS.md).

## D-17 · The dealer too can create a tank; two gas levels

A car often meets the dealer before any installer: a new car born with LPG, or a used one with a tank already
fitted.

- **Only installers create tanks**: every tank seen by an accredited business, but the dealer's cars stay out until
  their first gas job, years later.
- **The dealer too** (chosen): the tank exists from the sale.

Two levels follow. "Tank data" records the tank found on the car; "gas systems", for accredited businesses, also
records fitting, replacement and removal. With a single level, either a dealer could sign a replacement it may not
do, or a dealer without accreditation could not create a tank.

## D-18 · Corrections: the original stays visible, with the reason

Asked by the project owner for this project and for CarTrace: nothing is deleted, the original stays visible, the
correction carries its reason. Proposed rules for a tank:

- **Who**: the owner of the register that made the record. Another business cannot correct it: it makes its own
  record, or confirms (D-19).
- **The reason** is required, in the encrypted part: a short list and a note. Whoever opens a shared story sees that a
  record was corrected; the reason only if that job is included.
- **The deadline** uses the last correction. If the correction moves it later, both dates are shown until a business
  with "gas systems" confirms: otherwise a tank could be given more time in silence. A confirmation of the earlier
  version does not pass to the new one.
- **A corrected serial number** is another tank code. **Wrong car**: the record is shown there as cancelled, without
  naming the other car, and made again on the right one.
- Adding a date that was still to come is a new record, not a correction.

## D-19 · Two deadlines for the same tank

- **The latest record**: simple, but the last to write would decide, right or wrong.
- **The earliest date, with a notice, until a business with "gas systems" confirms** (proposed): prudent, and it has
  an end. Only attested records of the same tank code are compared.

A deadline recorded with "tank data" is **attested**: an authorized business declared it, with its starting date.
Only "gas systems" may **confirm** one, with a new event `confirmed` that names the record confirmed; it changes no
starting date and is neither a fitting nor a revision.

## D-20 · A tank whose serial number cannot be read

- **Match it to the car's other tank**: convenient, but it would state something nobody has checked.
- **Never match it by itself** (proposed): it stays visible with its own deadline and a note. If that deadline is
  earlier than the one shown, a neutral notice says so. A "gas systems" business that reads the serial closes the
  case with a confirmation.

## D-21 · Records made late, or after a suspension

Proposed: the story shows how many days after the job a record was made, past a threshold to be decided. A record made
after the business lost the level does not count for the deadline until another authorized business confirms it. An
honest draft signed late falls in the same case, so the notice is neutral.

## D-22 · A key for each job

- **One key per visit**, as first proposed: sharing one job would share them all.
- **A key for each job in the same file** (proposed by CarTrace): the owner leaves a job out, the rest still checks,
  and the reader's page says that something is missing, without saying what. The type of the job is encrypted too.

To be settled before the first record: records cannot be rewritten.

## D-23 · Without a connection every job stays a draft

The car's code and the tank's code both come from a service, so nothing can be signed offline. Proposed: the job is
kept as an encrypted draft on the phone and signed when the connection is back, with its true date. A phone lost before
then loses its drafts: the page shows how many are waiting.

## D-24 · New cars

- **Born with LPG**: the dealer records the tank "waiting for the date"; the ten years run from **first
  registration**, not from delivery. The two may be months apart, so they are two fields.
- **System fitted later**: the ten years run from its **inspection**.
- **The date is asked at delivery** (accepted): the registration document, or its copy, is there by then.
- **The car's fuel** among its details (CarTrace): without it, a petrol car and an LPG car whose tank nobody recorded
  look the same. With it, the second reads "tank not recorded yet".
