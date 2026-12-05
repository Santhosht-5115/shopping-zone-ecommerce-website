/* Flexbox of Products */

function displayItems(filter_id) {
    document.getElementById("demo").style.display = "none";

    fetch("../json/myProducts.json")
        .then((response) => response.json())
        .then((myObject) => {
            for (let k in myObject) {
                if (myObject[k].filter_id === filter_id) {
                    let arr = myObject[k].products;
                    let productHTML = "";

                    for (let j in arr) {
                        productHTML += displayProduct(arr[j]);
                    }

                    let myRow = document.querySelectorAll(".myRow");

                    for (let o in myRow) {
                        myRow[o].innerHTML = "";
                    }

                    document.querySelectorAll(".myRow")[0].innerHTML =
                        productHTML;

                    document.querySelectorAll(".myRow")[0].style.display =
                        "flex";
                    document.querySelectorAll(".myRow")[0].style.flexDirection =
                        "row";
                    document.querySelectorAll(".myRow")[0].style.justifyContent =
                        "space-around";
                    document.querySelectorAll(".myRow")[0].style.alignContent =
                        "space-around";
                    document.querySelectorAll(".myRow")[0].style.flexWrap =
                        "wrap";
                    document.querySelectorAll(".myRow")[0].style.padding =
                        "10px";
                    document.querySelectorAll(".myRow")[0].style.paddingTop =
                        "0px";
                    document.querySelectorAll(".myRow")[0].style.height =
                        "auto";

                    let myBlocks =
                        document.querySelectorAll(".myRow div");

                    for (let i in myBlocks) {
                        if (
                            typeof myBlocks[i] === "object" &&
                            myBlocks[i] !== undefined
                        ) {
                            myBlocks[i].style.width = "300px";
                            myBlocks[i].style.height = "350px";
                            myBlocks[i].style.textAlign = "center";
                            myBlocks[i].style.borderRadius = "3%";
                            myBlocks[i].style.border = "2px solid black";
                            myBlocks[i].style.marginTop = "20px";
                            myBlocks[i].style.boxShadow = "0 0 10px black";
                            myBlocks[i].style.backgroundImage =
                                "linear-gradient(to bottom right, rgb(249, 248, 248), rgb(251, 236, 164), rgb(247, 221, 151))";
                        }
                    }

                    let myImages =
                        document.querySelectorAll(".myRow img");

                    for (let m in myImages) {
                        if (
                            typeof myImages[m] === "object" &&
                            myImages[m] !== undefined
                        ) {
                            myImages[m].style.width = "180px";
                            myImages[m].style.height = "180px";
                            myImages[m].style.objectFit = "cover";
                        }
                    }

                    let mySpan =
                        document.querySelectorAll(".myRow span");

                    for (let n in mySpan) {
                        if (
                            typeof mySpan[n] === "object" &&
                            mySpan[n] !== undefined
                        ) {
                            mySpan[n].style.float = "center";
                            mySpan[n].style.color = "#198754";
                            mySpan[n].style.fontSize = "larger";
                            mySpan[n].style.fontWeight = "bold";
                            mySpan[n].style.margin =
                                "auto auto 10px auto";
                        }
                    }

                    let myCartButton =
                        document.querySelectorAll(".myRow button");

                    for (let j in myCartButton) {
                        if (
                            typeof myCartButton[j] === "object" &&
                            myCartButton[j] !== undefined
                        ) {
                            myCartButton[j].style.borderRadius = "20px";
                            myCartButton[j].style.backgroundColor = "yellow";
                            myCartButton[j].style.color = "black";
                            myCartButton[j].style.margin =
                                "10px auto auto auto";
                        }
                    }
                }
            }
        })
        .catch((error) => {
            console.log("Error loading products:", error);
        });
}


/* Return to Home Page */

function showHome() {
    document.getElementById("demo").style.display = "block";

    let myRow = document.querySelectorAll(".myRow");

    for (let o in myRow) {
        if (
            typeof myRow[o] === "object" &&
            myRow[o] !== undefined
        ) {
            myRow[o].innerHTML = "";
            myRow[o].style.display = "none";
        }
    }
}


/* Display Product */

