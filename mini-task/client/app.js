/**
 * Session 15 Mini-Task — CORS Diagnostic (Frontend on port 3000)
 *
 * Fix Bug 3 below:
 *  - Add headers: { "Content-Type": "application/json" } to the fetch() POST call
 *    so Express recognizes the incoming JSON body.
 */

const API_URL = "http://localhost:5000/api/activities";

const activityForm = document.getElementById("activityForm");
const titleInput = document.getElementById("titleInput");
const categoryInput = document.getElementById("categoryInput");
const activityList = document.getElementById("activityList");
const activityCount = document.getElementById("activityCount");
const statusBadge = document.getElementById("statusBadge");
const errorBanner = document.getElementById("errorBanner");
const emptyState = document.getElementById("emptyState");

function setStatus(text, category) {
  statusBadge.textContent = text;
  statusBadge.dataset.category = category;
}

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.hidden = false;
}

function clearError() {
  errorBanner.textContent = "";
  errorBanner.hidden = true;
}

function renderActivities(items) {
  const total = items.length;
  activityCount.textContent = `Showing ${total} ${total === 1 ? "Activity" : "Activities"}`;

  if (total === 0) {
    activityList.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  activityList.innerHTML = items
    .map((item) => {
      const catKey = String(item.category || "tech").toLowerCase();
      return `
      <li class="event-card">
        <div class="card-head">
          <span class="badge" data-category="${catKey}">${item.category}</span>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <div class="card-meta">
          <span>ID #${item.id}</span>
          <span>HTTP 200 OK</span>
        </div>
      </li>
    `;
    })
    .join("");
}

async function fetchActivities() {
  clearError();
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    renderActivities(payload.activities || []);
    setStatus("Connected (200)", "tech");
  } catch (error) {
    setStatus("CORS / Network Error", "social");
    renderActivities([]);
    showError(`GET failed: ${error.message}. Open DevTools Console & Network tab.`);
  }
}

activityForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();

  const title = titleInput.value.trim();
  const category = categoryInput.value;

  if (!title) {
    showError("Please enter an activity title.");
    titleInput.focus();
    return;
  }

  try {
    // BUG 3: Missing headers: { "Content-Type": "application/json" }
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ title, category }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    activityForm.reset();
    titleInput.focus();
    await fetchActivities();
  } catch (error) {
    showError(`POST failed: ${error.message}`);
  }
});

fetchActivities();