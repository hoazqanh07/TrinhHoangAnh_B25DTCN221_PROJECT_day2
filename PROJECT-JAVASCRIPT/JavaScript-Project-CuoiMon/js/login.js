// TẠO ADMIN MẶC ĐỊNH (chỉ tạo 1 lần nếu chưa có)
let users = JSON.parse(localStorage.getItem("users")) || [];
let hasAdmin = users.some(user => user.role === "admin");
if (!hasAdmin) {
    users.push({
        email: "admin@gmail.com",
        password: "admin2007",
        role: "admin"
    });
    localStorage.setItem("users", JSON.stringify(users));
}

// ===== LOGIN =====
function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("pass").value.trim();
    let error = document.getElementById("error");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    error.innerText = "";

    if (email === "" || password === "") {
        error.innerText = "Vui lòng nhập đầy đủ thông tin!";
        return;
    }

    let foundUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (!foundUser) {
        error.innerText = "Sai email hoặc mật khẩu!";
        return;
    }

    // lưu user
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    if (foundUser.role === "admin") {
        window.location.href = "../admin/dashboard.html";
    } else {
        window.location.href = "../auth/homepage.html";
    }
}