# 🛠 Scratch2Build — Week 8 Session 15 Diagnostic Mini-Task: CORS & Full-Stack Sync

Welcome to **Session 15 (Week 8 Online “Discover” Sync)**! In this 15-minute live diagnostic sprint, you will debug a real Cross-Origin Resource Sharing (**CORS**) error and request payload mismatch between a frontend running on **port `3000`** and a Node/Express backend running on **port `5000`**.

---

## 🚀 1. Quick Setup (2 Minutes)
```bash
git clone https://github.com/FCAI-E-Club-Tech-Committee/scratch2build_session_15.git
cd scratch2build_session_15
npm install
git checkout -b feature/yourname-cors-fix
```

## ▶️ 2. Run Both Servers (Two Separate Terminals)
- **Terminal 1 (Express Backend API — Port `5000`):**
  ```bash
  npm run minitask:server
  ```
- **Terminal 2 (Frontend Client UI — Port `3000`):**
  ```bash
  npm run task:client
  ```
Open `http://localhost:3000` in Chrome and press `F12` to open **DevTools → Console**.

## 🐛 3. Your 3-Bug Diagnostic Mission (10 Minutes)
1. **Fix Bug 1 (`mini-task/server/server.js`):** Import `cors` and register `app.use(cors({ origin: "http://localhost:3000" }))` so the backend emits the `Access-Control-Allow-Origin` response header.
2. **Fix Bug 2 (`mini-task/server/server.js`):** Register `app.use(express.json())` before your routes so Express parses incoming JSON payloads into `req.body`.
3. **Fix Bug 3 (`mini-task/client/app.js`):** Add `headers: { "Content-Type": "application/json" }` to the `fetch()` `POST` call so Express recognizes the JSON body.

*(Remember: Restart `npm run task:server` after editing `server.js`!)*

## ✅ 4. DevTools Verification & PR Submission (3 Minutes)
1. Confirm `GET /api/activities` returns **`200 OK`** and the response includes header:
   `Access-Control-Allow-Origin: http://localhost:3000`
2. Submit a new activity via the UI form and confirm it returns **`201 Created`** and appears immediately in the list.
3. Commit, push your branch, and open a Pull Request targeting `main`:
   ```bash
   git add mini-task/
   git commit -m "fix(cors): resolve CORS header and JSON payload parsing between :3000 and :5000"
   git push -u origin feature/yourname-cors-fix
   ```
4. Drop **`DONE`** in the live session chat!
