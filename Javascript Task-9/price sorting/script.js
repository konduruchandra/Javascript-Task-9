const lowHighBtn = document.getElementById("lowHighBtn");
const highLowBtn = document.getElementById("highLowBtn");
const productsContainer = document.getElementById("products");

let products = [];

fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => {
    products = data;
    renderProducts(products);
  });

function renderProducts(items) {
  productsContainer.innerHTML = "";

  items.forEach((product) => {
    productsContainer.innerHTML += `
        <div> 
        <h3>${product.title}</h3>
        <p>Price: Rs.${product.price}</p>
        </div>
        `;
  });
}

// Low → High Sorting
lowHighBtn.addEventListener("click", () => {
  const sortedProducts = [...products];

  sortedProducts.sort((a, b) => a.price - b.price);

  renderProducts(sortedProducts);
});

// High → Low Sorting
highLowBtn.addEventListener("click", () => {
  const sortedProducts = [...products];

  sortedProducts.sort((a, b) => b.price - a.price);

  renderProducts(sortedProducts);
});
