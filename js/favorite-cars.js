(function () {
    const storageKey = "autodriveUsers";
    const loginKey = "autodriveLoggedInEmail";
    const favoriteGrid = document.getElementById("favorite-grid");
    const favoriteState = document.getElementById("favorite-state");
    const favoriteStateTitle = document.getElementById("favorite-state-title");
    const favoriteStateMessage = document.getElementById("favorite-state-message");
    const favoriteStateLink = document.getElementById("favorite-state-link");
    let loginRedirectScheduled = false;

    function getAccount() {
        let email;
        let users;

        try {
            email = sessionStorage.getItem(loginKey);
            const storedUsers = localStorage.getItem(storageKey);
            users = storedUsers ? JSON.parse(storedUsers) : [];
        } catch (error) {
            console.error("Unable to read AutoDrive account storage.", error);
            return { status: "error", message: "Browser storage is unavailable. Please enable it and try again." };
        }

        if (!email || !email.trim()) {
            return { status: "unauthenticated" };
        }

        if (!Array.isArray(users)) {
            console.error("Saved AutoDrive user data is not an array.");
            return { status: "error", message: "Your saved account data is invalid." };
        }

        const matches = users.filter(function (user) {
            return user && typeof user.email === "string" && user.email === email;
        });

        if (matches.length !== 1) {
            return { status: "error", message: "Your signed-in account could not be identified." };
        }

        return {
            status: "ok",
            email: email,
            user: matches[0],
            users: users,
            userIndex: users.indexOf(matches[0])
        };
    }

    function normalizeFavorites(favorites) {
        if (!Array.isArray(favorites)) {
            return [];
        }

        const unique = new Map();
        favorites.forEach(function (car) {
            if (!car || typeof car !== "object" ||
                typeof car.id !== "string" ||
                !/^[a-z0-9-]+$/i.test(car.id) ||
                typeof car.name !== "string" ||
                !car.name.trim() ||
                typeof car.image !== "string" ||
                !/^images\/[A-Za-z0-9_.-]+\.(?:jpe?g|png|webp)$/i.test(car.image)) {
                return;
            }

            unique.set(car.id, {
                id: car.id,
                name: car.name.trim(),
                brand: typeof car.brand === "string" ? car.brand : "",
                price: typeof car.price === "string" ? car.price : "",
                type: typeof car.type === "string" ? car.type : "",
                image: car.image,
                imageAlt: typeof car.imageAlt === "string" ? car.imageAlt : car.name,
                specs: Array.isArray(car.specs) ? car.specs.filter(function (spec) {
                    return spec && typeof spec.label === "string" && typeof spec.value === "string";
                }) : [],
                detailsUrl: typeof car.detailsUrl === "string" &&
                    /^[a-z0-9][a-z0-9-]*\.html(?:#[a-z0-9-]+)?$/i.test(car.detailsUrl)
                    ? car.detailsUrl
                    : "cars.html"
            });
        });

        return Array.from(unique.values());
    }

    function getFavorites(account) {
        return normalizeFavorites(account.user.favoriteCars);
    }

    function getCarFromCard(card) {
        const title = card.querySelector(".car-card-title");
        const image = card.querySelector(".car-card-media img");
        if (!title || !title.textContent.trim() || !image) {
            return null;
        }

        const imagePath = image.getAttribute("src") || "";
        const normalizedImage = imagePath.replace(/^\.\//, "");
        if (!/^images\/[A-Za-z0-9_.-]+\.(?:jpe?g|png|webp)$/i.test(normalizedImage)) {
            return null;
        }

        const imageName = normalizedImage.split("/").pop().replace(/\.[^.]+$/, "");
        const id = card.dataset.carId || "car-" + imageName.toLowerCase().replace(/[^a-z0-9-]/g, "-");
        card.dataset.carId = id;

        const brand = card.querySelector(".car-card-brand");
        const price = card.querySelector(".car-card-price-tag");
        const type = card.querySelector(".car-card-type");
        const detailLink = card.querySelector('a[href*="car-details"]');
        const specs = Array.from(card.querySelectorAll(".spec-pill")).map(function (pill) {
            const label = pill.querySelector(".spec-pill-label");
            const value = pill.querySelector(".spec-pill-val");
            return {
                label: label ? label.textContent.trim() : "",
                value: value ? value.textContent.trim() : ""
            };
        }).filter(function (spec) {
            return spec.label && spec.value;
        });

        return {
            id: id,
            name: title.textContent.trim(),
            brand: brand ? brand.textContent.trim() : "",
            price: price ? price.textContent.trim() : "",
            type: type ? type.textContent.trim() : "",
            image: normalizedImage,
            imageAlt: image.alt || title.textContent.trim(),
            specs: specs,
            detailsUrl: detailLink ? detailLink.getAttribute("href") : "cars.html"
        };
    }

    function updateHeart(button, selected) {
        button.textContent = selected ? "♥" : "♡";
        button.setAttribute("aria-pressed", String(selected));
        button.setAttribute("aria-label", selected ? "Remove from favorites" : "Add to favorites");
        button.title = selected ? "Remove from favorites" : "Add to favorites";
    }

    function initializeCard(card, favorites) {
        const car = getCarFromCard(card);
        const media = card.querySelector(".car-card-media");
        if (!car || !media) {
            return;
        }

        let button = media.querySelector("[data-favorite-toggle]");
        if (!button) {
            button = document.createElement("button");
            button.type = "button";
            button.className = "favorite-heart-button";
            button.dataset.favoriteToggle = car.id;
            media.appendChild(button);
        }
        updateHeart(button, favorites.some(function (savedCar) {
            return savedCar.id === car.id;
        }));
    }

    function initializeCards(root, favorites) {
        if (root instanceof Element && root.matches(".car-card")) {
            initializeCard(root, favorites);
        }
        if (root.querySelectorAll) {
            root.querySelectorAll(".car-card").forEach(function (card) {
                initializeCard(card, favorites);
            });
        }
    }

    function saveFavorites(account, favorites) {
        const updatedUsers = account.users.slice();
        updatedUsers[account.userIndex] = Object.assign({}, account.user, {
            favoriteCars: normalizeFavorites(favorites)
        });

        try {
            localStorage.setItem(storageKey, JSON.stringify(updatedUsers));
        } catch (error) {
            console.error("Unable to save AutoDrive favorites.", error);
            return false;
        }

        window.dispatchEvent(new CustomEvent("autodrive:favorites-changed", {
            detail: { email: account.email }
        }));
        return true;
    }

    function createFavoriteCard(car) {
        const card = document.createElement("article");
        card.className = "car-card favorite-car-card";
        card.dataset.carId = car.id;

        const media = document.createElement("div");
        media.className = "car-card-media";
        const image = document.createElement("img");
        image.src = car.image;
        image.alt = car.imageAlt;
        image.loading = "lazy";
        media.appendChild(image);

        if (car.brand) {
            const brand = document.createElement("span");
            brand.className = "car-card-brand";
            brand.textContent = car.brand;
            media.appendChild(brand);
        }
        if (car.price) {
            const price = document.createElement("span");
            price.className = "car-card-price-tag";
            price.textContent = car.price;
            media.appendChild(price);
        }

        const body = document.createElement("div");
        body.className = "car-card-body";
        if (car.type) {
            const type = document.createElement("span");
            type.className = "car-card-type";
            type.textContent = car.type;
            body.appendChild(type);
        }

        const title = document.createElement("h2");
        title.className = "car-card-title";
        title.textContent = car.name;
        body.appendChild(title);

        if (car.specs.length) {
            const specs = document.createElement("div");
            specs.className = "car-card-specs";
            car.specs.forEach(function (spec) {
                const pill = document.createElement("div");
                pill.className = "spec-pill";
                const label = document.createElement("span");
                label.className = "spec-pill-label";
                label.textContent = spec.label;
                const value = document.createElement("span");
                value.className = "spec-pill-val";
                value.textContent = spec.value;
                pill.append(label, value);
                specs.appendChild(pill);
            });
            body.appendChild(specs);
        }

        const actions = document.createElement("div");
        actions.className = "car-card-actions";
        const details = document.createElement("a");
        details.className = "btn btn-outline btn-sm";
        details.href = car.detailsUrl;
        details.textContent = "Details";
        const collection = document.createElement("a");
        collection.className = "btn btn-primary btn-sm";
        collection.href = "cars.html";
        collection.textContent = "View Collection";
        actions.append(details, collection);
        body.appendChild(actions);

        card.append(media, body);
        initializeCard(card, [car]);
        return card;
    }

    function showState(title, message, linkText, linkUrl) {
        if (!favoriteState) {
            return;
        }
        favoriteStateTitle.textContent = title;
        favoriteStateMessage.textContent = message;
        favoriteStateLink.textContent = linkText;
        favoriteStateLink.href = linkUrl;
        favoriteState.hidden = false;
        if (favoriteGrid) {
            favoriteGrid.hidden = true;
        }
    }

    function renderFavoritePage() {
        if (!favoriteGrid) {
            return;
        }

        const account = getAccount();
        if (account.status === "unauthenticated") {
            showState(
                "Sign in to view your favorites",
                "Your saved cars are connected to your AutoDrive account.",
                "Sign in",
                "login.html"
            );
            if (!loginRedirectScheduled) {
                loginRedirectScheduled = true;
                window.setTimeout(function () {
                    if (getAccount().status === "unauthenticated") {
                        window.location.href = "login.html";
                    }
                }, 1800);
            }
            return;
        }
        if (account.status === "error") {
            showState("Favorites are unavailable", account.message, "Browse the collection", "cars.html");
            return;
        }

        const favorites = getFavorites(account);
        favoriteGrid.textContent = "";
        if (!favorites.length) {
            showState(
                "Your garage is waiting",
                "Save a car from the collection and it will appear here.",
                "Explore the collection",
                "cars.html"
            );
            return;
        }

        favoriteState.hidden = true;
        favoriteGrid.hidden = false;
        favorites.forEach(function (car) {
            favoriteGrid.appendChild(createFavoriteCard(car));
        });
    }

    function onFavoriteClick(event) {
        const button = event.target instanceof Element
            ? event.target.closest("[data-favorite-toggle]")
            : null;
        if (!button) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        const account = getAccount();
        if (account.status === "unauthenticated") {
            window.alert("Sign in to save and view your favorite cars.");
            window.location.href = "login.html";
            return;
        }
        if (account.status === "error") {
            window.alert(account.message);
            return;
        }

        const car = getCarFromCard(button.closest(".car-card"));
        if (!car) {
            window.alert("This car's details are unavailable, so it cannot be saved.");
            return;
        }

        const favorites = getFavorites(account);
        const selected = favorites.some(function (savedCar) {
            return savedCar.id === car.id;
        });
        const updatedFavorites = selected
            ? favorites.filter(function (savedCar) { return savedCar.id !== car.id; })
            : favorites.concat(car);

        if (!saveFavorites(account, updatedFavorites)) {
            window.alert("Favorites could not be saved. Browser storage may be full or unavailable.");
            return;
        }

        updateHeart(button, !selected);
        if (favoriteGrid) {
            renderFavoritePage();
        }
    }

    if (document.querySelector(".car-card")) {
        const account = getAccount();
        const favorites = account.status === "ok" ? getFavorites(account) : [];
        initializeCards(document, favorites);

        const observer = new MutationObserver(function (mutations) {
            const accountState = getAccount();
            const currentFavorites = accountState.status === "ok" ? getFavorites(accountState) : [];
            mutations.forEach(function (mutation) {
                mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        initializeCards(node, currentFavorites);
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener("click", onFavoriteClick);
    window.addEventListener("autodrive:favorites-changed", function () {
        const account = getAccount();
        const favorites = account.status === "ok" ? getFavorites(account) : [];
        initializeCards(document, favorites);
        renderFavoritePage();
    });
    window.addEventListener("storage", function (event) {
        if (event.key === storageKey) {
            const account = getAccount();
            const favorites = account.status === "ok" ? getFavorites(account) : [];
            initializeCards(document, favorites);
            renderFavoritePage();
        }
    });

    renderFavoritePage();
})();
