const API_BASE = "http://localhost:5000/api";

const id = new URLSearchParams(location.search).get("id");

const feedback = document.getElementById("messageFeedback");
const replyHistory = document.getElementById("replyHistory");

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#039;"
    })[character]);
}

async function request(url, options = {}) {
    const response = await fetch(`${API_BASE}${url}`, {
        credentials: "include",
        ...options
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
        location.href = "admin-login.html";
        throw new Error("Authentication required.");
    }

    if (!response.ok) throw new Error(data.message || "Request failed.");

    return data;
}

async function loadMessage() {
    if (!id || !/^\d+$/.test(id)) {
        feedback.textContent = "Invalid inquiry ID.";
        return;
    }

    try {
        const data = await request(`/admin/inquiries/${id}`);
        const inquiry = data.inquiry;

        document.getElementById("messageSubject").textContent = inquiry.subject;
        document.getElementById("messageDate").textContent =
            new Date(inquiry.created_at).toLocaleString();

        document.getElementById("senderName").textContent = inquiry.name;
        document.getElementById("senderEmail").textContent = inquiry.email;
        document.getElementById("messageBody").textContent = inquiry.message;

        document.getElementById("messageStatus").textContent = inquiry.status;
        document.getElementById("messageStatus").className =
            `status status-${inquiry.status}`;

        document.getElementById("statusSelect").value = inquiry.status;

        replyHistory.innerHTML = data.replies.map(reply => `
            <div class="reply-item">
                ${escapeHTML(reply.reply_message)}
                <small>${escapeHTML(reply.delivery_status)} ·
                    ${new Date(reply.created_at).toLocaleString()}</small>
            </div>
        `).join("") || "No replies yet.";

    } catch (error) {
        feedback.textContent = error.message;
    }
}

document.getElementById("updateStatusButton").addEventListener("click", async () => {
    try {
        const status = document.getElementById("statusSelect").value;

        await request(`/admin/inquiries/${id}/status`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status })
        });

        feedback.textContent = "Status updated successfully.";
        await loadMessage();

    } catch (error) {
        feedback.textContent = error.message;
    }
});

document.getElementById("sendReplyButton").addEventListener("click", async () => {
    const button = document.getElementById("sendReplyButton");
    const message = document.getElementById("replyMessage").value.trim();

    if (!message) {
        feedback.textContent = "Please write a reply first.";
        return;
    }

    button.disabled = true;
    feedback.textContent = "Sending reply...";

    try {
        const data = await request(`/replies/${id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        feedback.textContent = data.message;
        document.getElementById("replyMessage").value = "";
        await loadMessage();

    } catch (error) {
        feedback.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});

document.getElementById("logoutButton").addEventListener("click", async () => {
    try {
        await request("/auth/logout", { method: "POST" });
    } finally {
        location.href = "admin-login.html";
    }
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

loadMessage();