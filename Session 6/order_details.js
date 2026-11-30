db.order_details.insertMany([
  {
    _id: "detail101",
    detail_code: "CT001",
    order_code: "DH001",
    product_code: "NS001",
    quantity: 50,
    unit_price: 85000
  },
  {
    _id: "detail102",
    detail_code: "CT002",
    order_code: "DH002",
    product_code: "NS002",
    quantity: 60,
    unit_price: 35000
  },
  {
    _id: "detail103",
    detail_code: "CT003",
    order_code: "DH003",
    product_code: "NS003",
    quantity: 40,
    unit_price: 165000
  }
])

db.order_details.insertMany([
  {
    _id: "od001",
    order_id: "order001",
    product_id: "prod001",
    quantity: 3,
    unit_price: 45000
  },
  {
    _id: "od002",
    order_id: "order001",
    product_id: "prod003",
    quantity: 1,
    unit_price: 80000
  },
  {
    _id: "od003",
    order_id: "order002",
    product_id: "prod002",
    quantity: 2,
    unit_price: 60000
  }
])