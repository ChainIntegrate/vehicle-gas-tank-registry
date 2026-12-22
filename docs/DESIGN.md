# Design

Status: **first draft, before any code** (22 December 2026). What is proposed here and not yet accepted is
marked with its entry in [DECISIONS.md](DECISIONS.md). Legal rules refer to the rows of
[REGULATIONS.md](REGULATIONS.md), where each has its status. "CarTrace §n" is its
[`docs/DESIGN.md`](https://github.com/ChainIntegrate/MyCarBookService/blob/main/docs/DESIGN.md).

## 1. The problem

A car's gas tank has a deadline that its owner seldom knows. For LPG it is not written on the tank: it depends
on whether the system came with the car or was fitted later, and when (L3). The documents are on paper, in the
workshop's archive or in a drawer. A buyer cannot tell whether the tank was replaced, and a manufacturer
cannot tell which cars its tanks are on.

A reminder alone would be solved by a calendar. The register is justified by what a calendar does not do:
evidence signed by a professional, that follows the car at resale, and that a recall can use.

## 2. Principles

- **It records declarations.** Who said what, and when. It never states that a tank is safe or compliant, and
  it replaces no document required by law.
- **The tank and the car have separate lives.** A tank is fitted to a car from one date to another (D-08).
- **The car is CarTrace's.** Same `vehicleId`, same owner, same rules on who reads what (D-04).
- **Nothing personal on-chain.** Opaque identifiers, dates, fingerprints. VIN, plate, tank serial, documents
  and the tank–car link are encrypted (D-10).
- **Every date explains itself** (D-12).
- **It works with one participant.** An installer alone gets value, before any owner or manufacturer joins.
- **Usable from a phone, in plain words**, in Italian and English (D-05).

## 3. Who does what

| Who | Does | Pilot | Full version |
|---|---|---|---|
| **Installer, workshop** | Records installation, inspection, replacement, removal; reminds the customer | Yes, as a CarTrace workshop | With its own role |
| **Car owner** | Sees tank and deadline in the car's history; shares it at resale | Yes, if registered | Yes, with reminders on the phone |
| **Manufacturer** | Enters its tanks; starts a recall | No | Yes |
| **Buyer** | Reads what the owner shares, without an account | When CarTrace has share links | Yes |
| **ChainIntegrate** | Creates registers, computes identifiers, relays signed operations, keeps encrypted files | Yes | Also matches recalls (D-13) |

## 4. Data

### 4.1 Identities

- **Car**: CarTrace's `vehicleId`, an HMAC of the VIN made by its service with a secret key (CarTrace §4.1).
- **Tank**: `tankId`, made the same way from the approval mark and the normalised serial number, with a **separate key**.
  A plain hash would be reversible, since serials are short and often sequential. Whether serials are unique
  within an approval, and how makers write them, is to be checked on real plates.

### 4.2 The tank block

Inside the encrypted record of a CarTrace service. Draft, version 1:

| Field | Content | Note |
|---|---|---|
| `v` | Format version | |
| `fuel` | `lpg` or `cng` | |
| `event` | `installed`, `found`, `replaced`, `inspected`, `requalified`, `removed`, `refitted`, `scrapped` | `found`: already on the car when first recorded. `refitted`: taken off for a repair and put back, same deadline |
| `origin` | `factory` or `retrofit` | Decides the starting date (L3) |
| `tank` | Make, approval number, capacity, shape; serial number | The first four are in the declaration (L13); the serial is read on the tank or its certificate |
| `plateDate` | Year and month on the plate | Labelled as approval date, never as expiry (L8) |
| `tankId`, `salt` | The tank's code and a random value | For the later commitment (§7.3). Absent, with `serial` marked unreadable, when the serial cannot be read |
| `previousTank` | Same fields, for a replacement | The serial may be unknown |
| `start` | Starting date and its basis: first registration, inspection, installation | For a replacement also the declaration and sticker dates (L4, L17) |
| `expiry` | Resulting date, rule, version of the rule; or `waiting` (the starting date is still to come) or `unknown` | D-12. Never an estimate |
| `declaration` | Encrypted copy of the workshop's declaration | Optional |

The record holds a list: a car may have more than one tank or cylinder, common with CNG.

### 4.3 The life of a tank

`made → installed → (inspected…) → removed → scrapped`

- **Replaced**: one record closes the old tank and opens the new one.
- **Moved to another car**: ordinary for exchanged CNG cylinders (C11), not allowed for some types from
  deregistered cars (C8): the app follows the rule of each fuel and type. On a car born with LPG the new tank
  must be factory-new (L19).
- **Unknown past**: a first record on a car that already has its tank is a normal start. It is marked
  "recorded on…", so that nobody takes it for the installation.
- **Mistakes**: never overwritten; a correcting record refers to the earlier one (CarTrace §4.4).

### 4.4 What the chain reveals

In the pilot, the same as any CarTrace service: that a workshop recorded something on an opaque car, and when.
Nothing says that it concerns a gas tank. In the full version a public "gas installer" role reveals more: the
car behind the code has a gas system. To be weighed when the roles are designed.

Who may record each event, and the cases checked: [COMBINATIONS.md](COMBINATIONS.md).

## 5. Reading and sharing

CarTrace's rules apply unchanged: future records go to the verified holder of the car, past ones after a
confirmation, for example by the business that made them (CarTrace §5.3). For this product the installer's
confirmation matters most, because records often come before the owner registers.

What a buyer should see, still to agree with CarTrace: tank in place, deadline and its reason, who recorded it,
replacements. Without the workshop's prices and without the previous owner's data.

## 6. Deadlines and reminders

1. The app calculates the expiry from `origin`, `start` and the rule in force, and shows why.
2. The installer confirms it: the professional signs, the app suggests.
3. In the pilot the installer's page, opened with its key, lists the deadlines to come and prepares the message
   to the customer (D-11).
4. After a replacement, the app also reminds of the update of the registration document, due
   within thirty days (L16).

Contacting customers needs a legal basis: to be settled with an adviser before real use.

## 7. How tank, car and businesses are joined

The register is built around the installers (D-09). The mechanism is D-14; what is agreed with CarTrace is in
[CARTRACE-LINK.md](CARTRACE-LINK.md).

### 7.1 The two codes

```
VIN                      ── service ──►  vehicleId   (CarTrace, exists)
approval + serial number ── service ──►  tankId      (new, separate key)
```

Each business has its own register. Nobody writes in another's: records about the same car, or the same tank,
meet because they carry the same code.

### 7.2 Pilot: installer and car

One record in the installer's CarTrace register (`recordService`):

| Public | Encrypted |
|---|---|
| `vehicleId`, date, installer, fingerprint of the content, mileage commitment | The tank block of §4.2, `tankId` and a random salt included |

- **The installer's tank register** is the list of its records that hold a tank block, opened with its key: tanks
  fitted, cars, deadlines. No new contract.
- **The owner** receives the record as any other of the car.
- CarTrace's contract asks for a mileage commitment in every record: the installer reads the mileage too.
- The service that computes `tankId` sees the serial number for a moment, as it does with the VIN, and keeps
  neither the serial nor the pair.

### 7.3 Later: the manufacturer

1. On a site of its own (D-15), it gets a register and enters each tank it makes: `tankId` public, data encrypted.
2. Tanks already fitted match by themselves: same tank, same code.
3. To know on which car a tank is, installers send the platform the pair `tankId`–`vehicleId`. A new version of the
   installer's record carries a public commitment, `keccak256(tankId, salt)`: the platform checks the pair against
   it without reading the content.
4. The owner's app can then show "confirmed by the manufacturer" next to the tank.
5. Recalls use the same pairs (§8).

### 7.4 What follows from the structure

- **A tank's present place** is the last installation without a removal. Two cars for the same tank are a conflict
  to show, never to resolve silently. Without pairs, in the pilot, only the same installer's records can reveal
  it.
- **Exchanged CNG cylinders** (C11) are the ordinary case of the same mechanism: removed from one car, fitted to
  another, same `tankId`.
- **A buyer** sees the tank through the car's shared history, never by looking up a serial number.

### 7.5 Contracts

- **Pilot: none.**
- **Full version**: a second factory with new roles (gas installer, tank manufacturer), the commitment of §7.3 and a
  record type for a tank with no car, for manufacturers. CarTrace's vehicle registry accepts more than one factory
  (`setFactory`, CarTrace §6.4), so it stays as it is. Present roles are fixed (`ServiceRoles.sol`, `MAX_ROLE = 7`).
- The present `ServiceRegistry` is at 23.3 KB of the 24 KB limit (CarTrace §6.4): the additions need room to be made,
  or a separate contract for manufacturers.

They follow the security rules in [CLAUDE.md](../CLAUDE.md) and are reviewed before any deployment.

## 8. Recalls (full version)

1. The manufacturer signs a list or range of its serials, with the reason and what to do.
2. The platform computes the `tankId`s and finds the linked cars.
3. It notifies registered owners and the installers, who can reach the others.
4. The manufacturer sees totals: tanks recorded, notified, replaced. No cars, no people.

Weak points to solve: a recall of a single serial could be used to probe one car, so a minimum size or a check
by ChainIntegrate is needed; totals on small numbers can identify someone. The legal duties remain the
manufacturer's (R1).

## 9. The pilot

**Goal**: learn whether installers record tanks in daily work and whether it brings customers back.

**Needed before starting**

1. The two LPG points still open: start of a replacement tank (L4), revision or replacement (L5).
2. The link agreed with CarTrace, R-4 and R-6 first ([CARTRACE-LINK.md](CARTRACE-LINK.md)), and its business area
   with the "gas systems" level (D-15).
3. The format of §4.2, tried on a few real declarations kept out of this repository.
4. Privacy: roles, notice to customers, legal basis for reminders.
5. One installer accredited for LPG tank replacement.

CNG is switched on when C1 to C11 are verified; the format already covers it (D-06).

**Steps**: demo with invented data; one installer with a few consenting customers; review of the results; then
the decision on the full version.

**What to measure**: time to record one tank, share of jobs recorded, customers back before the deadline,
owners who register.

**Towards the full version**: useful results from the pilot, a manufacturer willing to take part, D-13 decided,
a review of the design.

## 10. Open points

1. Starting date for a replacement tank (L4), and whether replacement is the only way at ten years (L5).
2. The requests to CarTrace (CARTRACE-LINK §3).
3. The signed proof of a level: its form and how long it lasts (R-9).
4. Uniqueness and format of serial numbers (§4.1).
5. Hosting of the service that computes `tankId`, and the copy of its key (R-7).
6. Who confirms a tank when owner and installer, or two businesses, disagree (COMBINATIONS, G-4).
7. Privacy roles and legal basis, recalls included.
8. Business model: discussed outside this repository.
9. Trademark check of the name (D-03).
