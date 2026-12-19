
// MediCare - Login Functionality

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const role = document.getElementById("role").value;
        const message = document.getElementById("message");

        if (username === "" || password === "") {
            message.style.color = "red";
            message.textContent = "Please enter all login details.";
            return;
        }

        // Store demo login information
        sessionStorage.setItem("medicareUsername", username);
        sessionStorage.setItem("medicareRole", role);

        message.style.color = "#557C65";
        message.textContent = "Login successful! Redirecting...";

        setTimeout(function() {
            window.location.href = "dashboard.html";
        }, 1000);

    });

}
