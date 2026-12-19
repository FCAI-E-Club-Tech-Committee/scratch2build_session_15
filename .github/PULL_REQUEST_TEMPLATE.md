## Week 8 Session 15 — CORS Diagnostic Mini-Task
- **Student Name:**
- **Capstone Squad:**

## 2-Sentence Concept Explanation
Explain **why** the browser blocked the request from `http://localhost:3000` to `http://localhost:5000` and **which header/middleware** fixed it:
>

## Verification Checklist
- [ ] Backend runs cleanly on `http://localhost:5000` with `cors` and `express.json()` middleware enabled
- [ ] Frontend served on `http://localhost:3000` displays zero CORS errors in Chrome DevTools Console
- [ ] `POST /api/activities` payload parses cleanly and updates the UI list without refreshing
- [ ] Confirmed `Access-Control-Allow-Origin` header appears in DevTools → Network → Response Headers

### Tests

Tick each request you tested and write the result you got.

| Done | Request | Expected | My result |
| --- | --- | --- | --- |
| [ ] | `GET /api/activities` | `200 OK` with the `Access-Control-Allow-Origin: http://localhost:3000` header | |
| [ ] | `POST /api/activities` from the UI form | `201 Created`, and the new activity appears immediately in the list | |

### Screenshots

Add screenshots of your Chrome DevTools Console and Network → Response Headers.

### Bug Report

Fill this in only if you got stuck. Follow the 4-Step Unblocking Rule:

1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Thunder Client**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord.

**Error message:**

**Expected:**

**Actual:**
