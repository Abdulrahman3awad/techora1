
document.addEventListener("DOMContentLoaded", () => {

    const products = document.querySelectorAll(".product-card");
    const categoryButtons = document.querySelectorAll(".category-btn");

    const priceRange = document.getElementById("price-range");
    const priceValue = document.getElementById("price-value");

    const productsCount = document.getElementById("products-count");
    const noProducts = document.getElementById("no-products");

    let selectedCategory = "all";
    let maxPrice = Number(priceRange.value);

    // Filter Products
    function filterProducts() {

        let visibleCount = 0;

        products.forEach(product => {

            const category = product.dataset.category;
            const price = Number(product.dataset.price);

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            const priceMatch = price <= maxPrice;

            if (categoryMatch && priceMatch) {
                product.style.display = "block";
                visibleCount++;
            } else {
                product.style.display = "none";
            }

        });

        // Update products count
        productsCount.textContent = visibleCount;

        // Empty state
        noProducts.style.display =
            visibleCount === 0 ? "block" : "none";

    }

    // Category Filter
    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterProducts();

        });

    });

    // Price Range Filter
    priceRange.addEventListener("input", () => {

        maxPrice = Number(priceRange.value);

        priceValue.textContent = `$${maxPrice}`;

        filterProducts();

    });

    // Update category counts
    function updateCategoryCounts() {

        categoryButtons.forEach(button => {

            const category = button.dataset.category;
            const countElement =
                button.querySelector(".category-count");

            let count = 0;

            products.forEach(product => {

                if (
                    category === "all" ||
                    product.dataset.category === category
                ) {
                    count++;
                }

            });

            countElement.textContent = count;

        });

    }

    // Initial setup
    updateCategoryCounts();
    filterProducts();

});
