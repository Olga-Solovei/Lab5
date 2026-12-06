import { products, categories } from "./data.js"
import { fillCategories, renderProducts } from "./ui.js"

const searchInput = document.getElementById("search")
const categorySelect = document.getElementById("category")
const sortSelect = document.getElementById("sort")
const resetButton = document.getElementById("reset")

function getVisibleProducts() {
    const query = searchInput.value.trim().toLowerCase()
    const category = categorySelect.value
    const mode = sortSelect.value

    const result = products.filter((product) => {
        const matchesName = product.name.toLowerCase().includes(query)
        const matchesCategory = category === "all" || product.category === category
        return matchesName && matchesCategory
    })

    if (mode === "asc") {
        result.sort((a, b) => a.price - b.price)
    } else if (mode === "desc") {
        result.sort((a, b) => b.price - a.price)
    }

    return result
}

function update() {
    renderProducts(getVisibleProducts())
}

function resetFilters() {
    searchInput.value = ""
    categorySelect.value = "all"
    sortSelect.value = "none"
    update()
}

searchInput.addEventListener("input", update)
categorySelect.addEventListener("change", update)
sortSelect.addEventListener("change", update)
resetButton.addEventListener("click", resetFilters)

fillCategories(categorySelect, categories)
update()
