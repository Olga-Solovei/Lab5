const catalog = document.getElementById("catalog")
const emptyMessage = document.getElementById("empty")
const countBox = document.getElementById("count")

export function fillCategories(select, categories) {
    for (let i = 0; i < categories.length; i++) {
        const option = document.createElement("option")
        option.value = categories[i]
        option.textContent = categories[i]
        select.appendChild(option)
    }
}

function formatPrice(price) {
    return `${price.toLocaleString("ru-RU")} ₽`
}

function createCard(product) {
    const card = document.createElement("div")
    card.classList.add("card")

    const name = document.createElement("h3")
    name.textContent = product.name

    const category = document.createElement("span")
    category.textContent = product.category
    category.classList.add("badge")

    const price = document.createElement("p")
    price.textContent = formatPrice(product.price)
    price.classList.add("price")

    card.append(name, category, price)
    return card
}

export function renderProducts(items) {
    catalog.textContent = ""

    for (let i = 0; i < items.length; i++) {
        catalog.appendChild(createCard(items[i]))
    }

    emptyMessage.classList.toggle("hidden", items.length > 0)
    countBox.textContent = `Найдено товаров: ${items.length}`
}