function displayProduct(product) {
    return `
        <div id="p${product.product_id}">
            <h4>${product.product_name}</h4>

            <img src="${product.imgSrc}">

            <br>

            <hr class="bold-hr">

            <span>₹${product.price}</span>

            <br>

            <button class="float-center btn btn-info"
                onclick="addToCart(${product.product_id}, '${product.product_name}', '${product.imgSrc}', ${product.price})">
                Add to Cart
            </button>
        </div>
    `;
}


/* Shopping Cart */

let cart = [];


/* Add Product to Cart */

function addToCart(id, name, image, price) {
    let username = getCookie("username");

    if (username === "") {
        username = prompt("Enter your username:");

        if (username === null || username.trim() === "") {
            alert("Please enter a valid username!");
            return;
        }

        username = username.trim();
        setCookie("username", username);
    }

    document.getElementById("welcomeMessage").innerHTML =
        "Welcome, " + username + "!";

    let existingProduct = cart.find(
        product => product.id === id
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            image: image,
            price: price,
            quantity: 1
        });
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    saveCart();
    displayCart();
}


/* Display Cart Items */

function displayCart() {
    let cartContainer =
        document.getElementById("cartContainer");

    let cartItems =
        document.getElementById("cartItems");

    cartContainer.style.display = "block";

    cartItems.style.display = "flex";
    cartItems.style.flexDirection = "column";
    cartItems.style.gap = "10px";

    let cartHTML = "";
    let total = 0;

    for (let i in cart) {
        let product = cart[i];

        let itemTotal =
            product.price * product.quantity;

        total += itemTotal;

        cartHTML += `
            <div style="
                display:flex;
                align-items:center;
                justify-content:space-around;
                flex-wrap:wrap;
                border:2px solid black;
                border-radius:10px;
                padding:10px;
                margin:5px;
                gap:10px;
            ">

                <img src="${product.image}"
                     style="width:100px;height:100px;object-fit:contain;">

                <h5>${product.name}</h5>

                <p>Price: ₹${product.price}</p>

                <div>
                    <button class="btn btn-secondary"
                        onclick="changeQuantity(${product.id}, -1)">
                        -
                    </button>

                    <span style="margin:10px;">
                        ${product.quantity}
                    </span>

                    <button class="btn btn-secondary"
                        onclick="changeQuantity(${product.id}, 1)">
                        +
                    </button>
                </div>

                <p>Subtotal: ₹${itemTotal}</p>

                <button class="btn btn-danger"
                    onclick="removeFromCart(${product.id})">
                    Remove
                </button>

            </div>
        `;
    }

    cartItems.innerHTML =
        cartHTML || '<p class="empty-cart">Your cart is empty!</p>';

    document.getElementById("grandTotal").innerHTML =
        "Total: ₹" + total;
}


/* Change Product Quantity */

function changeQuantity(id, change) {
    let product = cart.find(
        product => product.id === id
    );

    if (product) {
        product.quantity += change;

        if (product.quantity <= 0) {
            cart = cart.filter(
                product => product.id !== id
            );
        }
    }

    saveCart();
    displayCart();
}


/* Remove Product from Cart */

function removeFromCart(id) {
    cart = cart.filter(
        product => product.id !== id
    );

    saveCart();
    displayCart();
}


/* Buy Products */

function buyProducts() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("cartContainer").style.display =
        "none";

    document.getElementById("paymentPage").style.display =
        "block";

    let username = getCookie("username");

    if (username === "") {
        username = "Customer";
    }

    let summary = "";
    let total = 0;

    for (let i in cart) {
        let product = cart[i];

        let subtotal =
            product.price * product.quantity;

        total += subtotal;

        summary += `
            <p>
                ${product.name} -
                ₹${product.price} × ${product.quantity}
                = ₹${subtotal}
            </p>
        `;
    }

    document.getElementById("paymentSummary").innerHTML =
        summary;

    document.getElementById("paymentTotal").innerHTML =
        "Total Amount: ₹" + total;
}


/* Complete Payment */

