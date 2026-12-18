// auth.js

const loginForm = document.getElementById("loginForm");
const msg = document.getElementById("msg");

const ADMIN_EMAIL = "admin@creche.com";
const ADMIN_PASSWORD = "123456";

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem("logged", "true");
        msg.style.color = "green";
        msg.textContent = "تم تسجيل الدخول بنجاح";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    } else {
        msg.style.color = "red";
        msg.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة";
    }
});
