// ===== CHẶN TRUY CẬP =====
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// nếu chưa login hoặc không phải admin → đá về login
if (!currentUser || currentUser.role !== "admin") {
    window.location.href = "../auth/login.html";
}

// ===== LOGOUT =====
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "../auth/login.html";
}