function completePayment() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (selectedPayment === null) {
        alert("Please select a payment method!");
        return;
    }

    let paymentMethod = selectedPayment.value;

    let username = getCookie("username");

    if (username === "") {
        username = "Customer";
    }

    let total = 0;
    let orderHTML = "";

    for (let i in cart) {
        let product = cart[i];

        let subtotal =
            product.price * product.quantity;

        total += subtotal;

        orderHTML += `
            <p>
                ${product.name} -
                Quantity: ${product.quantity} -
                Subtotal: ₹${subtotal}
            </p>
        `;
    }

    // Hide payment page
    document.getElementById("paymentPage").style.display =
        "none";

    // Show order placed page
    document.getElementById("orderPlacedPage").style.display =
        "block";

    document.getElementById("orderWelcome").innerHTML =
        "Thankyou, " + username + "!";

    document.getElementById("orderDetails").innerHTML =
        orderHTML;

    document.getElementById("orderTotal").innerHTML =
        "Total Paid: ₹" + total;

    document.getElementById("orderPaymentMethod").innerHTML =
        "Payment Method: " + paymentMethod;

    // Clear cart after completing the demo checkout
    cart = [];

    document.getElementById("cartItems").innerHTML = "";

    document.getElementById("grandTotal").innerHTML =
        "Total: ₹0";

    localStorage.removeItem("shoppingCart");
}


/* Back to Cart */

function backToCart() {
    document.getElementById("paymentPage").style.display =
        "none";

    document.getElementById("cartContainer").style.display =
        "block";
}


/* Display Payment Fields */

function showPaymentFields() {
    let method = document.querySelector(
        'input[name="paymentMethod"]:checked'
    ).value;

    // Hide all payment sections first
    document.getElementById("upiFields").style.display =
        "none";

    document.getElementById("cardFields").style.display =
        "none";

    document.getElementById("codFields").style.display =
        "none";

    // Show the selected payment section
    if (method === "UPI") {
        document.getElementById("upiFields").style.display =
            "block";
    } else if (method === "Card") {
        document.getElementById("cardFields").style.display =
            "block";
    } else if (method === "COD") {
        document.getElementById("codFields").style.display =
            "block";
    }
}


/* Cookies */

function setCookie(cname, cvalue) {
    let myCookie = cname + "=" + cvalue;

    let d = new Date();

    d.setMinutes(d.getMinutes() + 5);

    document.cookie =
        myCookie + ";expires=" + d.toUTCString() + ";path=/";
}


function getCookie(cname) {
    let myCookie = cname + "=";

    let allCookies = decodeURIComponent(document.cookie);

    let cookieArray = allCookies.split(";");

    for (let k = 0; k < cookieArray.length; k++) {
        if (cookieArray[k].indexOf(myCookie) !== -1) {
            let cvalue = cookieArray[k].substring(
                cookieArray[k].indexOf("=") + 1
            );

            if (cvalue === "") {
                continue;
            } else {
                return cvalue;
            }
        }
    }

    return "";
}


/* Save Cart to Local Storage */

function saveCart() {
    let username = getCookie("username");

    let cartData = {
        username: username,
        cart: cart,
        expiry: new Date().getTime() + (2 * 60 * 1000)
    };

    localStorage.setItem(
        "shoppingCart",
        JSON.stringify(cartData)
    );
}


/* Load Cart from Local Storage */

function loadCart() {
    let savedData = localStorage.getItem("shoppingCart");

    if (savedData !== null) {
        let cartData = JSON.parse(savedData);

        if (new Date().getTime() < cartData.expiry) {
            cart = cartData.cart;

            if (cartData.username !== "") {
                document.getElementById("welcomeMessage").innerHTML =
                    "Welcome, " + cartData.username + "!";
            }

            // Keep the cart hidden when the page first loads.
            // Saved items appear when the user clicks View Cart.
            document.getElementById("cartContainer").style.display =
                "none";

        } else {
            localStorage.removeItem("shoppingCart");
            cart = [];
        }
    }
}


/* Open Cart */

function openCart() {
    displayCart();
}


/* Close Cart */

function closeCart() {
    document.getElementById("cartContainer").style.display =
        "none";
}


/* Continue Shopping */

function continueShopping() {
    document.getElementById("orderPlacedPage").style.display =
        "none";

    document.getElementById("paymentPage").style.display =
        "none";

    document.getElementById("cartContainer").style.display =
        "none";

    document.querySelector(".container").style.display =
        "block";

    showHome();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Load Cart When Page Loads */

window.addEventListener("load", function () {
    loadCart();
});