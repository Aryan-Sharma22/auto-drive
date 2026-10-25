(function () {
    const usersKey = "autodriveUsers";
    const loginKey = "autodriveLoggedInEmail";
    const form = document.getElementById("checkout-form");
    const pageContent = document.getElementById("checkout-page-content");
    const emptyState = document.getElementById("checkout-empty");
    const errorBox = document.getElementById("checkout-error");
    const confirmation = document.getElementById("checkout-confirmation");
    const orderItems = document.getElementById("checkout-items");
    let loginRedirectScheduled = false;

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

    function priceOf(car) {
        const amount = Number(String(car && car.price || "").replace(/[^0-9.]/g, ""));
        return Number.isFinite(amount) && amount > 0 ? amount : 0;
    }

    function validCar(car) {
        return car && typeof car === "object" &&
            typeof car.id === "string" && /^[a-z0-9-]+$/i.test(car.id) &&
            typeof car.name === "string" && car.name.trim() &&
            typeof car.image === "string" &&
            /^images\/[A-Za-z0-9_.-]+\.(?:jpe?g|png|webp)$/i.test(car.image) &&
            typeof car.price === "string" && priceOf(car) > 0;
    }

    function getCart(user) {
        if (!Array.isArray(user.cart)) {
            return [];
        }
        const unique = new Map();
        user.cart.forEach(function (car) {
            if (validCar(car) && !unique.has(car.id)) {
                unique.set(car.id, car);
            }
        });
        return Array.from(unique.values());
    }

    function money(amount) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0
        }).format(amount);
    }

    function showError(message) {
        errorBox.textContent = message;
        errorBox.hidden = false;
    }

    function showEmpty(message, unauthenticated) {
        emptyState.hidden = false;
        document.getElementById("checkout-empty-title").textContent =
            unauthenticated ? "Sign in to continue" : "Your cart is empty";
        document.getElementById("checkout-empty-message").textContent = message;
        const link = document.getElementById("checkout-empty-link");
        link.href = unauthenticated ? "login.html" : "cars.html";
        link.textContent = unauthenticated ? "Sign in" : "Browse Cars";
        form.hidden = true;
        document.querySelector(".checkout-summary-card").hidden = true;
    }

    function renderOrderSummary(cart) {
        orderItems.textContent = "";
        let subtotal = 0;
        cart.forEach(function (car) {
            const row = document.createElement("article");
            row.className = "checkout-order-item";
            const image = document.createElement("img");
            image.src = car.image;
            image.alt = car.imageAlt || car.name;
            image.loading = "lazy";
            const description = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = car.name;
            description.appendChild(title);
            if (car.brand) {
                const brand = document.createElement("p");
                brand.textContent = car.brand;
                description.appendChild(brand);
            }
            const price = priceOf(car);
            subtotal += price;
            const value = document.createElement("strong");
            value.textContent = money(price);
            row.append(image, description, value);
            orderItems.appendChild(row);
        });
        document.getElementById("checkout-subtotal").textContent = money(subtotal);
        document.getElementById("checkout-total").textContent = money(subtotal);
    }

    function fillCustomerFields(user) {
        document.getElementById("checkout-name").value = typeof user.name === "string" ? user.name : "";
        document.getElementById("checkout-email").value = typeof user.email === "string" ? user.email : "";
        document.getElementById("checkout-phone").value = typeof user.phone === "string" ? user.phone : "";
        document.getElementById("checkout-address").value = typeof user.address === "string" ? user.address : "";
    }

    function render() {
        const account = readAccount();
        if (account.status === "unauthenticated") {
            showEmpty("Sign in to view your saved cart and continue to checkout.", true);
            if (!loginRedirectScheduled) {
                loginRedirectScheduled = true;
                window.setTimeout(function () {
                    if (readAccount().status === "unauthenticated") {
                        window.location.href = "login.html";
                    }
                }, 1800);
            }
            return;
        }
        if (account.status === "error") {
            showError(account.message);
            showEmpty(account.message, false);
            return;
        }
        const cart = getCart(account.user);
        if (!cart.length) {
            showEmpty("Add a vehicle before continuing to checkout.", false);
            return;
        }
        emptyState.hidden = true;
        form.hidden = false;
        document.querySelector(".checkout-summary-card").hidden = false;
        renderOrderSummary(cart);
        fillCustomerFields(account.user);
    }

    function createReference() {
        const time = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).slice(2, 8).toUpperCase();
        return "AD-" + time + "-" + random;
    }

    function showConfirmation(order) {
        pageContent.hidden = true;
        confirmation.hidden = false;
        document.getElementById("confirmation-reference").textContent = order.reference;
        document.getElementById("confirmation-message").textContent =
            "Thank you, " + order.customer.name + ". Your demo purchase summary is saved in this browser.";
        document.getElementById("confirmation-total").textContent = "Demo order total: " + money(order.total);
        const list = document.getElementById("confirmation-items");
        list.textContent = "";
        order.items.forEach(function (car) {
            const item = document.createElement("p");
            item.textContent = car.name + " — " + money(priceOf(car));
            list.appendChild(item);
        });
    }

    function submitOrder(event) {
        event.preventDefault();
        errorBox.hidden = true;
        if (!form.reportValidity()) {
            showError("Please review the highlighted customer details and correct any invalid fields.");
            return;
        }

        const account = readAccount();
        if (account.status !== "ok") {
            showError(account.message || "Please sign in to place a demo order.");
            return;
        }
        const cart = getCart(account.user);
        if (!cart.length) {
            showEmpty("Your cart is empty. Add a vehicle before checkout.", false);
            return;
        }
        const customer = {
            name: document.getElementById("checkout-name").value.trim(),
            email: document.getElementById("checkout-email").value.trim(),
            phone: document.getElementById("checkout-phone").value.trim(),
            address: document.getElementById("checkout-address").value.trim()
        };
        if (!customer.name || !customer.email || !customer.phone || !customer.address) {
            showError("Enter your name, a valid email, phone number, and contact address to continue.");
            return;
        }

        const order = {
            reference: createReference(),
            demo: true,
            placedAt: new Date().toISOString(),
            items: cart,
            subtotal: cart.reduce(function (sum, car) { return sum + priceOf(car); }, 0),
            total: cart.reduce(function (sum, car) { return sum + priceOf(car); }, 0),
            customer: customer
        };
        const updatedUsers = account.users.slice();
        const existingOrders = Array.isArray(account.user.orders) ? account.user.orders : [];
        updatedUsers[account.userIndex] = Object.assign({}, account.user, {
            cart: [],
            orders: existingOrders.concat(order)
        });

        try {
            localStorage.setItem(usersKey, JSON.stringify(updatedUsers));
        } catch (error) {
            console.error("Unable to save AutoDrive demo order.", error);
            showError("The demo order could not be saved. Your cart has not been cleared; please try again.");
            return;
        }

        window.dispatchEvent(new CustomEvent("autodrive:cart-changed", {
            detail: { email: account.email }
        }));
        showConfirmation(order);
    }

    if (form) {
        form.addEventListener("submit", submitOrder);
    }
    window.addEventListener("autodrive:cart-changed", render);
    window.addEventListener("storage", function (event) {
        if (event.key === usersKey) {
            render();
        }
    });
    render();
})();
