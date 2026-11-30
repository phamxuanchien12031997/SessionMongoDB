// 1. Phương thức Collection
// Đếm số nông sản thuộc loại &quot;Rau củ&quot; trong collection products.
db.products.countDocuments({ category: "Rau củ" })

db.products.aggregate([
  { $match: { category: "Rau củ" } },
  { $count: "total_vegetables" }
])

// Đếm số cảm biến có trạng thái &quot;Active&quot; trong collection sensors.
db.sensors.countDocuments({ status: "Active" })

db.sensors.aggregate([
  { $match: { status: "Active" } },
  { $count: "active_sensors_count" }
])

// Lấy danh sách các loại nông sản (type) duy nhất trong collection products.
db.products.distinct("type")

db.products.aggregate([
  {
    $group: {
      _id: "$type"
    }
  },
  {
    $project: {
      _id: 0,
      type: "$_id"
    }
  }
])

// Lấy danh sách các loại cảm biến (type) duy nhất từ collection sensors của trang trại farm001.
db.sensors.distinct("type", { farm_id: "farm001" })

db.sensors.aggregate([
  {
    $match: { farm_id: "farm001" }
  },
  {
    $group: {
      _id: "$type"
    }
  },
  {
    $project: {
      _id: 0,
      type: "$_id"
    }
  }
])

// Tăng tồn kho (stock) của sản phẩm prod001 thêm 50.
db.products.updateOne(
  { _id: "prod001" },
  { $inc: { stock: 50 } }
)

// Trả về document sau khi cập nhật.
db.products.findOneAndUpdate(
  { _id: "prod001" },
  { $inc: { stock: 50 } },
  { returnDocument: "after" }
)

// Cập nhật trạng thái của cảm biến sens003 thành &quot;Active&quot;.
db.sensors.updateOne(
  { _id: "sens003" },
  { $set: { status: "Active" } }
)

// Trả về document sau khi cập nhật.
db.sensors.findOneAndUpdate(
  { _id: "sens003" },
  { $set: { status: "Active" } },
  { returnDocument: "after" }
)

// Thay thế sản phẩm có giá trên 70000 bằng một sản phẩm mới (giữ nguyên _id).
db.products.replaceOne(
  { price: { $gt: 70000 } },
  {
    _id: "prod003",
    name: "Dâu tây hữu cơ",
    category: "Trái cây",
    price: 95000,
    stock: 120,
    harvest_date: ISODate("2025-07-25T00:00:00Z"),
    farm_id: "farm001"
  }
)

// Trả về document sau khi thay thế.
db.products.findOneAndReplace(
  { price: { $gt: 70000 } },
  {
    _id: "prod003",
    name: "Dâu tây hữu cơ",
    category: "Trái cây",
    price: 95000,
    stock: 120,
    harvest_date: ISODate("2025-07-25T00:00:00Z"),
    farm_id: "farm001"
  },
  { returnDocument: "after" }
)

// Thay thế trang trại farm002 bằng thông tin mới (diện tích 12000, địa chỉ mới).
db.farms.replaceOne(
  { _id: "farm002" },
  {
    _id: "farm002",
    name: "Nông trại Đồng Tháp Mới",
    address: {
      street: "789 Đường Sen Hồng",
      city: "Đồng Tháp"
    },
    area: 12000
  }
)

db.farms.findOneAndReplace(
  { _id: "farm002" },
  {
    _id: "farm002",
    name: "Nông trại Đồng Tháp Mới",
    address: {
      street: "789 Đường Sen Hồng",
      city: "Đồng Tháp"
    },
    area: 12000
  },
  { returnDocument: "after" }
)

// Trả về document sau khi thay thế.
db.farms.findOneAndReplace(
  { _id: "farm002" },
  {
    _id: "farm002",
    name: "Nông trại Đồng Tháp Mới",
    address: {
      street: "789 Đường Sen Hồng",
      city: "Đồng Tháp"
    },
    area: 12000
  },
  { returnDocument: "after" }
)

