db.sensors.insertMany([
  {
    _id: "sensor101",
    sensor_code: "IOT-TEMP-01",
    sensor_type: "Nhiệt độ",
    value: 28.5,
    recorded_at: ISODate("2026-12-01T05:00:00Z"),
    status: "Bình thường"
  },
  {
    _id: "sensor102",
    sensor_code: "IOT-HUM-02",
    sensor_type: "Độ ẩm đất",
    value: 62.0,
    recorded_at: ISODate("2026-12-01T05:15:00Z"),
    status: "Bình thường"
  },
  {
    _id: "sensor103",
    sensor_code: "IOT-SOIL-03",
    sensor_type: "Độ pH đất",
    value: 4.8,
    recorded_at: ISODate("2026-12-01T05:30:00Z"),
    status: "Cảnh báo"
  }
])

db.sensors.insertMany([
  {
    _id: "sens001",
    type: "Nhiệt độ",
    value: 28.5,
    timestamp: ISODate("2025-07-28T10:00:00Z"),
    status: "Active",
    farm_id: "farm001"
  },
  {
    _id: "sens002",
    type: "Độ ẩm",
    value: 65,
    timestamp: ISODate("2025-07-28T10:05:00Z"),
    status: "Active",
    farm_id: "farm001"
  },
  {
    _id: "sens003",
    type: "Nhiệt độ",
    value: 30.2,
    timestamp: ISODate("2025-07-28T10:00:00Z"),
    status: "Inactive",
    farm_id: "farm002"
  }
])