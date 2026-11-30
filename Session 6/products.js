db.products.insertMany([
  {
    _id: "product101",
    product_code: "NS001",
    name: "Xoài cát Hòa Lộc",
    category: "Trái cây",
    price: 85000,
    stock: 120,
    harvest_date: ISODate("2026-11-20T00:00:00Z")
  },
  {
    _id: "product102",
    product_code: "NS002",
    name: "Cải bó xôi hữu cơ",
    category: "Rau củ",
    price: 35000,
    stock: 200,
    harvest_date: ISODate("2026-11-28T00:00:00Z")
  },
  {
    _id: "product103",
    product_code: "NS003",
    name: "Gạo ST25",
    category: "Ngũ cốc",
    price: 165000,
    stock: 80,
    harvest_date: ISODate("2026-10-15T00:00:00Z")
  }
])

db.products.insertMany([
  {
    _id: "prod001",
    product_code: "NS001",
    name: "Cà chua hữu cơ",
    category: "Rau củ",
    price: 45000,
    stock: 200,
    harvest_date: ISODate("2025-07-10T00:00:00Z"),
    farm_id: "farm001"
  },
  {
    _id: "prod002",
    product_code: "NS002",
    name: "Gạo lứt sạch",
    category: "Ngũ cốc",
    price: 60000,
    stock: 150,
    harvest_date: ISODate("2025-06-15T00:00:00Z"),
    farm_id: "farm002"
  },
  {
    _id: "prod003",
    product_code: "NS003",
    name: "Táo organic",
    category: "Trái cây",
    price: 80000,
    stock: 100,
    harvest_date: ISODate("2025-07-05T00:00:00Z"),
    farm_id: "farm001"
  }
])