function checkForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("pass").value;
    let repass = document.getElementById("repass").value;

    let e1 = document.getElementById("e1");
    let e2 = document.getElementById("e2");
    let e3 = document.getElementById("e3");
    let e4 = document.getElementById("e4");
    let success = document.getElementById("successMsg");

    e1.innerText = "";
    e2.innerText = "";
    e3.innerText = "";
    e4.innerText = "";
    success.innerText = "";

    let ok = true;

    if (name === "") {
        e1.innerText = "Không được để trống";
        ok = false;
    }

    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        e2.innerText = "Không được để trống";
        ok = false;
    } else if (!regex.test(email)) {
        e2.innerText = "Email không hợp lệ";
        ok = false;
    }

    if (pass === "") {
        e3.innerText = "Không được để trống";
        ok = false;
    } else if (pass.length < 8) {
        e3.innerText = "Ít nhất 8 ký tự";
        ok = false;
    }

    if (repass === "") {
        e4.innerText = "Không được để trống";
        ok = false;
    } else if (repass !== pass) {
        e4.innerText = "Mật khẩu không khớp";
        ok = false;
    }

    if (!ok) return;
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exist = users.find(u => u.email === email);
    if (exist) {
        e2.innerText = "Email đã tồn tại!";
        return;
    }

    let user = {
        email: email,
        password: pass,
        fullname: name,
        role: "user"
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    success.innerText = "Đăng ký thành công!";
    success.style.display = "block";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 3000);
}
