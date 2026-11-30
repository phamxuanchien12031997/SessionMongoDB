// Tìm tất cả sách có giá mượn lớn hơn hoặc bằng 20000 ($gte).
db.books.find({
  giaMuon: { $gte: 20000 }
})

// Tìm thành viên có trạng thái không phải &quot;active&quot; ($ne).
db.members.find({
  trangThai: { $ne: "active" }
})

// Tìm sách có giá mượn trong danh sách [10000, 15000] ($in).
db.books.find({
  giaMuon: { $in: [10000, 15000] }
})

// Tìm sách thuộc thể loại &quot;Công nghệ&quot; và có số lượng tồn kho dưới 60($and).
db.books.find({
  $and: [
    { theLoai: "Công nghệ" },
    { soLuongTon: { $lt: 60 } }
  ]
})

// or
db.books.find({
  theLoai: "Công nghệ",
  soLuongTon: { $lt: 60 }
})

// Tìm sách thuộc thể loại &quot;Công nghệ&quot; hoặc &quot;Tiểu thuyết&quot; ($or).
db.books.find({
  $or: [
    { theLoai: "Công nghệ" },
    { theLoai: "Tiểu thuyết" }
  ]
})

//với $in
db.books.find({
  theLoai: { $in: ["Công nghệ", "Tiểu thuyết"] }
})

// Tìm tài liệu trong books có trường tags tồn tại ($exists).
db.books.find({
  tags: { $exists: true }
})

// Tìm thành viên có trường email là chuỗi ($type).
db.members.find({
  email: { $type: "string" }
})

// Tìm sách có mảng tags chứa cả &quot;coding&quot; và &quot;javascript&quot; ($all).
db.books.find({
  tags: { $all: ["coding", "javascript"] }
})

// Tìm sách có mảng tags với đúng 2 phần tử ($size).
db.books.find({
  tags: { $size: 2 }
})

// Sử dụng toán tử chiếu để giới hạn kết quả trả về.
// 1. Trả về chỉ trường title và tags của sách _id: &quot;book201&quot;.
db.books.find(
  { _id: "book201" },
  { title: 1, tags: 1 }
)

// 2. Trả về phần tử đầu tiên của mảng tags chứa &quot;coding&quot; trong sách _id: &quot;book201&quot; ($).
db.books.find(
  { _id: "book201", tags: "coding" },
  { _id: 0, "tags.$": 1 }
)

// 3. Trả về 2 phần tử đầu tiên của mảng tags trong sách _id: &quot;book201&quot; ($slice).
db.books.find(
  { _id: "book201" },
  { tags: { $slice: 2 } }
)

// Sử dụng toán tử cập nhật để sửa đổi dữ liệu.
// Tăng stock của sách _id: &quot;book202&quot; thêm 20 ($inc).
db.books.updateOne(
  { _id: "book202" },
  { $inc: { stock: 20 } }
)

// Đặt last_updated của sách _id: &quot;book203&quot; thành ngày hiện tại($currentDate).
db.books.updateOne(
  { _id: "book203" },
  { $currentDate: { last_updated: true } }
)

// Đổi tên trường rental_price thành price trong tất cả sách ($rename).
db.books.updateMany(
  {},
  { $rename: { rental_price: "price" } }
)

// Thêm &quot;node.js&quot; vào mảng tags của sách _id: &quot;book201&quot; nếu chưa có($addToSet).
db.books.updateOne(
  { _id: "book201" },
  { $addToSet: { tags: "node.js" } }
)

// Xóa phần tử cuối cùng của mảng tags trong sách _id: &quot;book201&quot;($pop).
db.books.updateOne(
  { _id: "book201" },
  { $pop: { tags: 1 } }
)

// Xóa &quot;communication&quot; khỏi mảng tags của sách _id: &quot;book202&quot;($pull).
db.books.updateOne(
  { _id: "book202" },
  { $pull: { tags: "communication" } }
)

// Thêm chú thích vào truy vấn tìm sách có giá mượn trên 15000 để giải thích mục đích ($comment).
db.books.find({
  price: { $gt: 15000 },
  $comment: "Tim sach co gia muon lon hon 15000"
})