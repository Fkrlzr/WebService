# RESTful API Web Service - Products CRUD

Web service RESTful API dengan operasi CRUD (Create, Read, Update, Delete) pada tabel products menggunakan Express.js dan SQLite.

## 📋 Deskripsi

Proyek ini merupakan implementasi web service dengan RESTful API yang memiliki fitur:

- ✅ Operasi CRUD lengkap (Create, Read, Update, Delete)
- ✅ Database SQLite dengan tabel products
- ✅ API Testing menggunakan Postman/Newman
- ✅ Validasi input data
- ✅ Error handling yang komprehensif
- ✅ Sample data untuk testing

## 🛠️ Teknologi yang Digunakan

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **Postman/Newman** - API Testing
- **Body-parser** - Parse request body
- **CORS** - Cross-Origin Resource Sharing

## 📁 Struktur Database

### Tabel: products

| Field       | Type     | Description                  |
| ----------- | -------- | ---------------------------- |
| id          | INTEGER  | Primary key (auto increment) |
| name        | TEXT     | Nama produk (required)       |
| description | TEXT     | Deskripsi produk             |
| price       | REAL     | Harga produk (required)      |
| stock       | INTEGER  | Jumlah stok (required)       |
| category    | TEXT     | Kategori produk              |
| created_at  | DATETIME | Timestamp pembuatan          |
| updated_at  | DATETIME | Timestamp update terakhir    |

## 🚀 Cara Instalasi

### 1. Install Dependencies

```powershell
npm install
```

### 2. Jalankan Web Service

```powershell
npm start
```

Atau untuk development mode dengan auto-reload:

```powershell
npm run dev
```

Server akan berjalan di: `http://localhost:3000`

## 📡 API Endpoints

### 1. Get All Products

```
GET /api/products
```

Mengambil semua data products.

**Response:**

```json
{
  "message": "success",
  "data": [...],
  "count": 5
}
```

### 2. Get Product by ID

```
GET /api/products/:id
```

Mengambil data product berdasarkan ID.

**Response:**

```json
{
  "message": "success",
  "data": {
    "id": 1,
    "name": "Laptop Gaming",
    "description": "High performance gaming laptop",
    "price": 15000000,
    "stock": 10,
    "category": "Electronics"
  }
}
```

### 3. Create New Product

```
POST /api/products
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 100000,
  "stock": 50,
  "category": "Category Name"
}
```

**Response:**

```json
{
  "message": "Product created successfully",
  "data": {
    "id": 6,
    "name": "Product Name",
    "price": 100000,
    "stock": 50
  }
}
```

### 4. Update Product

```
PUT /api/products/:id
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Updated Product Name",
  "description": "Updated description",
  "price": 150000,
  "stock": 30,
  "category": "Updated Category"
}
```

**Response:**

```json
{
  "message": "Product updated successfully",
  "data": {...}
}
```

### 5. Delete Product

```
DELETE /api/products/:id
```

**Response:**

```json
{
  "message": "Product deleted successfully",
  "data": {...}
}
```

## 🧪 Testing API

### Menggunakan Postman

1. Import file `postman_collection.json` ke Postman
2. Import file `postman_environment.json` sebagai environment
3. Pastikan server sudah berjalan di `http://localhost:3000`
4. Jalankan collection secara manual atau gunakan Collection Runner

### Menggunakan Newman (Command Line)

1. Install Newman secara global (jika belum):

```powershell
npm install -g newman
```

2. Jalankan test dari command line:

```powershell
npm test
```

Atau manual dengan newman:

```powershell
newman run postman_collection.json -e postman_environment.json
```

### Test Cases yang Tersedia

✅ **Get All Products** - Test mengambil semua data

- Status code 200
- Response memiliki struktur yang benar
- Data berupa array
- Response time < 500ms

✅ **Get Product by ID** - Test mengambil data berdasarkan ID

- Status code 200
- Response memiliki data product
- Product memiliki field yang required

✅ **Create New Product** - Test membuat product baru

- Status code 201
- Product berhasil dibuat
- Data sesuai dengan input

✅ **Update Product** - Test update product

- Status code 200
- Product berhasil diupdate
- Data terupdate dengan benar

✅ **Delete Product** - Test hapus product

- Status code 200
- Product berhasil dihapus

✅ **Error Handling** - Test validasi dan error

- 404 untuk product tidak ditemukan
- 400 untuk validasi error

## 📊 Sample Data

Database akan otomatis terisi dengan sample data saat pertama kali dijalankan:

1. Laptop Gaming - Rp 15.000.000
2. Mouse Wireless - Rp 250.000
3. Mechanical Keyboard - Rp 800.000
4. Monitor 27 inch - Rp 3.500.000
5. Webcam HD - Rp 500.000

## 🔍 Fitur Tambahan

- **Logging**: Setiap request akan dicatat di console
- **CORS**: Mendukung cross-origin requests
- **Error Handling**: Comprehensive error handling untuk semua endpoint
- **Input Validation**: Validasi input untuk create dan update operations
- **Auto-increment ID**: ID product otomatis bertambah
- **Timestamps**: Automatic created_at dan updated_at

## 📝 Catatan

- Database menggunakan SQLite file-based (`database.db`)
- Server default berjalan di port 3000
- Semua endpoint menggunakan JSON format
- API mengikuti standar RESTful convention

## 🎓 Tugas Automation Testing

Proyek ini dibuat untuk memenuhi tugas Automation Testing dengan requirements:

- ✅ RESTful API Web Service
- ✅ Minimal 1 tabel dengan operasi CRUD
- ✅ API Testing menggunakan Postman/Newman
- ✅ Dokumentasi lengkap

## 👨‍💻 Author

Dibuat untuk tugas Automation Testing - Semester 5

---

**Happy Testing! 🚀**
