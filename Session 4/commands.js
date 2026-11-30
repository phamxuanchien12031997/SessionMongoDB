// 1. Sử dụng các giai đoạn cơ bản ($match, $project, $limit, $sort, $skip)
// Tìm tất cả sách thuộc danh mục &quot;Công nghệ&quot;, chỉ trả về các trường title và price.
db.books.find(
  { category: "Công nghệ" },
  { title: 1, price: 1 }
)

// Sắp xếp theo price giảm dần và giới hạn kết quả còn 2 sách.
db.books.find().sort({ price: -1 }).limit(2)

// Tìm sách có giá trên 150000, chỉ trả về title và category.
db.books.find(
  { price: { $gt: 150000 } },
  { title: 1, category: 1 }
)

// Sắp xếp theo price tăng dần, bỏ qua 1 sách đầu tiên, và lấy 1 sách tiếp theo.
db.books.find().sort({ price: 1 }).skip(1).limit(1)

// Nhóm sách theo category và tính tổng số lượng tồn kho (stock) cho mỗi danh mục.
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      totalStock: { $sum: "$stock" }
    }
  }
])

// Chỉ trả về danh mục và tổng tồn kho, loại bỏ _id trong kết quả.
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      totalStock: { $sum: "$stock" }
    }
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      totalStock: 1
    }
  }
])

// 2. Sử dụng $addFields, $out, $merge
// Tìm sách xuất bản sau năm 2022, thêm trường price_with_vat (giá cộng 10% thuế).
db.books.aggregate([
  {
    $match: {
      published_date: { $gt: ISODate("2022-12-31T23:59:59Z") }
    }
  },
  {
    $addFields: {
      price_with_vat: { $multiply: ["$price", 1.1] }
    }
  }
])

// Chỉ trả về title, price, và price_with_vat, giới hạn 2 kết quả.
db.books.aggregate([
  {
    $match: {
      published_date: { $gt: ISODate("2022-12-31T23:59:59Z") }
    }
  },
  {
    $addFields: {
      price_with_vat: { $multiply: ["$price", 1.1] }
    }
  },
  {
    $project: {
      _id: 0,
      title: 1,
      price: 1,
      price_with_vat: 1
    }
  },
  {
    $limit: 2
  }
])

// Tìm sách có giá dưới 200000, chỉ trả về title và price.
db.books.find(
  { price: { $lt: 200000 } },
  { title: 1, price: 1 }
)

// Lưu kết quả vào collection mới affordable_books (thay thế nội dung cũ).
db.books.aggregate([
  {
    $match: {
      price: { $lt: 200000 }
    }
  },
  {
    $project: {
      _id: 0,
      title: 1,
      price: 1
    }
  },
  {
    $out: "affordable_books"
  }
])

// Tìm sách thuộc danh mục &quot;Công nghệ&quot;, chỉ trả về title, price, và thêm trường store với giá trị &quot;Online&quot;.
db.books.aggregate([
  {
    $match: { category: "Công nghệ" }
  },
  {
    $project: {
      _id: 0,
      title: 1,
      price: 1,
      store: "Online"
    }
  }
])

// Gộp kết quả vào collection tech_books, giữ nguyên tài liệu trùng _id.
db.books.aggregate([
  {
    $match: { category: "Công nghệ" }
  },
  {
    $project: {
      _id: 0,
      title: 1,
      price: 1,
      store: "Online"
    }
  },
  {
    $merge: {
      into: "tech_books",
      on: "_id",
      whenMatched: "keepExisting",
      whenNotMatched: "insert"
    }
  }
])

// 3. Sử dụng toán tử biểu thức
// Tìm sách thuộc danh mục &quot;Văn học&quot;, tính giá chiết khấu 20% (discounted_price).
db.books.aggregate([
  {
    $match: { category: "Văn học" }
  },
  {
    $addFields: {
      discounted_price: { $multiply: ["$price", 0.8] }
    }
  }
])

// Chỉ trả về title và discounted_price, sắp xếp theo giá chiết khấu giảm dần.
db.books.aggregate([
  {
    $match: { category: "Văn học" }
  },
  {
    $addFields: {
      discounted_price: { $multiply: ["$price", 0.8] }
    }
  },
  {
    $project: {
      _id: 0,
      title: 1,
      discounted_price: 1
    }
  },
  {
    $sort: { discounted_price: -1 }
  }
])

// Tạo mảng price_info chứa [price, stock] cho mỗi sách.
db.books.aggregate([
  {
    $addFields: {
      price_info: ["$price", "$stock"]
    }
  }
])

// Chỉ trả về title và price_info, giới hạn 2 kết quả.
db.books.aggregate([
  {
    $project: {
      _id: 0,
      title: 1,
      price_info: ["$price", "$stock"]
    }
  },
  {
    $limit: 2
  }
])

// Tìm sách có giá trên 150000 và tồn kho dưới 150.
db.books.find({
  price: { $gt: 150000 },
  stock: { $lt: 150 }
})

// Chỉ trả về title, price, stock.
db.books.find(
  {
    price: { $gt: 150000 },
    stock: { $lt: 150 }
  },
  {
    _id: 0,
    title: 1,
    price: 1,
    stock: 1
  }
)

// Tính giá trung bình (avg_price) của sách theo danh mục.
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      avg_price: { $avg: "$price" }
    }
  }
])

// Thêm trường is_expensive để kiểm tra xem giá trung bình có lớn hơn 200000 không.
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      avg_price: { $avg: "$price" }
    }
  },
  {
    $addFields: {
      is_expensive: { $gt: ["$avg_price", 200000] }
    }
  }
])

// Tạo chuỗi book_info bằng cách nối title và category (dùng &quot; - &quot; làm phân cách).
db.books.aggregate([
  {
    $addFields: {
      book_info: {
        $concat: ["$title", " - ", "$category"]
      }
    }
  }
])

// Chỉ trả về book_info cho các sách giá trên 150000.
db.books.aggregate([
  {
    $match: {
      price: { $gt: 150000 }
    }
  },
  {
    $project: {
      _id: 0,
      book_info: {
        $concat: ["$title", " - ", "$category"]
      }
    }
  }
])