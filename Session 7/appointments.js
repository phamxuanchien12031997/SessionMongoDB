db.appointments.insertMany([
  {
    _id: "APT001",
    patient_id: "PAT001",
    doctor_id: "DOC001",
    appointment_date: ISODate("2026-12-05T08:30:00Z"),
    status: "Scheduled",
    clinic: {
      name: "Phòng khám Tim mạch Trung tâm",
      room: "P.201",
      address: "123 Giải Phóng, Hà Nội"
    }
  },
  {
    _id: "APT002",
    patient_id: "PAT002",
    doctor_id: "DOC003",
    appointment_date: ISODate("2026-12-06T10:00:00Z"),
    status: "Completed",
    clinic: {
      name: "Phòng khám Hô hấp",
      room: "P.105",
      address: "456 Nguyễn Trãi, Hà Nội"
    }
  },
  {
    _id: "APT003",
    patient_id: "PAT001",
    doctor_id: "DOC002",
    appointment_date: ISODate("2026-12-10T14:00:00Z"),
    status: "Pending",
    clinic: {
      name: "Phòng khám Nội tiết",
      room: "P.302",
      address: "123 Giải Phóng, Hà Nội"
    }
  },
  {
    _id: "APT004",
    patient_id: "PAT004",
    doctor_id: "DOC004",
    appointment_date: ISODate("2026-12-12T09:15:00Z"),
    status: "Cancelled",
    clinic: {
      name: "Phòng khám Tai mũi họng",
      room: "P.401",
      address: "789 Láng Hạ, Hà Nội"
    }
  }
])

db.appointments.insertMany([
  {
    _id: "app001",
    patient_id: "pat001",
    doctor_id: "doc001",
    appointment_date: ISODate("2025-08-01T10:00:00Z"),
    status: "Scheduled",
    room: {
      number: "A101",
      floor: 1
    }
  },
  {
    _id: "app002",
    patient_id: "pat002",
    doctor_id: "doc002",
    appointment_date: ISODate("2025-08-02T14:00:00Z"),
    status: "Completed",
    room: {
      number: "B203",
      floor: 2
    }
  },
  {
    _id: "app003",
    patient_id: "pat003",
    doctor_id: "doc001",
    appointment_date: ISODate("2025-08-03T09:00:00Z"),
    status: "Scheduled",
    room: {
      number: "A102",
      floor: 1
    }
  }
])