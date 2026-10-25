
const signupForm = document.querySelector(".auth-card form");

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values from the signup form
    const name = document.getElementById("signup-name").value.trim();
    const phone = document.getElementById("signup-phone").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm").value;
    const interest = document.getElementById("signup-interest").value;
    const terms = document.getElementById("terms-agree").checked;

    // Validate password
    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    if (!terms) {
        alert("Please accept the terms before creating an account.");
        return;
    }

    // Get existing users, or start with an empty array
    let users = JSON.parse(localStorage.getItem("autodriveUsers")) || [];

    // Prevent duplicate email registrations
    const existingUser = users.find(function (user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("An account with this email already exists.");
        return;
    }

    // Create a new user
    const newUser = {
        name: name,
        phone: phone,
        email: email,
        password: password,
        interest: interest
    };

    // Add the new user without deleting existing users
    users.push(newUser);

    // Save all users
    // Save all registered users
localStorage.setItem("autodriveUsers", JSON.stringify(users));

// Log in the newly registered user
sessionStorage.setItem("autodriveLoggedInEmail", newUser.email);

// Return to Home
window.location.href = "home.html";
});
