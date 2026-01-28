// ===============================
// API WRAPPER — CLEAN + SAFE
// ===============================

const API_BASE = "https://financeflow-backend2.onrender.com";

// Ensures no double slashes and no missing slashes
function buildUrl(endpoint) {
    if (!endpoint.startsWith("/")) {
        endpoint = "/" + endpoint;
    }
    return API_BASE + endpoint;
}

const api = {
    // GET request
    get: async (endpoint) => {
        const url = buildUrl(endpoint);
        const res = await fetch(url, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        return res.json();
    },

    // POST request
    post: async (endpoint, data) => {
        const url = buildUrl(endpoint);
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    // DELETE request
    delete: async (endpoint) => {
        const url = buildUrl(endpoint);
        const res = await fetch(url, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
        });
        return res.json();
    }
};

// Make available globally
window.api = api;
