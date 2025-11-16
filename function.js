// ---------------------- SIGN UP ----------------------
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("signupUsername").value;
        const password = document.getElementById("signupPassword").value;

        if (localStorage.getItem(username)) {
            alert("Username already exists!");
            return;
        }

        localStorage.setItem(username, password);
        alert("Account created successfully!");

        window.location.href = "login.html";
    });
}

// ---------------------- LOGIN ----------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("loginUsername").value;
        const password = document.getElementById("loginPassword").value;

        const storedPassword = localStorage.getItem(username);

        if (storedPassword === null) {
            alert("User does not exist!");
            return;
        }

        if (storedPassword !== password) {
            alert("Incorrect password!");
            return;
        }

        alert("Login successful!");
        localStorage.setItem("loggedInUser", username);
        window.location.href = "maincontent.html";
    });
}

// ---------------------- LOGOUT ----------------------
const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        localStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
    });
}

// ---------------------- FORGOT PASSWORD ----------------------
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const messageBox = document.getElementById("message-box");

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("forgotUsername").value.trim();
        const newPassword = document.getElementById("forgotPassword").value;

        if (!username || !newPassword) {
            showMessage("Please fill in all fields.", "error");
            return;
        }

        const storedPassword = localStorage.getItem(username);

        if (storedPassword === null) {
            showMessage("This username does not exist!", "error");
            return;
        }

        localStorage.setItem(username, newPassword);
        showMessage("Password successfully changed.", "success");

        forgotPasswordForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);
    });
}

function showMessage(message, type) {
    if (!messageBox) return;

    messageBox.innerHTML = "";

    const div = document.createElement("div");
    div.className = `message ${type === "error" ? "error" : "success"}`;
    div.textContent = message;

    messageBox.appendChild(div);
}

// ---------------------- PASSWORD TOGGLE (FIXED) ----------------------
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".toggle-password").forEach(icon => {
        const input = document.getElementById(icon.dataset.target);

        console.log("Icon found:", icon);
        console.log("Target input:", input);

        if (input) {
            // Set initial icon
            if (input.type === "password") {
                icon.classList.add("fa-eye-slash");
                icon.classList.remove("fa-eye");
            } else {
                icon.classList.add("fa-eye");
                icon.classList.remove("fa-eye-slash");
            }

            // Add click toggle
            icon.addEventListener("click", () => {
                console.log("Icon clicked!");

                if (input.type === "password") {
                    input.type = "text";
                    icon.classList.replace("fa-eye-slash", "fa-eye");
                } else {
                    input.type = "password";
                    icon.classList.replace("fa-eye", "fa-eye-slash");
                }
            });
        }
    });
});