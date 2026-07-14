//Task 1: Product Search (Easy)

const products = [
    { id: 1, title: "Laptop", price:50000},
    { id: 2, title: "Mobile", price:20000},
    { id: 3, title: "Keyboard", price:10000},
    { id: 4, title: "Mouse", price:7000},
    { id: 5, title: "Monitor", price:9000}
];

const searchInput = document.getElementById("search");

const productContainer = document.getElementById("products");

function renderProducts(productList) {

    productContainer.innerHTML = "";

    if(productList.length === 0) {
        productContainer.innerHTML = "<h3>No Products Found</h3>";
        return;
    }

    productList.forEach(function(product) {
        productContainer.innerHTML += `
        <div>
        <h3>${product.title}</h3>
        <p>Price: Rs.${product.price}</p>
        <hr>
        </div>
        `;
    });
}
renderProducts(products);

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {
        return product.title.toLowerCase().includes(searchText);
    });

    renderProducts(filteredProducts);


});



//Task 2: Category Filter (Medium)