// Xóa sản phẩm có tồn kho thấp nhất trong loại &quot;Trái cây&quot;.
db.products.findOneAndDelete(
  { category: "Trái cây" },
  { sort: { stock: 1 } }
)

const lowestStockFruit = db.products.findOne(
  { category: "Trái cây" },
  { sort: { stock: 1 } }
);

if (lowestStockFruit) {
  db.products.deleteOne({ _id: lowestStockFruit._id });
}

// Trả về document đã xóa.
db.products.findOneAndDelete(
  { category: "Trái cây" },
  { sort: { stock: 1 } }
)

// Xóa đơn hàng có trạng thái &quot;Pending&quot;.
db.orders.deleteMany({ status: "Pending" })

db.orders.deleteOne({ status: "Pending" })

// Trả về document đã xóa.
db.orders.findOneAndDelete({ status: "Pending" })

const deletedOrders = [];
let doc;

while ((doc = db.orders.findOneAndDelete({ status: "Pending" })) !== null) {
  deletedOrders.push(doc);
}

deletedOrders;

// 2. Phương thức Database
// Tạo view HighPriceProductsView hiển thị các sản phẩm có giá trên 50000, chỉ bao gồm name, price, và type.
db.createView(
  "HighPriceProductsView",
  "products",
  [
    {
      $match: {
        price: { $gt: 50000 }
      }
    },
    {
      $project: {
        _id: 0,
        name: 1,
        price: 1,
        type: 1
      }
    }
  ]
)

// Tạo view ActiveSensorsView hiển thị các cảm biến trạng thái &quot;Active&quot;, thêm trường value_with_unit (nối giá trị với đơn vị, ví dụ: &quot;28.5°C&quot; cho nhiệt độ).
db.createView(
  "ActiveSensorsView",
  "sensors",
  [
    {
      $match: {
        status: "Active"
      }
    },
    {
      $addFields: {
        value_with_unit: {
          $concat: [
            { $toString: "$value" },
            {
              $switch: {
                branches: [
                  { case: { $eq: ["$type", "Nhiệt độ"] }, then: "°C" },
                  { case: { $eq: ["$type", "Độ ẩm"] }, then: "%" }
                ],
                default: ""
              }
            }
          ]
        }
      }
    }
  ]
)

// Tạo view OrderSummaryView nhóm chi tiết đơn hàng theo order_id, tính tổng số lượng (total_quantity), kết hợp với orders để lấy order_date và status.
db.createView(
  "OrderSummaryView",
  "order_details",
  [
    {
      $group: {
        _id: "$order_id",
        total_quantity: { $sum: "$quantity" }
      }
    },
    {
      $lookup: {
        from: "orders",
        localField: "_id",
        foreignField: "_id",
        as: "order_info"
      }
    },
    {
      $unwind: {
        path: "$order_info",
        preserveNullAndEmptyArrays: true
      }
    },
    {
      $project: {
        _id: 0,
        order_id: "$_id",
        total_quantity: 1,
        order_date: "$order_info.order_date",
        status: "$order_info.status"
      }
    }
  ]
)

// Lấy danh sách tất cả collection và view trong cơ sở dữ liệu smart_farm.
db.getCollectionInfos()

db.getCollectionInfos().map(item => ({
  name: item.name,
  type: item.type
}))

db.runCommand({ listCollections: 1 }).cursor.firstBatch.map(item => ({
  name: item.name,
  type: item.type
}))

// Lấy thông tin thống kê của cơ sở dữ liệu smart_farm (số collection, kích thước dữ liệu).
db.stats()

const stats = db.stats(1024); // đơn vị KB (dùng 1048576 để xem theo MB)

({
  collections: stats.collections,
  views: stats.views,
  objects: stats.objects,
  dataSize_KB: stats.dataSize,
  storageSize_KB: stats.storageSize,
  indexSize_KB: stats.indexSize
})