(function () {
    const state = document.getElementById("profile-state");
    const stateMessage = document.getElementById("profile-state-message");
    const profileContent = document.getElementById("profile-content");
    const logoutButton = document.getElementById("profile-logout");
    const editToggle = document.getElementById("profile-edit-toggle");
    const editForm = document.getElementById("profile-edit-form");
    const cancelEditButton = document.getElementById("profile-edit-cancel");
    const formMessage = document.getElementById("profile-form-message");
    const feedback = document.getElementById("profile-feedback");
    const pictureInput = document.getElementById("profile-picture-input");
    const pictureMenu = document.getElementById("profile-picture-menu");
    const pictureChooseButton = document.getElementById("profile-picture-choose");
    const profileAvatar = document.getElementById("profile-avatar");
    const pictureEditor = document.getElementById("profile-picture-editor");
    const picturePreviewWrap = document.getElementById("profile-picture-preview-wrap");
    const picturePreview = document.getElementById("profile-picture-preview");
    const pictureSaveButton = document.getElementById("profile-picture-save");
    const pictureRemoveButton = document.getElementById("profile-picture-remove");
    const pictureCancelButton = document.getElementById("profile-picture-cancel");
    const pictureFeedback = document.getElementById("profile-picture-feedback");
    const passwordToggle = document.getElementById("change-password-toggle");
    const passwordForm = document.getElementById("change-password-form");
    const passwordCancel = document.getElementById("change-password-cancel");
    const passwordMessage = document.getElementById("password-form-message");
    const passwordFeedback = document.getElementById("password-feedback");
    let currentUser;
    let pendingPicture = null;
    let pictureReadVersion = 0;

    const maxPictureSize = 512 * 1024;

    function isAllowedPicture(dataUrl) {
        return typeof dataUrl === "string" &&
            dataUrl.length <= 700000 &&
            /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(dataUrl);
    }

    function setAvatar(element, picture, initial, imageClass) {
        if (!element) {
            return;
        }

        element.textContent = initial;
        if (!isAllowedPicture(picture)) {
            return;
        }

        const image = document.createElement("img");
        image.className = imageClass;
        image.alt = "";
        image.src = picture;
        image.addEventListener("error", function () {
            element.textContent = initial;
        });
        element.textContent = "";
        element.appendChild(image);
    }

    function showProblem(message, redirectToLogin) {
        if (stateMessage) {
            stateMessage.textContent = message;
        }

        if (state) {
            state.hidden = false;
        }

        if (profileContent) {
            profileContent.hidden = true;
        }

        if (redirectToLogin) {
            window.setTimeout(function () {
                window.location.href = "login.html";
            }, 1800);
        }
    }

    function addDetail(label, value) {
        const details = document.getElementById("profile-details");

        if (!details || !value) {
            return;
        }

        const row = document.createElement("div");
        const term = document.createElement("dt");
        const description = document.createElement("dd");

        row.className = "profile-detail-row";
        term.textContent = label;
        description.textContent = value;
        row.append(term, description);
        details.appendChild(row);
    }

    function renderProfile(user) {
        const name = typeof user.name === "string" ? user.name.trim() : "";
        const email = user.email;
        const avatar = document.getElementById("profile-avatar");
        const nameElement = document.getElementById("profile-name");
        const emailElement = document.getElementById("profile-email");
        const accountInitial = document.getElementById("account-initial");
        const accountName = document.getElementById("account-name");
        const details = document.getElementById("profile-details");

        if (details) {
            details.textContent = "";
        }

        const initial = name ? name.charAt(0).toUpperCase() : "?";
        setAvatar(avatar, user.profilePicture, initial, "profile-avatar-image");
        if (avatar) {
            avatar.setAttribute(
                "aria-label",
                isAllowedPicture(user.profilePicture) ? "Change profile picture" : "Add profile picture"
            );
        }

        if (nameElement) {
            nameElement.textContent = name || "Name not available";
        }

        if (emailElement) {
            emailElement.textContent = email;
        }

        setAvatar(accountInitial, user.profilePicture, initial, "account-avatar-image");

        if (accountName) {
            accountName.textContent = name || "Name not available";
        }

        addDetail("Full name", name);
        addDetail("Email address", email);
        addDetail("Phone number", typeof user.phone === "string" ? user.phone.trim() : "");
        addDetail("City", typeof user.city === "string" ? user.city.trim() : "");
        addDetail("Address", typeof user.address === "string" ? user.address.trim() : "");

        const interest = typeof user.interest === "string" ? user.interest.trim() : "";
        addDetail("Automotive interest", interest ? getInterestLabel(interest) : "");
    }

    function showFormMessage(message) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.hidden = false;
        }
    }

    function hideFormMessage() {
        if (formMessage) {
            formMessage.textContent = "";
            formMessage.hidden = true;
        }
    }

    function showPasswordMessage(message) {
        if (passwordMessage) {
            passwordMessage.textContent = message;
            passwordMessage.hidden = false;
        }
    }

    function clearPasswordMessage() {
        if (passwordMessage) {
            passwordMessage.textContent = "";
            passwordMessage.hidden = true;
        }
    }

    function showFeedback(message, isError) {
        if (!feedback) {
            return;
        }

        feedback.textContent = message;
        feedback.classList.toggle("profile-feedback-error", isError);
        feedback.hidden = false;
    }

    function showPictureFeedback(message, isError) {
        if (!isError) {
            if (pictureFeedback) {
                pictureFeedback.hidden = true;
                pictureFeedback.textContent = "";
            }
            window.alert(message);
            return;
        }

        if (!pictureFeedback) {
            return;
        }

        pictureFeedback.textContent = message;
        pictureFeedback.classList.toggle("profile-feedback-error", isError);
        pictureFeedback.hidden = false;
    }

    function clearPicturePreview() {
        pictureReadVersion += 1;
        pendingPicture = null;
        if (pictureInput) {
            pictureInput.value = "";
        }
        if (picturePreview) {
            picturePreview.removeAttribute("src");
        }
        if (picturePreviewWrap) {
            picturePreviewWrap.hidden = true;
        }
        if (pictureSaveButton) {
            pictureSaveButton.hidden = true;
        }
        if (pictureCancelButton) {
            pictureCancelButton.hidden = true;
        }
        if (pictureEditor) {
            pictureEditor.hidden = true;
        }
    }

    function persistPicture(picture) {
        let activeEmail;
        let storedUsersNow;

        try {
            activeEmail = sessionStorage.getItem("autodriveLoggedInEmail");
            storedUsersNow = localStorage.getItem("autodriveUsers");
        } catch (error) {
            console.error("Unable to access AutoDrive account storage.", error);
            showPictureFeedback("Picture changes could not be saved because browser storage is unavailable.", true);
            return false;
        }

        if (activeEmail !== currentUser.email) {
            showPictureFeedback("Your login session changed. Please sign in again before updating your picture.", true);
            return false;
        }

        let usersNow = [];
        if (storedUsersNow) {
            try {
                usersNow = JSON.parse(storedUsersNow);
            } catch (error) {
                console.warn("Saved AutoDrive user data is not valid JSON.", error);
                showPictureFeedback("Saved account data is malformed. Your picture was not changed.", true);
                return false;
            }
        }

        if (!Array.isArray(usersNow)) {
            showPictureFeedback("Saved account data is invalid. Your picture was not changed.", true);
            return false;
        }

        const matchingIndexes = [];
        usersNow.forEach(function (user, index) {
            if (user && typeof user.email === "string" && user.email === currentUser.email) {
                matchingIndexes.push(index);
            }
        });

        if (matchingIndexes.length !== 1) {
            showPictureFeedback("Your account could not be identified uniquely. Your picture was not changed.", true);
            return false;
        }

        const userIndex = matchingIndexes[0];
        const updatedUser = { ...usersNow[userIndex] };
        if (picture) {
            updatedUser.profilePicture = picture;
        } else {
            delete updatedUser.profilePicture;
        }
        usersNow[userIndex] = updatedUser;

        try {
            localStorage.setItem("autodriveUsers", JSON.stringify(usersNow));
        } catch (error) {
            console.error("Unable to persist AutoDrive profile picture.", error);
            showPictureFeedback("The picture could not be saved. It may be too large or browser storage may be full.", true);
            return false;
        }

        currentUser = updatedUser;
        renderProfile(currentUser);
        return true;
    }

    function getInterestLabel(interest) {
        const labels = {
            "test-drive": "Private Test Drives & Track Days",
            rent: "Luxury Weekend Rentals",
            purchase: "Vehicle Purchase & Acquisition",
            collector: "Automotive Collection Management"
        };

        return labels[interest] || interest;
    }

    if (!state || !stateMessage || !profileContent) {
        return;
    }

    let loginEmail;
    let storedUsers;

    try {
        loginEmail = sessionStorage.getItem("autodriveLoggedInEmail");
        storedUsers = localStorage.getItem("autodriveUsers");
    } catch (error) {
        console.error("Unable to read AutoDrive account storage.", error);
        showProblem("Browser storage is unavailable, so your profile cannot be verified. Please sign in again.", false);
        return;
    }

    if (!loginEmail || !loginEmail.trim()) {
        showProblem("You are not signed in. Redirecting you to sign in…", true);
        return;
    }

    let users = [];

    if (storedUsers) {
        try {
            users = JSON.parse(storedUsers);
        } catch (error) {
            console.warn("The saved AutoDrive user data is not valid JSON.", error);
            showProblem("Your saved account data could not be read. Redirecting you to sign in…", true);
            return;
        }
    }

    if (!Array.isArray(users) || users.length === 0) {
        showProblem("No registered account could be found. Redirecting you to sign in…", true);
        return;
    }

    const matchingUsers = users.filter(function (user) {
        return user &&
            typeof user === "object" &&
            typeof user.email === "string" &&
            user.email === loginEmail;
    });

    if (matchingUsers.length !== 1) {
        showProblem("Your session could not be matched to one account. Redirecting you to sign in…", true);
        return;
    }

    currentUser = matchingUsers[0];
    renderProfile(currentUser);
    if (pictureRemoveButton) {
        pictureRemoveButton.hidden = !isAllowedPicture(currentUser.profilePicture);
    }

    state.hidden = true;
    profileContent.hidden = false;

    document.querySelectorAll("[data-password-target]").forEach(function (toggle) {
        toggle.addEventListener("click", function () {
            const target = document.getElementById(toggle.dataset.passwordTarget);
            if (!target) {
                return;
            }

            const showingPassword = target.type === "password";
            target.type = showingPassword ? "text" : "password";
            toggle.textContent = showingPassword ? "Hide" : "Show";
            toggle.setAttribute("aria-label", (showingPassword ? "Hide " : "Show ") +
                target.labels[0].textContent.toLowerCase());
            toggle.setAttribute("aria-pressed", String(showingPassword));
        });
    });

    if (passwordToggle && passwordForm) {
        passwordToggle.addEventListener("click", function () {
            clearPasswordMessage();
            if (passwordFeedback) {
                passwordFeedback.hidden = true;
            }
            passwordForm.hidden = false;
            passwordToggle.hidden = true;
            document.getElementById("current-password").focus();
        });
    }

    if (passwordCancel && passwordForm && passwordToggle) {
        passwordCancel.addEventListener("click", function () {
            passwordForm.reset();
            passwordForm.querySelectorAll('input[type="text"]').forEach(function (input) {
                input.type = "password";
            });
            passwordForm.querySelectorAll("[data-password-target]").forEach(function (toggle) {
                toggle.textContent = "Show";
                toggle.setAttribute("aria-pressed", "false");
            });
            passwordForm.hidden = true;
            passwordToggle.hidden = false;
            clearPasswordMessage();
        });
    }

    if (passwordForm && passwordToggle) {
        passwordForm.addEventListener("submit", function (event) {
            event.preventDefault();
            clearPasswordMessage();

            const currentPasswordField = document.getElementById("current-password");
            const newPasswordField = document.getElementById("new-password");
            const confirmPasswordField = document.getElementById("confirm-new-password");
            const currentPassword = currentPasswordField.value;
            const newPassword = newPasswordField.value;
            const confirmPassword = confirmPasswordField.value;

            if (!currentPassword) {
                showPasswordMessage("Enter your current password.");
                currentPasswordField.focus();
                return;
            }

            if (!newPassword) {
                showPasswordMessage("Enter a new password.");
                newPasswordField.focus();
                return;
            }

            if (newPassword.length < 8) {
                showPasswordMessage("Your new password must contain at least 8 characters.");
                newPasswordField.focus();
                return;
            }

            if (newPassword !== confirmPassword) {
                showPasswordMessage("The new password and confirmation do not match.");
                confirmPasswordField.focus();
                return;
            }

            if (newPassword === currentPassword) {
                showPasswordMessage("Choose a new password that is different from your current password.");
                newPasswordField.focus();
                return;
            }

            let activeEmail;
            let storedUsersNow;
            try {
                activeEmail = sessionStorage.getItem("autodriveLoggedInEmail");
                storedUsersNow = localStorage.getItem("autodriveUsers");
            } catch (error) {
                console.error("Unable to access AutoDrive account storage.", error);
                showPasswordMessage("Your password could not be changed because browser storage is unavailable.");
                return;
            }

            if (activeEmail !== currentUser.email) {
                showPasswordMessage("Your login session changed. Please sign in again before changing your password.");
                return;
            }

            let usersNow;
            try {
                usersNow = storedUsersNow ? JSON.parse(storedUsersNow) : [];
            } catch (error) {
                console.warn("Saved AutoDrive user data is not valid JSON.", error);
                showPasswordMessage("Saved account data could not be read. Your password was not changed.");
                return;
            }

            if (!Array.isArray(usersNow)) {
                showPasswordMessage("Saved account data is invalid. Your password was not changed.");
                return;
            }

            const matchingIndexes = [];
            usersNow.forEach(function (user, index) {
                if (user && typeof user.email === "string" && user.email === currentUser.email) {
                    matchingIndexes.push(index);
                }
            });

            if (matchingIndexes.length !== 1) {
                showPasswordMessage("Your account could not be identified uniquely. Your password was not changed.");
                return;
            }

            const userIndex = matchingIndexes[0];
            if (usersNow[userIndex].password !== currentPassword) {
                showPasswordMessage("The current password is incorrect.");
                currentPasswordField.focus();
                return;
            }

            const updatedUser = {
                ...usersNow[userIndex],
                password: newPassword
            };
            usersNow[userIndex] = updatedUser;

            try {
                localStorage.setItem("autodriveUsers", JSON.stringify(usersNow));
            } catch (error) {
                console.error("Unable to persist AutoDrive password change.", error);
                showPasswordMessage("Your password could not be saved. Browser storage may be unavailable.");
                return;
            }

            currentUser = updatedUser;
            passwordForm.reset();
            passwordForm.hidden = true;
            passwordToggle.hidden = false;
            if (passwordFeedback) {
                passwordFeedback.textContent = "Your password was changed successfully.";
                passwordFeedback.classList.remove("profile-feedback-error");
                passwordFeedback.hidden = false;
            }
            window.alert("Your password was changed successfully.");
        });
    }

    if (pictureInput && picturePreview && picturePreviewWrap && pictureSaveButton) {
        if (profileAvatar && pictureMenu) {
            profileAvatar.addEventListener("click", function () {
                const isOpening = pictureMenu.hidden;
                pictureMenu.hidden = !isOpening;
                profileAvatar.setAttribute("aria-expanded", String(isOpening));
            });

            document.addEventListener("click", function (event) {
                if (!profileAvatar.contains(event.target) && !pictureMenu.contains(event.target)) {
                    pictureMenu.hidden = true;
                    profileAvatar.setAttribute("aria-expanded", "false");
                }
            });
        }

        if (pictureChooseButton) {
            pictureChooseButton.addEventListener("click", function () {
                if (pictureMenu) {
                    pictureMenu.hidden = true;
                }
                if (profileAvatar) {
                    profileAvatar.setAttribute("aria-expanded", "false");
                }
                pictureInput.click();
            });
        }

        pictureInput.addEventListener("change", function () {
            hideFormMessage();
            if (pictureFeedback) {
                pictureFeedback.hidden = true;
            }

            const file = pictureInput.files && pictureInput.files[0];
            if (!file) {
                return;
            }

            if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                clearPicturePreview();
                showPictureFeedback("Choose a JPG, PNG, or WebP image.", true);
                return;
            }

            if (file.size > maxPictureSize) {
                clearPicturePreview();
                showPictureFeedback("This image is larger than 512 KB. Choose a smaller picture.", true);
                return;
            }

            pendingPicture = null;
            if (pictureEditor) {
                pictureEditor.hidden = false;
            }
            picturePreviewWrap.hidden = true;
            pictureSaveButton.hidden = true;

            pictureReadVersion += 1;
            const readVersion = pictureReadVersion;
            const reader = new FileReader();
            reader.addEventListener("load", function () {
                if (readVersion !== pictureReadVersion) {
                    return;
                }

                if (typeof reader.result !== "string" || !isAllowedPicture(reader.result)) {
                    clearPicturePreview();
                    showPictureFeedback("This image could not be previewed. Please choose another file.", true);
                    return;
                }

                const selectedPicture = reader.result;
                pendingPicture = selectedPicture;
                pictureSaveButton.hidden = true;
                if (pictureCancelButton) {
                    pictureCancelButton.hidden = false;
                }
                picturePreview.onload = function () {
                    if (pendingPicture !== selectedPicture) {
                        return;
                    }
                    picturePreviewWrap.hidden = false;
                    pictureSaveButton.hidden = false;
                };
                picturePreview.onerror = function () {
                    if (pendingPicture === selectedPicture) {
                        clearPicturePreview();
                        showPictureFeedback("This file is not a valid image. Please choose another file.", true);
                    }
                };
                picturePreview.src = selectedPicture;
            });
            reader.addEventListener("error", function () {
                if (readVersion !== pictureReadVersion) {
                    return;
                }

                clearPicturePreview();
                showPictureFeedback("The selected image could not be read. Please try another file.", true);
            });
            reader.readAsDataURL(file);
        });
    }

    if (pictureSaveButton) {
        pictureSaveButton.addEventListener("click", function () {
            if (!pendingPicture) {
                showPictureFeedback("Choose an image and preview it before saving.", true);
                return;
            }

            if (persistPicture(pendingPicture)) {
                clearPicturePreview();
                if (pictureRemoveButton) {
                    pictureRemoveButton.hidden = false;
                }
                showPictureFeedback("Your profile picture was saved.", false);
            }
        });
    }

    if (pictureCancelButton) {
        pictureCancelButton.addEventListener("click", function () {
            clearPicturePreview();
            if (pictureFeedback) {
                pictureFeedback.hidden = true;
                pictureFeedback.textContent = "";
            }
        });
    }

    if (pictureRemoveButton) {
        pictureRemoveButton.addEventListener("click", function () {
            if (persistPicture(null)) {
                clearPicturePreview();
                pictureRemoveButton.hidden = true;
                if (pictureMenu) {
                    pictureMenu.hidden = true;
                }
                if (profileAvatar) {
                    profileAvatar.setAttribute("aria-expanded", "false");
                }
                showPictureFeedback("Your profile picture was removed.", false);
            }
        });
    }

    if (editToggle && editForm) {
        editToggle.addEventListener("click", function () {
            document.getElementById("edit-profile-name").value =
                typeof currentUser.name === "string" ? currentUser.name : "";
            document.getElementById("edit-profile-email").value = currentUser.email;
            document.getElementById("edit-profile-phone").value =
                typeof currentUser.phone === "string" ? currentUser.phone : "";
            document.getElementById("edit-profile-city").value =
                typeof currentUser.city === "string" ? currentUser.city : "";
            document.getElementById("edit-profile-address").value =
                typeof currentUser.address === "string" ? currentUser.address : "";

            hideFormMessage();
            if (feedback) {
                feedback.hidden = true;
            }
            editForm.hidden = false;
            editToggle.hidden = true;
            document.getElementById("edit-profile-name").focus();
        });
    }

    function openProfileEditorFromLink() {
        if (window.location.hash !== "#change-profile" || !editToggle || !editForm) {
            return;
        }

        if (editForm.hidden) {
            editToggle.click();
        }
        editForm.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    window.addEventListener("hashchange", openProfileEditorFromLink);

    if (cancelEditButton && editForm && editToggle) {
        cancelEditButton.addEventListener("click", function () {
            editForm.reset();
            editForm.hidden = true;
            editToggle.hidden = false;
            hideFormMessage();
            showFeedback("Changes cancelled. Your saved information is unchanged.", false);
        });
    }

    if (editForm && editToggle) {
        editForm.addEventListener("submit", function (event) {
            event.preventDefault();
            hideFormMessage();

            const nameField = document.getElementById("edit-profile-name");
            const phoneField = document.getElementById("edit-profile-phone");
            const cityField = document.getElementById("edit-profile-city");
            const addressField = document.getElementById("edit-profile-address");
            const name = nameField.value.trim();
            const phone = phoneField.value.trim();

            if (!name) {
                showFormMessage("Please enter your full name.");
                nameField.focus();
                return;
            }

            if (!phone) {
                showFormMessage("Please enter your phone number.");
                phoneField.focus();
                return;
            }

            let activeEmail;
            let storedUsersNow;
            try {
                activeEmail = sessionStorage.getItem("autodriveLoggedInEmail");
                storedUsersNow = localStorage.getItem("autodriveUsers");
            } catch (error) {
                console.error("Unable to save AutoDrive profile changes.", error);
                showFormMessage("Your profile could not be saved because browser storage is unavailable. Please try again.");
                return;
            }

            if (activeEmail !== currentUser.email) {
                showFormMessage("Your login session has changed. Please sign in again before saving.");
                return;
            }

            let usersNow = [];
            if (storedUsersNow) {
                try {
                    usersNow = JSON.parse(storedUsersNow);
                } catch (error) {
                    console.warn("Saved AutoDrive user data is not valid JSON.", error);
                    showFormMessage("Saved account data is malformed. Your changes were not saved.");
                    return;
                }
            }

            if (!Array.isArray(usersNow)) {
                showFormMessage("Saved account data is invalid. Your changes were not saved.");
                return;
            }

            const matchingIndexes = [];
            usersNow.forEach(function (user, index) {
                if (user && typeof user.email === "string" && user.email === currentUser.email) {
                    matchingIndexes.push(index);
                }
            });

            if (matchingIndexes.length !== 1) {
                showFormMessage("Your account could not be identified uniquely. Your changes were not saved.");
                return;
            }

            const userIndex = matchingIndexes[0];
            const updatedUser = {
                ...usersNow[userIndex],
                name: name,
                phone: phone,
                city: cityField.value.trim(),
                address: addressField.value.trim()
            };
            usersNow[userIndex] = updatedUser;

            try {
                localStorage.setItem("autodriveUsers", JSON.stringify(usersNow));
            } catch (error) {
                console.error("Unable to persist AutoDrive profile changes.", error);
                showFormMessage("Your profile could not be saved because browser storage is unavailable. Please try again.");
                return;
            }

            currentUser = updatedUser;
            renderProfile(currentUser);
            editForm.hidden = true;
            editToggle.hidden = false;
            showFeedback("Your profile was updated successfully.", false);
        });
    }

    openProfileEditorFromLink();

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
})();
