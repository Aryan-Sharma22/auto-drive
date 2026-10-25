
const loginForm = document.querySelector(".auth-card form");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get login details
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    // Retrieve registered users without failing on damaged browser storage
    let users = [];
    try {
        const storedUsers = localStorage.getItem("autodriveUsers");
        if (storedUsers) {
            const parsedUsers = JSON.parse(storedUsers);
            if (Array.isArray(parsedUsers)) {
                users = parsedUsers;
            } else {
                console.warn("Saved AutoDrive user data is not an array.");
            }
        }
    } catch (error) {
        console.warn("Unable to read saved AutoDrive accounts.", error);
    }

    // Find the matching account
    const loggedInUser = users.find(function (user) {
        return user &&
            user.email === email &&
            user.password === password;
    });

    if (loggedInUser) {
        // Remember which user is logged in for this tab
        sessionStorage.setItem("autodriveLoggedInEmail", loggedInUser.email);

        alert("Login successful! Welcome, " + loggedInUser.name);

        window.location.href = "home.html";
    } else {
        alert("Invalid email or password.");
    }
});
