// ===== LẤY ELEMENT =====
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const saveBtn = document.getElementById("saveBtn");

const classInput = document.getElementById("classInput");
const dateInput = document.getElementById("dateInput");
const timeSlot = document.getElementById("timeSlot");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");

/* khai báo nút xác nhận xóa */
const confirmBox = document.getElementById("confirmBox");
const confirmText = document.getElementById("confirmText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
let tempIndex = null;

const error = document.getElementById("error");
const list = document.getElementById("list");
const pagination = document.getElementById("pagination");

// ===== DATA =====
let bookings = JSON.parse(localStorage.getItem("bookings"));

if (!bookings) {
    bookings = [
        {
            class: "Gym",
            date: "2026-04-01",
            time: "05:00-07:00",
            name: "Nguyễn Văn A",
            email: "a@gmail.com"
        },
        {
            class: "Yoga",
            date: "2026-04-02",
            time: "07:00-09:00",
            name: "Trần Thị B",
            email: "b@gmail.com"
        }
    ];

    localStorage.setItem("bookings", JSON.stringify(bookings));
}
let currentPage = 1;
let perPage = 5;
let editIndex = -1;

// ===== MỞ / ĐÓNG MODAL =====
openBtn.onclick = () => {
    modal.style.display = "flex";
};

closeBtn.onclick = () => {
    modal.style.display = "none";
    resetForm();
};

// ===== RESET FORM =====
function resetForm() {
    classInput.value = "";
    dateInput.value = "";
    timeSlot.value === "";
    nameInput.value = "";
    emailInput.value = "";
    error.innerText = "";
    editIndex = -1;
}

// ===== VALIDATE =====
function validate() {
    if (
        classInput.value === "" ||
        dateInput.value === "" ||
        timeSlot.value === "" ||
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === ""
    ) {
        error.innerText = "Không được để trống!";
        error.style.display = "block"; // hiện lỗi
        return false;
    }
    // CHECK TRÙNG LỊCH
    let isDuplicate = bookings.some((b, index) =>
        b.class === classInput.value &&
        b.date === dateInput.value &&
        b.time === timeSlot.value &&
        index !== editIndex // tránh trùng chính nó khi sửa
    );

    if (isDuplicate) {
        error.innerText = "Rất tiếc, khung giờ này đã đủ!";
        error.style.display = "block";
        return false;
    }
    return true;
}

// ===== LƯU =====
saveBtn.onclick = () => {
    if (!validate()) return;

    let newBooking = {
        class: classInput.value,
        date: dateInput.value,
        time: timeSlot.value,
        name: nameInput.value.trim(),
        email: emailInput.value.trim()
    };

    if (editIndex === -1) {
        bookings.push(newBooking);
    } else {
        bookings[editIndex] = newBooking;
    }

    localStorage.setItem("bookings", JSON.stringify(bookings));

    modal.style.display = "none";
    resetForm();
    render();
};

/* xử lý nút xóa */
yesBtn.onclick = () => {
    bookings.splice(tempIndex, 1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    render();
    confirmBox.style.display = "none";
};

noBtn.onclick = () => {
    confirmBox.style.display = "none";
};


// ===== HIỂN THỊ =====
function render() {
    list.innerHTML = "";

    let start = (currentPage - 1) * perPage;
    let end = start + perPage;

    let data = bookings.slice(start, end);

    data.forEach((item, index) => {
        let realIndex = start + index;

        list.innerHTML += `
            <tr>
                <td>${item.class}</td>
                <td>${item.date}</td>
                <td>${item.time}</td>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>
                    <button class="btn-edit" onclick="editBooking(${realIndex})">Sửa</button>
                    <button class="btn-delete" onclick="deleteBooking(${realIndex})">Xóa</button>
                </td>
            </tr>
        `;
    });

    renderPagination();
}

// ===== PHÂN TRANG =====
function renderPagination() {
    pagination.innerHTML = "";

    let totalPage = Math.ceil(bookings.length / perPage);

    for (let i = 1; i <= totalPage; i++) {
        pagination.innerHTML += `
            <button onclick="changePage(${i})">${i}</button>
        `;
    }
}

function changePage(page) {
    currentPage = page;
    render();
}

// ===== XÓA =====
function deleteBooking(index) {
    confirmBox.style.display = "flex";
    confirmText.innerText = "Bạn có chắc muốn xóa lịch này?";
    tempIndex = index;
}

// ===== SỬA =====
function editBooking(index) {
    let item = bookings[index];

    classInput.value = item.class;
    dateInput.value = item.date;
    timeSlot.value = item.time;
    nameInput.value = item.name;
    emailInput.value = item.email;

    editIndex = index;

    modal.style.display = "flex";
}

// ===== LOAD BAN ĐẦU =====
render();
