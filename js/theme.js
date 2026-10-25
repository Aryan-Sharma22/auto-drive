(function () {
    const themeToggle = document.getElementById("theme-toggle");
    const storageKey = "autodriveThemePreference";

    if (!themeToggle) {
        return;
    }

    try {
        const savedTheme = localStorage.getItem(storageKey);
        if (savedTheme === "light" || savedTheme === "dark") {
            themeToggle.checked = savedTheme === "light";
        }
    } catch (error) {
        console.warn("Unable to restore the saved AutoDrive theme preference.", error);
    }

    themeToggle.addEventListener("change", function () {
        const selectedTheme = themeToggle.checked ? "light" : "dark";

        try {
            localStorage.setItem(storageKey, selectedTheme);
        } catch (error) {
            console.warn("Unable to save the AutoDrive theme preference.", error);
        }
    });
})();