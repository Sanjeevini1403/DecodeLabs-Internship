let cartCount = 0;

let total = 0;

let cart = document.getElementById("cart-count");

let totalPrice = document.getElementById("total-price");

let cartItems = document.getElementById("cart-items");

/* SEARCH FUNCTION */

let searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = searchInput.value.toLowerCase();

        let cards = document.querySelectorAll(".pizza-card");

        cards.forEach(function (card) {

            let pizzaName =
                card.querySelector("h3").innerText.toLowerCase();

            if (pizzaName.includes(value)) {

                card.style.display = "block";

            }
            else {

                card.style.display = "none";

            }

        });

    });

}

/* MOBILE MENU */

let menuToggle = document.querySelector(".menu-toggle");

let navLinks = document.querySelector(".nav-links");

if (menuToggle) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}

/* DARK MODE */

let darkButton = document.createElement("button");

darkButton.innerText = "🌙 Dark Mode";

darkButton.style.padding = "10px";

darkButton.style.margin = "20px";

darkButton.style.cursor = "pointer";

document.body.prepend(darkButton);

darkButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

});

/* QUANTITY BUTTONS */

let plusButtons = document.querySelectorAll(".plus");

let minusButtons = document.querySelectorAll(".minus");

plusButtons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        let quantity =
            btn.parentElement.querySelector(".quantity");

        quantity.innerText =
            parseInt(quantity.innerText) + 1;

    });

});

minusButtons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        let quantity =
            btn.parentElement.querySelector(".quantity");

        if (parseInt(quantity.innerText) > 1) {

            quantity.innerText =
                parseInt(quantity.innerText) - 1;

        }

    });

});

/* ADD TO CART */

let addCartButtons =
    document.querySelectorAll(".add-cart");

addCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let card = button.parentElement;

        let pizzaName =
            card.querySelector("h3").innerText;

        let pizzaPrice =
            parseInt(card.querySelector(".price").innerText);

        let quantity =
            parseInt(card.querySelector(".quantity").innerText);

        let itemTotal = pizzaPrice * quantity;

        total += itemTotal;

        cartCount++;

        cart.innerText = cartCount;

        totalPrice.innerText =
            "Total: ₹" + total;

        let item =
            document.createElement("p");

        item.innerText =
            pizzaName + " x " + quantity + " = ₹" + itemTotal;

        cartItems.appendChild(item);

        card.querySelector(".quantity").innerText = 1;

        alert("🍕 Pizza Added To Cart");

    });

});

/* ORDER FORM */
let orderForm = document.querySelector(".order-form");

let orderMessage = document.getElementById("order-message");

if (orderForm) {

    orderForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let customerName =
            document.getElementById("customerName").value;

        let customerPhone =
            document.getElementById("customerPhone").value;

        let customerAddress =
            document.getElementById("customerAddress").value;

        let customerPincode =
            document.getElementById("customerPincode").value;

        let paymentMethod =
            document.getElementById("paymentMethod").value;

        if (
            customerName === "" ||
            customerPhone === "" ||
            customerAddress === "" ||
            customerPincode === ""
        ) {

            orderMessage.innerHTML =
                "❌ Please Fill All Required Fields";

            return;
        }

        if (paymentMethod === "") {

            orderMessage.innerHTML =
                "❌ Please Select Payment Method";

            return;
        }

        orderMessage.innerHTML =
            "✅ Order Confirmed For " +
            customerName +
            "<br>📍 Address: " +
            customerAddress +
            "<br>📞 Phone: " +
            customerPhone;

        setTimeout(function () {

            orderMessage.innerHTML =
                "🍳 Preparing Your Pizza...";

        }, 2000);

        setTimeout(function () {

            orderMessage.innerHTML =
                "🚴 Order Out For Delivery...";

        }, 4000);

        setTimeout(function () {

            orderMessage.innerHTML =
                "🍕 Delivered Successfully!";

        }, 7000);

        orderForm.reset();

    });

}

/* LOGIN */

let loginBtn =
    document.getElementById("loginBtn");

let welcomeText =
    document.getElementById("welcomeText");

if (loginBtn) {

    loginBtn.addEventListener("click", function () {

        let username =
            document.getElementById("username").value;

        if (username !== "") {

            welcomeText.innerHTML =
                "👋 Welcome " + username;

            localStorage.setItem("pizzaUser", username);

        }

    });

}

/* LOAD USER */

window.addEventListener("load", function () {

    let savedUser =
        localStorage.getItem("pizzaUser");

    if (savedUser) {

        welcomeText.innerHTML =
            "👋 Welcome Back " + savedUser;

    }

});

/* SAVE CART */

window.addEventListener("beforeunload", function () {

    localStorage.setItem("pizzaTotal", total);

});

/* LOAD CART */

window.addEventListener("load", function () {

    let savedTotal =
        localStorage.getItem("pizzaTotal");

    if (savedTotal) {

        total = parseInt(savedTotal);

        totalPrice.innerText =
            "Total: ₹" + total;

    }

});

/* COUPON */

let applyCoupon =
    document.getElementById("applyCoupon");

if (applyCoupon) {

    applyCoupon.addEventListener("click", function () {

        let coupon =
            document.getElementById("couponInput").value;

        if (coupon === "PIZZA50") {

            if (total >= 50) {

                total -= 50;

                totalPrice.innerText =
                    "Total: ₹" + total;

                alert("🎉 Coupon Applied! ₹50 OFF");

            }
            else {

                alert("❌ Add more items to use coupon");

            }

        }
        else {

            alert("❌ Invalid Coupon");

        }

    });

}
