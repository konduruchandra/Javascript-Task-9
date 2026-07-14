const productsContainer = document.getElementById("products");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

let products = [];

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {
    products = data;

    productsContainer.innerHTML = "";

    products.forEach(product => {
        productsContainer.innerHTML += `
                        <div class="card">
                    <img
                        src="${product.image}"
                        data-id="${product.id}"
                        width="150"
                        height="150"
                    >

                    <h3>${product.title}</h3>

                    <p>$${product.price}</p>
                </div>
        
        
        `;
    });
});

productsContainer.addEventListener("click", function(event){
    if(event.target.tagName === "IMG") {
        const id = event.target.dataset.id;

        const selectedProduct = products.find(product => product.id == id);

        document.getElementById("modalImage").src = selectedProduct.image;
        document.getElementById("modalTitle").textContent = selectedProduct.title;
        document.getElementById("modalDescription").textContent = selectedProduct.description;
        document.getElementById("modalPrice").textContent = "Price : $" + selectedProduct.price;
        document.getElementById("modalCategory").textContent = "Category : " + selectedProduct.category;
        document.getElementById("modalRating").textContent = "Rating : " + selectedProduct.rating.rate;

        modal.style.display = "block";
    }

});

closeBtn.addEventListener("click", function() {

    modal.style.display = "none";

});

window.addEventListener("click", function(event) {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});
