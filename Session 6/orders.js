db.orders.insertMany([
  {
    _id: "order101",
    order_code: "DH001",
    farm_code: "TT001",
    order_date: ISODate("2026-11-25T08:30:00Z"),
    total_amount: 4250000,
    status: "Đã giao"
  },
  {
    _id: "order102",
    order_code: "DH002",
    farm_code: "TT002",
    order_date: ISODate("2026-11-28T14:15:00Z"),
    total_amount: 2100000,
    status: "Đang giao"
  },
  {
    _id: "order103",
    order_code: "DH003",
    farm_code: "TT003",
    order_date: ISODate("2026-12-01T04:00:00Z"),
    total_amount: 6600000,
    status: "Chờ xác nhận"
  }
])

db.orders.insertMany([
  {
    _id: "order001",
    farm_id: "farm001",
    order_date: ISODate("2025-07-20T00:00:00Z"),
    total_amount: 245000,
    status: "Completed"
  },
  {
    _id: "order002",
    farm_id: "farm002",
    order_date: ISODate("2025-07-21T00:00:00Z"),
    total_amount: 120000,
    status: "Pending"
  }
])