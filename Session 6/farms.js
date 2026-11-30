db.farms.insertMany([
  {
    _id: "farm101",
    farm_code: "TT001",
    name: "Trang trại Xanh Đà Lạt",
    address: "Lạc Dương, Lâm Đồng",
    area: 12.5
  },
  {
    _id: "farm102",
    farm_code: "TT002",
    name: "Trang trại Hữu cơ Tiền Giang",
    address: "Châu Thành, Tiền Giang",
    area: 8.0
  },
  {
    _id: "farm103",
    farm_code: "TT003",
    name: "Trang trại Cao nguyên Đắk Lắk",
    address: "Krông Pắk, Đắk Lắk",
    area: 25.0
  }
])

db.farms.insertMany([
  {
    _id: "farm001",
    name: "Trang trại Hữu Cơ Đà Lạt",
    address: { street: "123 Đường Hoa", city: "Đà Lạt" },
    area: 5000
  },
  {
    _id: "farm002",
    name: "Nông trại Đồng Tháp",
    address: { street: "456 Đường Lúa", city: "Đồng Tháp" },
    area: 10000
  }
])