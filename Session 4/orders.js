db.orders.insertMany([
  {
    _id: "ord401",
    customer_id: "cust301",
    order_date: ISODate("2026-11-15T09:30:00Z"),
    total_amount: 50000,
    status: "completed"
  },
  {
    _id: "ord402",
    customer_id: "cust302",
    order_date: ISODate("2026-11-20T14:15:00Z"),
    total_amount: 15000,
    status: "pending"
  },
  {
    _id: "ord403",
    customer_id: "cust303",
    order_date: ISODate("2026-11-28T16:45:00Z"),
    total_amount: 40000,
    status: "cancelled"
  }
])