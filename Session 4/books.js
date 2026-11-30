db.books.insertMany([
  {
    _id: "book201",
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    category: "Công nghệ",
    price: 25000,
    stock: 45,
    published_date: ISODate("2008-05-01T00:00:00Z"),
    tags: ["coding", "javascript", "web"]
  },
  {
    _id: "book202",
    title: "Nghệ thuật giao tiếp hiệu quả",
    author: "Leil Lowndes",
    category: "Kỹ năng sống",
    price: 15000,
    stock: 80,
    published_date: ISODate("2015-09-12T00:00:00Z"),
    tags: ["communication", "soft-skills"]
  },
  {
    _id: "book203",
    title: "Rừng Na Uy",
    author: "Haruki Murakami",
    category: "Tiểu thuyết",
    price: 20000,
    stock: 30,
    published_date: ISODate("1987-09-04T00:00:00Z"),
    tags: ["fiction", "classic"]
  }
])