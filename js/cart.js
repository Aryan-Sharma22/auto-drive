(function () {
    const usersKey = "autodriveUsers";
    const loginKey = "autodriveLoggedInEmail";
    const cartGrid = document.getElementById("cart-items");
    const cartEmpty = document.getElementById("cart-empty");
    const cartError = document.getElementById("cart-error");
    const checkoutButton = document.getElementById("cart-checkout");
    const cartSummary = document.getElementById("cart-summary");
    const guestActions = document.getElementById("cart-guest-actions");
    const browseLink = document.getElementById("cart-empty-browse");

    function readAccount() {
        let email;
        let users;
        try {
            email = sessionStorage.getItem(loginKey);
            const storedUsers = localStorage.getItem(usersKey);
            users = storedUsers ? JSON.parse(storedUsers) : [];
        } catch (error) {
            console.error("Unable to access AutoDrive account storage.", error);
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
            users: users,
            user: matches[0],
            userIndex: users.indexOf(matches[0])
        };
    }

    function validCar(car) {
        return car && typeof car === "object" &&
            typeof car.id === "string" && /^[a-z0-9-]+$/i.test(car.id) &&
            typeof car.name === "string" && car.name.trim() &&
            typeof car.image === "string" &&
            /^images\/[A-Za-z0-9_.-]+\.(?:jpe?g|png|webp)$/i.test(car.image) &&
            typeof car.price === "string" && getPrice(car) > 0;
    }

    function getPrice(car) {
        const amount = Number(String(car && car.price || "").replace(/[^0-9.]/g, ""));
        return Number.isFinite(amount) && amount > 0 ? amount : 0;
    }

    function normalizeCart(cart) {
        if (!Array.isArray(cart)) {
            return [];
        }
        const unique = new Map();
        cart.forEach(function (car) {
            if (!validCar(car)) {
                return;
            }
            unique.set(car.id, {
                id: car.id,
                name: car.name.trim(),
                brand: typeof car.brand === "string" ? car.brand : "",
                price: car.price,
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

    function getCart(account) {
        return normalizeCart(account.user.cart);
    }

    function saveUserData(account, updates) {
        const users = account.users.slice();
        users[account.userIndex] = Object.assign({}, account.user, updates);
        try {
            localStorage.setItem(usersKey, JSON.stringify(users));
        } catch (error) {
            console.error("Unable to save AutoDrive cart data.", error);
            return false;
        }
        window.dispatchEvent(new CustomEvent("autodrive:cart-changed", {
            detail: { email: account.email }
        }));
        return true;
    }

    function getCarFromCard(card) {
        if (!card) {
            return null;
        }
        const title = card.querySelector(".car-card-title");
        const image = card.querySelector(".car-card-media img");
        const priceElement = card.querySelector(".car-card-price-tag");
        if (!title || !image || !priceElement || !title.textContent.trim()) {
            return null;
        }

        const imagePath = (image.getAttribute("src") || "").replace(/^\.\//, "");
        if (!/^images\/[A-Za-z0-9_.-]+\.(?:jpe?g|png|webp)$/i.test(imagePath)) {
            return null;
        }
        const imageName = imagePath.split("/").pop().replace(/\.[^.]+$/, "");
        const id = card.dataset.carId ||
            "car-" + imageName.toLowerCase().replace(/[^a-z0-9-]/g, "-");
        card.dataset.carId = id;

        const brand = card.querySelector(".car-card-brand");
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

        const car = {
            id: id,
            name: title.textContent.trim(),
            brand: brand ? brand.textContent.trim() : "",
            price: priceElement.textContent.trim(),
            type: type ? type.textContent.trim() : "",
            image: imagePath,
            imageAlt: image.alt || title.textContent.trim(),
            specs: specs,
            detailsUrl: detailLink ? detailLink.getAttribute("href") : "cars.html"
        };
        return validCar(car) ? car : null;
    }

    function initializeCard(card, cart) {
        const car = getCarFromCard(card);
        const body = card.querySelector(".car-card-body");
        if (!car || !body) {
            return;
        }
        let button = body.querySelector("[data-cart-add]");
        if (!button) {
            button = document.createElement("button");
            button.type = "button";
            button.className = "btn btn-outline btn-sm cart-add-button";
            button.dataset.cartAdd = car.id;
            body.appendChild(button);
        }
        const inCart = cart.some(function (item) { return item.id === car.id; });
        button.textContent = inCart ? "In Cart" : "Add to Cart";
        button.setAttribute("aria-label", inCart ? car.name + " is in your cart" : "Add " + car.name + " to cart");
        button.setAttribute("aria-pressed", String(inCart));
    }

    function initializeCards(root, cart) {
        if (root instanceof Element && root.matches(".car-card")) {
            initializeCard(root, cart);
        }
        if (root.querySelectorAll) {
            root.querySelectorAll(".car-card").forEach(function (card) {
                initializeCard(card, cart);
            });
        }
    }

    function formatPrice(amount) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0
        }).format(amount);
    }

    function updateCartCount(cart) {
        document.querySelectorAll("[data-cart-count]").forEach(function (count) {
            count.textContent = String(cart.length);
            count.hidden = cart.length === 0;
            count.setAttribute("aria-label", cart.length + (cart.length === 1 ? " item" : " items"));
        });
    }

    function setCartState(message, unauthenticated) {
        if (!cartEmpty) {
            return;
        }
        cartEmpty.hidden = false;
        cartEmpty.querySelector("h2").textContent = unauthenticated ? "Sign in to view your cart" : "Your cart is empty";
        cartEmpty.querySelector("p").textContent = message;
        if (guestActions) {
            guestActions.hidden = !unauthenticated;
        }
        if (browseLink) {
            browseLink.hidden = unauthenticated;
        }
        if (checkoutButton) {
            checkoutButton.setAttribute("aria-disabled", "true");
            checkoutButton.classList.add("is-disabled");
        }
        if (cartSummary) {
            cartSummary.hidden = true;
        }
    }

    function renderCartPage() {
        if (!cartGrid) {
            return;
        }
        const account = readAccount();
        if (account.status === "unauthenticated") {
            setCartState("Your saved cart is available after you sign in to your AutoDrive account.", true);
            return;
        }
        if (account.status === "error") {
            setCartState(account.message, false);
            if (cartError) {
                cartError.hidden = false;
                cartError.textContent = account.message;
            }
            return;
        }

        const cart = getCart(account);
        cartGrid.textContent = "";
        updateCartCount(cart);
        initializeCards(document, cart);
        if (!cart.length) {
            setCartState("Add a vehicle from the collection and it will be ready here.", false);
            return;
        }

        cartEmpty.hidden = true;
        if (cartError) {
            cartError.hidden = true;
        }
        if (cartSummary) {
            cartSummary.hidden = false;
        }
        if (checkoutButton) {
            checkoutButton.removeAttribute("aria-disabled");
            checkoutButton.classList.remove("is-disabled");
        }

        let subtotal = 0;
        cart.forEach(function (car) {
            subtotal += getPrice(car);
            const item = document.createElement("article");
            item.className = "cart-item";
            item.dataset.cartItem = car.id;

            const image = document.createElement("img");
            image.className = "cart-item-image";
            image.src = car.image;
            image.alt = car.imageAlt;
            image.loading = "lazy";
            const details = document.createElement("div");
            details.className = "cart-item-details";
            if (car.brand) {
                const brand = document.createElement("span");
                brand.className = "section-kicker";
                brand.textContent = car.brand;
                details.appendChild(brand);
            }
            const title = document.createElement("h2");
            title.textContent = car.name;
            details.appendChild(title);
            if (car.type) {
                const type = document.createElement("p");
                type.className = "cart-item-type";
                type.textContent = car.type;
                details.appendChild(type);
            }
            if (car.specs.length) {
                const specs = document.createElement("p");
                specs.className = "cart-item-specs";
                specs.textContent = car.specs.map(function (spec) {
                    return spec.label + ": " + spec.value;
                }).join(" · ");
                details.appendChild(specs);
            }
            const price = document.createElement("strong");
            price.className = "cart-item-price";
            price.textContent = car.price;
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "cart-remove-button";
            remove.dataset.cartRemove = car.id;
            remove.textContent = "Remove";
            remove.setAttribute("aria-label", "Remove " + car.name + " from cart");
            details.append(price, remove);
            item.append(image, details);
            cartGrid.appendChild(item);
        });
        document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
        document.getElementById("cart-total").textContent = formatPrice(subtotal);
    }

    function notifyButton(button, message) {
        const original = button.dataset.originalText || "Add to Cart";
        button.dataset.originalText = original;
        button.textContent = message;
        window.setTimeout(function () {
            if (button.isConnected) {
                const account = readAccount();
                const cart = account.status === "ok" ? getCart(account) : [];
                const inCart = cart.some(function (item) { return item.id === button.dataset.cartAdd; });
                button.textContent = inCart ? "In Cart" : original;
            }
        }, 1400);
    }

    function handleClick(event) {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) {
            return;
        }

        const addButton = target.closest("[data-cart-add]");
        if (addButton) {
            event.preventDefault();
            const account = readAccount();
            if (account.status === "unauthenticated") {
                window.alert("Sign in to add cars to your cart.");
                window.location.href = "login.html";
                return;
            }
            if (account.status !== "ok") {
                window.alert(account.message);
                return;
            }
            const car = getCarFromCard(addButton.closest(".car-card"));
            if (!car) {
                window.alert("This car's details or price are unavailable, so it cannot be added.");
                return;
            }
            const cart = getCart(account);
            if (cart.some(function (item) { return item.id === car.id; })) {
                notifyButton(addButton, "Already in Cart");
                return;
            }
            if (!saveUserData(account, { cart: cart.concat(car) })) {
                window.alert("Your cart could not be saved. Browser storage may be full or unavailable.");
                return;
            }
            notifyButton(addButton, "Added to Cart");
            renderCartPage();
            return;
        }

        const removeButton = target.closest("[data-cart-remove]");
        if (removeButton) {
            const account = readAccount();
            if (account.status !== "ok") {
                window.alert(account.message || "Sign in to manage your cart.");
                return;
            }
            const cart = getCart(account).filter(function (item) {
                return item.id !== removeButton.dataset.cartRemove;
            });
            if (!saveUserData(account, { cart: cart })) {
                window.alert("This item could not be removed. Please try again.");
                return;
            }
            renderCartPage();
        }
    }

    const initialAccount = readAccount();
    const initialCart = initialAccount.status === "ok" ? getCart(initialAccount) : [];
    initializeCards(document, initialCart);
    updateCartCount(initialCart);

    if (document.querySelector(".car-card")) {
        const observer = new MutationObserver(function (mutations) {
            const account = readAccount();
            const cart = account.status === "ok" ? getCart(account) : [];
            mutations.forEach(function (mutation) {
                mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        initializeCards(node, cart);
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener("click", handleClick);
    window.addEventListener("autodrive:cart-changed", function () {
        const account = readAccount();
        const cart = account.status === "ok" ? getCart(account) : [];
        updateCartCount(cart);
        initializeCards(document, cart);
        renderCartPage();
    });
    window.addEventListener("storage", function (event) {
        if (event.key === usersKey) {
            const account = readAccount();
            const cart = account.status === "ok" ? getCart(account) : [];
            updateCartCount(cart);
            initializeCards(document, cart);
            renderCartPage();
        }
    });

    renderCartPage();
})();
