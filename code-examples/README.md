# Code Examples – Full-Stack Integration, CORS & State Sync

The live demo code from Session 15, ready to run and revise after the session. The demos show the browser Same-Origin Policy, the `Access-Control-Allow-Origin` response header, payload validation, and client-side state updates.

---

## Table of Contents

- [Files](#files)
- [How to Run](#how-to-run)
- [Examples](#examples)

---

## Files

| # | File | Topic | Runs in |
| --- | --- | --- | --- |
| 1 | `01-cors-block-vs-fix/server-blocked.js` | Port `5000`, no CORS header, triggers the browser error | Node.js |
| 2 | `01-cors-block-vs-fix/server-fixed.js` | Port `5000`, configured `cors()` middleware | Node.js |
| 3 | `01-cors-block-vs-fix/client-test.html` | Port `3000`, the client that calls the API on port `5000` | Browser |
| 4 | `02-payload-validation/server.js` | Port `5000`, `express.json()` and `400` vs. `201` validation | Node.js |
| 5 | `03-client-state-sync/index.html` | Port `3000`, optimistic UI delete and rollback | Browser |

## How to Run

1. Run `npm install` once from the repository root.
2. Start a demo server with its npm script:

   | Demo | Command |
   | --- | --- |
   | Demo 1, blocked server | `npm run demo:cors-block` |
   | Demo 1, fixed server | `npm run demo:cors-fix` |
   | Demo 2 | `npm run demo:payload` |

3. Demo 3 has no server: open `03-client-state-sync/index.html` with Live Server (port `3000`).

---

## Examples

### 1. CORS Block vs. Fix (`01-cors-block-vs-fix/`)

**What it shows:** The browser blocks requests from port `3000` to port `5000` without the `Access-Control-Allow-Origin` header. Switching to `server-fixed.js` shows `200 OK`.

**Expected output:**

```text
server-blocked.js:  the browser blocks the request and the page status shows BLOCKED / ERROR
server-fixed.js:    200 OK
```

### 2. Payload Validation (`02-payload-validation/`)

**What it shows:** A `POST` request sent with `express.json()` commented out leaves `req.body` as `undefined`. With `express.json()` re-enabled, the server answers `400` or `201` depending on the payload.

**Expected output:**

```text
express.json() commented out:  req.body is undefined
express.json() enabled:        400 (missing title) vs. 201 (saved)
```

**Common mistake:** Leaving `express.json()` out. Then `req.body` is `undefined`.

### 3. Client State Sync (`03-client-state-sync/`)

**What it shows:** Immediate DOM updates on `DELETE` (optimistic UI), and a rollback when the server returns an error.
