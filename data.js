export const products = [
  { id: 1, name: "Ноутбук Lenovo IdeaPad 15", category: "Электроника", price: 54990 },
  { id: 2, name: "Смартфон Samsung Galaxy A15", category: "Электроника", price: 17990 },
  { id: 3, name: "Наушники Sony беспроводные", category: "Электроника", price: 4990 },
  { id: 4, name: "Кофеварка капельная Philips", category: "Бытовая техника", price: 8990 },
  { id: 5, name: "Электрочайник Bosch", category: "Бытовая техника", price: 3490 },
  { id: 6, name: "Пылесос Xiaomi вертикальный", category: "Бытовая техника", price: 12990 },
  { id: 7, name: "Книга «Чистый код»", category: "Книги", price: 1290 },
  { id: 8, name: "Книга «Выразительный JavaScript»", category: "Книги", price: 990 },
  { id: 9, name: "Рюкзак городской", category: "Аксессуары", price: 2490 },
  { id: 10, name: "Термокружка 500 мл", category: "Аксессуары", price: 1990 }
]

export const categories = [...new Set(products.map((product) => product.category))]
