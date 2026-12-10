const API_BASE = "http://localhost:5000/api";

const logoutButton = document.getElementById("logoutButton");
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

async function apiRequest(url) {
    const response = await fetch(`${API_BASE}${url}`, {
        credentials: "include"
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
        window.location.href = "admin-login.html";
        throw new Error("Authentication required.");
    }

    if (!response.ok) {
        throw new Error(data.message || "Request failed.");
    }

    return data;
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString();
}

function statusLabel(status) {
    return ({
        new: "Pending",
        read: "Read",
        in_progress: "In Progress",
        replied: "Replied",
        closed: "Resolved"
    })[status] || status;
}

async function loadDashboard() {
    try {
        const data = await apiRequest("/admin/stats");

        document.getElementById("totalCount").textContent = data.stats.total;
        document.getElementById("pendingCount").textContent = data.stats.pending;
        document.getElementById("progressCount").textContent = data.stats.in_progress;
        document.getElementById("resolvedCount").textContent = data.stats.resolved;

        document.getElementById("adminName").textContent =
            data.admin.username || data.admin.email;

        const recent = document.getElementById("recentInquiries");

        recent.innerHTML = data.recent.map(item => `
            <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${escapeHTML(item.subject)}</td>
                <td><span class="status status-${escapeHTML(item.status)}">
                    ${escapeHTML(statusLabel(item.status))}
                </span></td>
                <td>${formatDate(item.created_at)}</td>
                <td><a class="action-link"
                    href="admin-message.html?id=${encodeURIComponent(item.id)}">Open →</a></td>
            </tr>
        `).join("") || `<tr><td colspan="5">No inquiries yet.</td></tr>`;

        const activities = document.getElementById("activityList");

        activities.innerHTML = data.activities.map(item => `
            <div>• ${escapeHTML(item.action)} — ${formatDate(item.created_at)}</div>
        `).join("") || "No activity recorded yet.";

    } catch (error) {
        console.error(error);
    }
}

logoutButton.addEventListener("click", async () => {
    try {
        await fetch(`${API_BASE}/auth/logout`, {
            method: "POST",
            credentials: "include"
        });
    } finally {
        window.location.href = "admin-login.html";
    }
});

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

loadDashboard();