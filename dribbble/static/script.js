
const searchInput = document.getElementById("searchInput");
const searchForm = document.querySelector(".search-box");
const designCards = document.querySelectorAll(".design-card");
const categories = document.querySelectorAll(".category");

let selectedCategory = "all";

// Filter designs
function filterDesigns() {
    const searchValue = searchInput.value.toLowerCase().trim();

    designCards.forEach(function(card) {
        const designerName = card.querySelector(".designer").textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = designerName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";
    });
}

// Search while typing
searchInput.addEventListener("input", filterDesigns);

// Prevent page reload when Search is clicked
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    filterDesigns();
});

// Category filtering
categories.forEach(function(category) {
    category.addEventListener("click", function(event) {
        event.preventDefault();

        categories.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.filter;

        filterDesigns();
    });
});
