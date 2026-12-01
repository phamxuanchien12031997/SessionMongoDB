// 1. Tạo chỉ mục trên giới tính bệnh nhân:
// Tạo chỉ mục trên trường gender trong collection patients để tối ưu hóa truy vấn tìm bệnh nhân theo giới tính.
db.patients.createIndex({ gender: 1 })
    // đặt tên tùy chỉnh
db.patients.createIndex(
  { gender: 1 },
  { name: "idx_patients_gender" }
)

// Kiểm tra hiệu suất truy vấn db.patients.find({ gender: &quot;Male&quot; }).
db.patients.find({ gender: "Male" }).explain("executionStats")
    // lấy 1 vài trường
    db.patients.find(
  { gender: "Male" },
  { gender: 1, _id: 0 }
).explain("executionStats")

// 2. Tạo chỉ mục trên chuyên khoa bác sĩ:
// Tạo chỉ mục trên trường specialty trong doctors để hỗ trợ truy vấn bác sĩ theo chuyên khoa.
db.doctors.createIndex({ specialty: 1 })

// Kiểm tra với truy vấn db.doctors.find({ specialty: &quot;Cardiology&quot; }).
db.doctors.find({ specialty: "Cardiology" }).explain("executionStats")

// 3. Tạo chỉ mục ghép cho lịch hẹn:
// Tạo chỉ mục ghép trên doctor_id (tăng dần) và appointment_date (giảm dần) trong appointments.
db.appointments.createIndex({ doctor_id: 1, appointment_date: -1 })

// Kiểm tra hiệu suất truy vấn db.appointments.find({ doctor_id: &quot;doc001&quot; }).sort({appointment_date: -1 }).
db.appointments.find({ doctor_id: "doc001" }).sort({ appointment_date: -1 }).explain("executionStats")

// 4. Tạo chỉ mục ghép cho bệnh nhân:
// Tạo chỉ mục ghép trên gender và birth_date trong patients.
db.patients.createIndex({ gender: 1, birth_date: 1 })

// Kiểm tra với truy vấn db.patients.find({ gender: &quot;Male&quot;, birth_date: { $lt: &quot;1980-01-01&quot; } }).
db.patients.find({ gender: "Male", birth_date: { $lt: "1980-01-01" } }).explain("executionStats")

// 5. Tạo chỉ mục trên danh sách bệnh lý:
// Tạo chỉ mục trên trường mảng conditions trong patients để tìm bệnh nhân theo bệnh lý.
db.patients.createIndex({ conditions: 1 })

// Kiểm tra với truy vấn db.patients.find({ conditions: &quot;Diabetes&quot; }).
db.patients.find({ conditions: "Diabetes" }).explain("executionStats")

// 6. Tạo chỉ mục ghép có mảng:
// Tạo chỉ mục ghép trên patient_id và conditions trong patients.
db.patients.createIndex({ patient_id: 1, conditions: 1 })

// Kiểm tra với truy vấn db.patients.find({ patient_id: &quot;pat001&quot;, conditions:&quot;Hypertension&quot; }).
db.patients.find({ patient_id: "pat001", conditions: "Hypertension" }).explain("executionStats")

// 7. Tạo text index cho tên bệnh nhân:
// Tạo text index trên trường name trong patients để hỗ trợ tìm kiếm văn bản.
db.patients.createIndex({ name: "text" })

// Kiểm tra với truy vấn db.patients.find({ $text: { $search: &quot;Nguyen&quot; } }).
db.patients.find({ $text: { $search: "Nguyen" } }).explain("executionStats")
db.patients.createIndex({ name: "text" })

// 8. Tạo wildcard index cho thông tin liên hệ:
// Tạo wildcard index trên trường contact (bao gồm phone, email) trong patients.
db.patients.createIndex(
  { "contact.$**": 1 },
  { name: "idx_patients_contact_wildcard" }
)

// Kiểm tra với truy vấn db.patients.find({ &quot;contact.phone&quot;: &quot;0901234567&quot; }).
db.patients.find({ "contact.phone": "0901234567" }).explain("executionStats")

// 9. Tạo wildcard index chọn lọc:
// Tạo wildcard index chỉ trên name và room.number trong appointments.
db.appointments.createIndex(
  { "$**": 1 },
  {
    name: "idx_appointments_name_room_wildcard",
    wildcardProjection: {
      name: 1,
      "room.number": 1
    }
  }
)

// Kiểm tra với truy vấn db.appointments.find({ &quot;room.number&quot;: &quot;A101&quot; }).
db.appointments.find({ "room.number": "A101" }).explain("executionStats")

// 10. Tạo hashed index cho mã bác sĩ:
// Tạo hashed index trên doctor_id trong appointments để tối ưu hóa truy vấn đẳng thức.
db.appointments.createIndex({ doctor_id: "hashed" })

// Kiểm tra với truy vấn db.appointments.find({ doctor_id: &quot;doc001&quot; }).
db.appointments.find({ doctor_id: "doc001" }).explain("executionStats")

// 11. Xóa chỉ mục cụ thể:
// Xóa chỉ mục gender_index trong patients.
db.patients.dropIndex("gender_index")

// Kiểm tra danh sách chỉ mục sau khi xóa.
db.patients.getIndexes()

// 12. Xóa nhiều chỉ mục:
// Xóa các chỉ mục specialty_index và doctor_id_hashed_index trong doctors và appointments.
// Xóa chỉ mục specialty_index trên collection doctors
db.doctors.dropIndex("specialty_index")

// Xóa chỉ mục doctor_id_hashed_index trên collection appointments
db.appointments.dropIndex("doctor_id_hashed_index")

// 13. So sánh hiệu suất truy vấn:
// Chạy truy vấn db.appointments.find({ status: &quot;Scheduled&quot; }) trước và sau khi tạo chỉ mục trên status.
db.appointments.find({ status: "Scheduled" }).explain("executionStats")

// So sánh thời gian thực thi (executionTimeMillis) và kế hoạch (winningPlan).

