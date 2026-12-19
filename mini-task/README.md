# Mini-Task – CORS Diagnostic: Fix 3 Bugs

A **15-minute live challenge** (00:35 – 00:50). Debug a real Cross-Origin Resource Sharing (**CORS**) error and a request payload mismatch between a frontend running on port `3000` and a Node/Express backend running on port `5000`.

---

## Table of Contents

- [What You Will Practice](#what-you-will-practice)
- [Files](#files)
- [Before You Start](#before-you-start)
- [Step 1 – Clone and Open](#step-1--clone-and-open)
- [Step 2 – Complete the Task](#step-2--complete-the-task)
- [Done Checklist](#done-checklist)
- [Stuck?](#stuck)

---

## What You Will Practice

- Fixing a CORS error with the `cors` middleware and the `Access-Control-Allow-Origin` response header
- Parsing JSON request bodies with `express.json()`
- Sending `Content-Type: application/json` from a `fetch()` `POST` call
- Verifying requests in Chrome DevTools (Console and Network)

## Files

| File | What it is | Do you edit it? |
| --- | --- | --- |
| `server/server.js` | **Buggy** Express API on port `5000` (missing `cors` and the JSON parser) | **Yes** |
| `client/index.html` | Frontend UI served on port `3000` | No |
| `client/styles.css` | Clean dark-slate styling | No |
| `client/app.js` | **Buggy** `fetch()` client, missing the `Content-Type` header | **Yes** |

## Before You Start

- Node.js, Git and Google Chrome
- Two separate terminals: one for the backend on port `5000`, one for the frontend on port `3000`

## Step 1 – Clone and Open

```bash
git clone https://github.com/FCAI-E-Club-Tech-Committee/scratch2build_session_15.git
cd scratch2build_session_15
npm install
git checkout -b feature/yourname-cors-fix
```

## Step 2 – Complete the Task

1. Start the Express backend API (port `5000`) in terminal 1:

   ```bash
   npm run minitask:server
   ```

2. Start the frontend client UI (port `3000`) in terminal 2:

   ```bash
   npm run task:client
   ```

3. Open `http://localhost:3000` in Chrome and press `F12` to open **DevTools → Console**.
4. Fix the three bugs:
   - **Bug 1 (`mini-task/server/server.js`):** import `cors` and register `app.use(cors({ origin: "http://localhost:3000" }))`, so the backend emits the `Access-Control-Allow-Origin` response header.
   - **Bug 2 (`mini-task/server/server.js`):** register `app.use(express.json())` before your routes, so Express parses incoming JSON payloads into `req.body`.
   - **Bug 3 (`mini-task/client/app.js`):** add `headers: { "Content-Type": "application/json" }` to the `fetch()` `POST` call, so Express recognizes the JSON body.
5. Restart the backend after editing `server.js`.
6. Verify in DevTools:
   - `GET /api/activities` returns `200 OK`, and the response includes `Access-Control-Allow-Origin: http://localhost:3000`.
   - Submitting a new activity through the UI form returns `201 Created`, and the activity appears immediately in the list.
7. Commit, push your branch and open a Pull Request targeting `main`:

   ```bash
   git add mini-task/
   git commit -m "fix(cors): resolve CORS header and JSON payload parsing between :3000 and :5000"
   git push -u origin feature/yourname-cors-fix
   ```

## Done Checklist

- [ ] Backend runs cleanly on `http://localhost:5000` with `cors` and `express.json()` middleware enabled
- [ ] Frontend served on `http://localhost:3000` displays zero CORS errors in the Chrome DevTools Console
- [ ] `POST /api/activities` payload parses cleanly and updates the UI list without refreshing
- [ ] `Access-Control-Allow-Origin` header appears in DevTools → Network → Response Headers

When everything passes, type **`DONE`** in the live session chat.

## Stuck?

| Symptom | Where to look |
| --- | --- |
| A CORS error in the Console | Open DevTools → Network and look at the response headers of the request |
| `req.body` is `undefined`, or the `POST` request fails | Is `express.json()` registered before your routes, and does the client send a `Content-Type` header? |
| Your changes to `server.js` have no effect | Did you restart the backend after editing `server.js`? |

Still stuck? Ask in the live chat or in Discord `#technical-support` with your code snippet and a screenshot of the error.
