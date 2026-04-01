let user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
    window.location.href = "login.html";
}

let loginLink = document.getElementById("loginLink");
let logoutLink = document.getElementById("logoutLink");

if (localStorage.getItem("isLogin") === "true") {
    if (loginLink) loginLink.style.display = "none";
    if (logoutLink) logoutLink.style.display = "inline";
} else {
    if (logoutLink) loginLink.style.display = "none";
    if (logoutLink) logoutLink.style.display = "inline"
}


if (logoutLink) {
    logoutLink.onclick = function () {
        localStorage.removeItem("isLogin");
        window.location.href = "login.html";
    };
}