const products = [
    {
        id: 1,
        title: "Men T-Shirt",
        category: "men's clothing",
        price: 500
    },
    {
        id: 2,
        title: "Women's Saree",
        category: "women's clothing",
        price: 1500
    },
    {
        id: 3,
        title: "Gold Ring",
        category: "jewelery",
        price: 25000
    },
    {
        id: 4,
        title: "Laptop",
        category: "electronics",
        price: 60000
    },
    {
        id: 5,
        title: "Men Jeans",
        category: "men's clothing",
        price: 1200
    }
];

const allBtn = document.getElementById("all");
const menBtn = document.getElementById("men");
const womenBtn = document.getElementById("women");
const jeweleryBtn = document.getElementById("jewelery");
const electronicsBtn = document.getElementById("electronics");

const productContainer = document.getElementById("products");

function renderProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML = "<h3>No Products Found</h3>";
        return;
    }

        productList.forEach(function(product) {

        productContainer.innerHTML += `
        <div>
            <h3>${product.title}</h3>
            <p>Category : ${product.category}</p>
            <p>Price : ₹${product.price}</p>
            <hr>
        </div>
        `;

    });

}

renderProducts(products);

// All Button
allBtn.addEventListener("click", function() {
    renderProducts(products);
});

// Men's Clothing
menBtn.addEventListener("click", function() {

    const filteredProducts = products.filter(function(product) {
        return product.category === "men's clothing";
    });

    renderProducts(filteredProducts);

});

// Women's Clothing
womenBtn.addEventListener("click", function() {

    const filteredProducts = products.filter(function(product) {
        return product.category === "women's clothing";
    });

    renderProducts(filteredProducts);

});

// Jewelery
jeweleryBtn.addEventListener("click", function() {

    const filteredProducts = products.filter(function(product) {
        return product.category === "jewelery";
    });

    renderProducts(filteredProducts);

});

// Electronics
electronicsBtn.addEventListener("click", function() {

    const filteredProducts = products.filter(function(product) {
        return product.category === "electronics";
    });

    renderProducts(filteredProducts);

});