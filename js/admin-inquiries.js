const API_BASE = "http://localhost:5000/api";

const table = document.getElementById("inquiryTable");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const dateFilter = document.getElementById("dateFilter");
const messageBox = document.getElementById("inquiryMessage");

let currentPage = 1;
const limit = 10;
let totalPages = 1;

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#039;"
    })[character]);
}

function label(status) {
    return ({
        new: "Pending",
        read: "Read",
        in_progress: "In Progress",
        replied: "Replied",
        closed: "Resolved"
    })[status] || status;
}

async function request(url, options = {}) {
    const response = await fetch(`${API_BASE}${url}`, {
        credentials: "include",
        ...options
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
        window.location.href = "admin-login.html";
        throw new Error("Please log in.");
    }

    if (!response.ok) throw new Error(data.message || "Request failed.");

    return data;
}

async function loadInquiries() {
    table.innerHTML = `<tr><td colspan="6">Loading inquiries...</td></tr>`;
    messageBox.textContent = "";

    const params = new URLSearchParams({
        page: currentPage,
        limit
    });

    const search = searchInput.value.trim();
    const status = statusFilter.value;
    const date = dateFilter.value;

    if (search) params.set("search", search);
    if (status) params.set("status", status);
    if (date) params.set("date", date);

    try {
        const data = await request(`/admin/inquiries?${params}`);

        totalPages = data.pagination.totalPages || 1;

        table.innerHTML = data.inquiries.map(item => `
            <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${escapeHTML(item.email)}</td>
                <td>${escapeHTML(item.subject)}</td>
                <td>
                    <span class="status status-${escapeHTML(item.status)}">
                        ${escapeHTML(label(item.status))}
                    </span>
                </td>
                <td>${new Date(item.created_at).toLocaleDateString()}</td>
                <td>
                    <div class="action-group">
                        <a class="action-link"
                           href="admin-message.html?id=${encodeURIComponent(item.id)}">Open</a>
                        <button class="delete-link"
                            data-delete="${encodeURIComponent(item.id)}">Delete</button>
                    </div>
                </td>
            </tr>
        `).join("") || `<tr><td colspan="6">No inquiries found.</td></tr>`;

        document.getElementById("pageInfo").textContent =
            `Page ${currentPage} of ${totalPages}`;

        document.getElementById("previousPage").disabled = currentPage <= 1;
        document.getElementById("nextPage").disabled = currentPage >= totalPages;

    } catch (error) {
        table.innerHTML = `<tr><td colspan="6">Unable to load inquiries.</td></tr>`;
        messageBox.textContent = error.message;
    }
}

document.getElementById("searchButton").addEventListener("click", () => {
    currentPage = 1;
    loadInquiries();
});

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        currentPage = 1;
        loadInquiries();
    }
});

statusFilter.addEventListener("change", () => {
    currentPage = 1;
    loadInquiries();
});

dateFilter.addEventListener("change", () => {
    currentPage = 1;
    loadInquiries();
});

document.getElementById("previousPage").addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        loadInquiries();
    }
});

document.getElementById("nextPage").addEventListener("click", () => {
    if (currentPage < totalPages) {
        currentPage++;
        loadInquiries();
    }
});

table.addEventListener("click", async event => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;

    const id = button.dataset.delete;

    if (!confirm("Are you sure you want to delete this inquiry?")) return;

    try {
        await request(`/admin/inquiries/${id}`, { method: "DELETE" });
        messageBox.textContent = "Inquiry deleted successfully.";
        loadInquiries();
    } catch (error) {
        messageBox.textContent = error.message;
    }
});

document.getElementById("logoutButton").addEventListener("click", async () => {
    try {
        await request("/auth/logout", { method: "POST" });
    } finally {
        window.location.href = "admin-login.html";
    }
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

const initialStatus = new URLSearchParams(location.search).get("status");
if (initialStatus) statusFilter.value = initialStatus;

loadInquiries();