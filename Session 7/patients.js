db.patients.insertMany([
  {
    _id: "PAT001",
    name: "Nguyễn Văn An",
    date_of_birth: ISODate("1985-04-12T00:00:00Z"),
    gender: "Nam",
    conditions: ["Tăng huyết áp", "Đái tháo đường tuýp 2"]
  },
  {
    _id: "PAT002",
    name: "Trần Thị Bình",
    date_of_birth: ISODate("1992-09-23T00:00:00Z"),
    gender: "Nữ",
    conditions: ["Hen suyễn"]
  },
  {
    _id: "PAT003",
    name: "Lê Minh Cường",
    date_of_birth: ISODate("1978-01-05T00:00:00Z"),
    gender: "Nam",
    conditions: []
  },
  {
    _id: "PAT004",
    name: "Phạm Thu Dung",
    date_of_birth: ISODate("2001-11-18T00:00:00Z"),
    gender: "Nữ",
    conditions: ["Viêm mũi dị ứng", "Rối loạn giấc ngủ"]
  }
])

db.patients.insertMany([
  {
    _id: "pat001",
    name: "Nguyen Van An",
    birth_date: ISODate("1990-05-15T00:00:00Z"),
    gender: "Male",
    conditions: ["Hypertension", "Diabetes"],
    contact: {
      phone: "0901234567",
      email: "an@example.com"
    }
  },
  {
    _id: "pat002",
    name: "Tran Thi Binh",
    birth_date: ISODate("1985-08-22T00:00:00Z"),
    gender: "Female",
    conditions: ["Asthma"],
    contact: {
      phone: "0912345678",
      email: "binh@example.com"
    }
  },
  {
    _id: "pat003",
    name: "Le Van Cuong",
    birth_date: ISODate("1975-03-10T00:00:00Z"),
    gender: "Male",
    conditions: ["Diabetes", "Heart Disease"],
    contact: {
      phone: "0923456789",
      email: "cuong@example.com"
    }
  }
])