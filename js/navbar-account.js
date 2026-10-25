const loginLink = document.getElementById("nav-login");
const signupLink = document.getElementById("nav-signup");
const accountItem = document.getElementById("nav-account");
const accountButton = document.getElementById("account-btn");
const accountInitial = document.getElementById("account-initial");
const accountName = document.getElementById("account-name");
const dropdown = document.getElementById("account-dropdown");
const logoutButton = document.getElementById("logout-btn");

let loginEmail = null;
let users = [];

try {
    loginEmail = sessionStorage.getItem("autodriveLoggedInEmail");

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
    console.warn("Unable to read AutoDrive account storage.", error);
}

const matchingUsers = users.filter(function (user) {
    return typeof loginEmail === "string" &&
        loginEmail.trim() !== "" &&
        user &&
        typeof user.email === "string" &&
        user.email === loginEmail &&
        typeof user.name === "string";
});
const currentUser = matchingUsers.length === 1 ? matchingUsers[0] : null;

function setAccountAvatar(element, user) {
    const nameInitial = user.name.trim().charAt(0).toUpperCase() || "?";
    const picture = user.profilePicture;
    const validPicture = typeof picture === "string" &&
        picture.length <= 700000 &&
        /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(picture);

    element.textContent = nameInitial;
    if (!validPicture) {
        return;
    }

    const image = document.createElement("img");
    image.className = "account-avatar-image";
    image.alt = "";
    image.src = picture;
    image.addEventListener("error", function () {
        element.textContent = nameInitial;
    });
    element.textContent = "";
    element.appendChild(image);
}

// Show the account icon only when a valid user is logged in
if (currentUser && loginLink && signupLink && accountItem && accountInitial && accountName) {
    loginLink.hidden = true;
    signupLink.hidden = true;
    accountItem.hidden = false;

    setAccountAvatar(accountInitial, currentUser);
    accountName.textContent = currentUser.name;
}

// Open and close the dropdown
if (accountButton && dropdown) {
    accountButton.addEventListener("click", function () {
        const isOpening = dropdown.hidden;

        dropdown.hidden = !isOpening;
        accountButton.setAttribute("aria-expanded", String(isOpening));
    });
}

// Close dropdown when clicking outside
document.addEventListener("click", function (event) {
    if (accountItem && dropdown && !accountItem.contains(event.target)) {
        dropdown.hidden = true;
        if (accountButton) {
            accountButton.setAttribute("aria-expanded", "false");
        }
    }
});

// Logout without deleting registered accounts
if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        try {
            sessionStorage.removeItem("autodriveLoggedInEmail");
        } catch (error) {
            console.error("Unable to clear the AutoDrive login session.", error);
        }
        window.location.href = "home.html";
    });
}
