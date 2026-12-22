# The link with CarTrace

This project and CarTrace are separate: two repositories, two tracks of work, two sites (D-15). They meet on the
car's code. This document is the agreement between them: what CarTrace offers today, what is asked of it, what
each side may rely on. A change that touches it is agreed by both before the code.

Status: **proposal, not yet discussed with CarTrace** (22 December 2026). CarTrace read at commit `9fc2bc3`.

## 1. Who does what

| | CarTrace | This project |
|---|---|---|
| The car: VIN to `vehicleId`, owner, claim, sale | Yes | Never computes a `vehicleId` itself |
| The business's register, its role and authorization | Yes, its factory | Uses it |
| The installer's pages: tanks, deadlines, reminders | No | Yes |
| The tank: `tankId`, format of the tank block, deadline rules | Shows what it receives | Yes |
| The owner's view | Yes, in the car's story | Supplies the format and the words |

## 2. What exists

| What | Where in CarTrace | Usable from here today? |
|---|---|---|
| VIN to `vehicleId` | `POST /api/vehicle-id` | No: it needs a CarTrace session, given only to its own site |
| Encrypted files | `POST /api/files`, a session or a staff phone's signature | No from a browser: other origins are refused |
| Sending a signed record | `POST /relay/op`, `recordService` | After adding this site to `allowedOrigins`, a setting |
| Record format | Encrypted envelope, content opaque to the server | Yes: the tank block needs no change on the server |
| Records of a car | `ServiceRecorded`, indexed by `vehicleId` | Yes, public |
| Handing the key to the owner | `shareRecordKey` | Yes, with the owner's public key |

The account must have the `cartrace` project enabled, and the installer an active register, created by
ChainIntegrate with the role "workshop" for the pilot.

## 3. What is asked of CarTrace

| # | Request | Why | Alternative weighed |
|---|---|---|---|
| R-1 | A server-to-server way to `vehicle-id` and `files`, with a key of this project's own, limits per business, and the account checked | The two sites keep separate sessions | Opening CarTrace's session to a second site: simpler, but a weakness of one site would reach the other |
| R-2 | This site among the relayer's `allowedOrigins` | Signed records are sent from here | Sending through our server: one more step, no gain |
| R-3 | The tank block shown in the car's story and in shared stories | The owner sees the tank where the car is | A link to this site: one more place for the owner |
| R-4 | The format of a business's encrypted record agreed together | It is not fixed yet: CarTrace's business area is still to be made | Deciding it alone: CarTrace could not show it |
| R-5 | The register's data key made in one way for both | One business, one key, whichever site it uses first | Two keys: the business would lose sight of half its records |

R-4 and R-5 come first: they are choices CarTrace has to make anyway, and changing them later is costly.

## 4. What each side may rely on

- The `vehicleId` of a car never changes, and it is never shown to users as if it were the VIN.
- The tank block carries a version; a new version is added beside the old one.
- A reader that does not know a field ignores it and shows the rest.
- Neither side publishes that a record concerns a gas tank.
- No key or secret of one service is readable by the other.
