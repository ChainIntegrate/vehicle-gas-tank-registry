# CarTrace's business area with levels: proposed structure

A proposal for CarTrace's track of work, which decides and has answered with its own version: where the two differ,
CarTrace's holds ([CARTRACE-LINK.md](CARTRACE-LINK.md), status). It starts from the pages CarTrace already lists
(its README, section D, read at commit `9fc2bc3`) and adds the levels (D-16, D-17).

## 1. The idea

One area for every business. A **common part** that all of them have, and **levels** that add record types and
pages. Levels add up, are opened by ChainIntegrate, and can change at any time. The public role stays one and
fixed.

## 2. The common part

| Page | What it does | In CarTrace's list? |
|---|---|---|
| Activation request | Name, main activity, account, **levels asked for**, "do you sell cars and want to certify them?" | Yes, the last two are new |
| First sign-in | Data password, recovery code, the register's data key | Yes |
| Overview | What needs attention: deadlines, records waiting for a date, end of the authorization | Yes, wider |
| Cars | The cars the business has worked on; one car with all its records, whatever the level | Partly ("Services") |
| New record | The car once (VIN, mileage), then the jobs done, chosen among the open levels; review; signature | Partly ("Services") |
| Handing over to owners | The record's key to the car's holder; past records confirmed | Yes |
| Staff phones | Authorize, name, remove; **which levels each phone uses** | Yes, the last is new |
| Levels | Open, suspended, available; the request for another | New |
| Settings | Handover of the register, export | Yes, "later" |

## 3. The levels

Names and list to be decided by CarTrace; the two for gas are decided.

| Level | Adds | Condition |
|---|---|---|
| Servicing | Service, repair, parts | |
| Tyres | Fitting, seasonal change, tread | |
| Body work | Repair, paint | |
| Inspections | Outcome of an inspection, mileage | Role to be checked by ChainIntegrate |
| Car sales | Certified cars, offer to the customer | **Role dealer or car manufacturer** (contract) |
| Tank data | Tank found on the car | |
| Gas systems | Fitting, replacement, removal; deadlines and messages to customers; includes "tank data" | Accreditation |

## 4. One visit, one record, several jobs

A tyre shop with "gas systems" changes the tyres and replaces the tank in the same visit: one record, one signature,
two blocks. The encrypted record is a list of blocks, each with its type and version, and the level it was made
under (R-4, R-9). A reader shows the blocks it knows and says that there are others.

The correction of one block is a new record that refers to the earlier one, as today.

## 5. On ChainIntegrate's side

An internal page, for each register: levels open, suspended and removed, with dates; what was checked and when;
requests waiting. It keeps the reference of the accreditation, not a copy of the documents, unless an adviser says
otherwise.

The proof of a level (R-9) is a short statement (register, level, from, to) signed by a **dedicated key** with no
other power, never ChainIntegrate's own profile. It is renewed by the service while the level is open.

## 6. Suggested order of work

1. The record as a list of blocks (R-4) and the proof of a level (R-9): everything else rests on them.
2. The common part with one ordinary level, servicing.
3. Levels: ChainIntegrate's page, the business's page, phones.
4. "Tank data", then "gas systems", with the service that gives the tank's code (R-7) and the rules (R-8).
5. The tank in the car's story for owners (R-3).

## 7. Questions for CarTrace

1. Where the open levels are kept, and how long a proof lasts: it must allow a phone to work offline.
2. Whether a phone that lost the connection may sign with a proof that has just expired.
3. The register's data keys: the relayer does not send `setDataSigned` yet, and the first sign-in needs it.
4. How a record made under a level that was missing is shown to the owner.
5. Whether the level appears in shared stories: it says more than the public role does.
