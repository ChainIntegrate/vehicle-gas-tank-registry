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
| `event` | `installed`, `replaced`, `inspected`, `removed`, `scrapped` | |
| `origin` | `factory` or `retrofit` | Decides the starting date (L3) |
| `tank` | Make, approval number, capacity, shape; serial number | The first four are in the declaration (L13); the serial is read on the tank or its certificate |
| `plateDate` | Year and month on the plate | Labelled as approval date, never as expiry (L8) |
| `previousTank` | Same fields, for a replacement | The serial may be unknown |
| `start` | Starting date and its basis: first registration, inspection, installation | For a replacement also the declaration and sticker dates (L4, L17) |
| `expiry` | Resulting date, rule, version of the rule | D-12 |
| `declaration` | Encrypted copy of the workshop's declaration | Optional |

A car may have more than one tank or cylinder, common with CNG: one block for each.

### 4.3 The life of a tank

`made → installed → (inspected…) → removed → scrapped`

- **Replaced**: one record closes the old tank and opens the new one.
- **Moved to another car**: refused or flagged according to the rules (C8). On a car born with LPG the new tank
  must be factory-new (L19).
- **Unknown past**: a first record on a car that already has its tank is a normal start. It is marked
  "recorded on…", so that nobody takes it for the installation.
- **Mistakes**: never overwritten; a correcting record refers to the earlier one (CarTrace §4.4).

### 4.4 What the chain reveals

In the pilot, the same as any CarTrace service: that a workshop recorded something on an opaque car, and when.
Nothing says that it concerns a gas tank. In the full version a public "gas installer" role reveals more: the
car behind the code has a gas system. To be weighed when the roles are designed.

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

## 7. Contracts

**Pilot: none.** Records go in CarTrace's business registers (`ServiceRegistry.recordService`).

**Full version**, only a direction for now:

- a registry of tanks, shared or one per manufacturer (D-09);
- new versions of the business registers, with roles for gas installers and tank manufacturers, from a second
  factory. CarTrace's vehicle registry accepts more than one factory (`setFactory`, CarTrace §6.4), so it stays
  as it is. The present roles are fixed (`ServiceRoles.sol`, `MAX_ROLE = 7`);
- a commitment to the tank–car link in the installation record (D-10).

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
2. A way for the workshop to record. Two routes: wait for CarTrace's business area and add the tank block to it,
   or build here a minimal page on CarTrace's service. The first avoids building twice; the second does not
   wait. To agree with CarTrace.
3. The format of §4.2, tried on a few real declarations kept out of this repository.
4. Privacy: roles, notice to customers, legal basis for reminders.
5. One installer accredited for LPG tank replacement.

**Steps**: demo with invented data; one installer with a few consenting customers; review of the results; then
the decision on the full version.

**What to measure**: time to record one tank, share of jobs recorded, customers back before the deadline,
owners who register.

**Towards the full version**: useful results from the pilot, a manufacturer willing to take part, D-09 decided,
a review of the design.

## 10. Open points

1. Starting date for a replacement tank (L4), and whether replacement is the only way at ten years (L5).
2. Shared registry or one per manufacturer (D-09).
3. Route for the pilot's recording page (§9).
4. Uniqueness and format of serial numbers (§4.1).
5. Where the service that computes `tankId` lives, and who keeps its key.
6. Who confirms a tank when owner and installer disagree.
7. Privacy roles and legal basis, recalls included.
8. Business model: discussed outside this repository.
9. Trademark check of the name (D-03).
