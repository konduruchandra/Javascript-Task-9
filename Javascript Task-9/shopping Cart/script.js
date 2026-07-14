const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const cartCount = document.getElementById("cartCount");
const grandTotal = document.getElementById("grandTotal");

let products = [];
let cart = [];

// Fetch Products
fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    products = data;

    products.forEach(product => {

        productsContainer.innerHTML += `
            <div>
                <h3>${product.title}</h3>

                <p>$${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <hr>
            </div>
        `;

    });

});

// Add To Cart
function addToCart(id) {

    const product = products.find(item => item.id == id);

    const existingProduct = cart.find(item => item.id == id);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1
        });

    }

    displayCart();

}

// Display Cart
function displayCart() {

    cartContainer.innerHTML = "";

    cart.forEach(item => {

        cartContainer.innerHTML += `
            <h4>${item.title}</h4>

            <p>Quantity : ${item.quantity}</p>

            <p>Total : $${item.price * item.quantity}</p>

            <hr>
        `;

    });

    // Cart Count
    cartCount.textContent = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    // Grand Total
    const totalPrice = cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);

    grandTotal.textContent = "Grand Total : $" + totalPrice.toFixed(2);

}