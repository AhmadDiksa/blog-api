# CRUD Blog API

Sebuah RESTful API sederhana untuk mengelola postingan blog dengan operasi CRUD lengkap. Dibangun menggunakan Node.js, Express.js, dan MongoDB dengan Mongoose ODM.

## 🚀 Fitur

- ✅ Membuat postingan baru (Create)
- ✅ Menampilkan semua postingan (Read)
- ✅ Menampilkan postingan spesifik berdasarkan ID (Read)
- ✅ Memperbarui postingan yang sudah ada (Update)
- ✅ Menghapus postingan (Delete)
- ✅ Validasi data input
- ✅ Timestamps otomatis (createdAt, updatedAt)
- ✅ Koneksi ke MongoDB Atlas

## 📋 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/posts` | Mendapatkan semua postingan |
| GET | `/posts/:id` | Mendapatkan postingan spesifik berdasarkan ID |
| POST | `/posts` | Membuat postingan baru |
| PUT | `/posts/:id` | Memperbarui postingan yang sudah ada |
| DELETE | `/posts/:id` | Menghapus postingan |

## 🛠️ Teknologi yang Digunakan

- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **MongoDB** - Database NoSQL
- **Mongoose** - ODM untuk MongoDB
- **dotenv** - Mengelola variabel lingkungan

## 📦 Instalasi dan Setup

1. **Clone repository** (jika menggunakan Git)
   ```bash
   git clone <repository-url>
   cd blog-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   - Buat file `.env` di root directory
   - Tambahkan konfigurasi berikut:
     ```
     PORT=3000
     MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-db?retryWrites=true&w=majority
     ```

4. **Jalankan aplikasi**
   - Development mode (dengan hot reload):
     ```bash
     npm run dev
     ```
   - Production mode:
     ```bash
     npm start
     ```

## 🔧 Konfigurasi Environment Variables

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| `PORT` | Port yang digunakan oleh server | `3000` |
| `MONGO_URI` | Connection string MongoDB Atlas | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |

## 📊 Struktur Data Post

```javascript
{
  "_id": "ObjectId",
  "title": "String (required)",
  "content": "String (required)",
  "author": "String (default: 'Anonymous')",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## 🎯 Contoh Penggunaan API

### 1. Mendapatkan Semua Postingan
**GET** `/posts`
```bash
curl http://localhost:3000/posts
```

### 2. Mendapatkan Postingan Spesifik
**GET** `/posts/:id`
```bash
curl http://localhost:3000/posts/1234567890abcdef
```

### 3. Membuat Postingan Baru
**POST** `/posts`
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Judul Postingan",
    "content": "Konten postingan yang lengkap...",
    "author": "Nama Penulis"
  }'
```

### 4. Memperbarui Postingan
**PUT** `/posts/:id`
```bash
curl -X PUT http://localhost:3000/posts/1234567890abcdef \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Judul yang Diupdate",
    "content": "Konten yang diperbarui..."
  }'
```

### 5. Menghapus Postingan
**DELETE** `/posts/:id`
```bash
curl -X DELETE http://localhost:3000/posts/1234567890abcdef
```

## 📁 Struktur Project

```
blog-api/
├── models/
│   └── postModel.js      # Schema dan model MongoDB
├── .env                  # File environment variables
├── .gitignore           # File ignore untuk Git
├── app.js               # File utama aplikasi
├── package.json         # Dependencies dan scripts
└── README.md            # Dokumentasi ini
```

## 🚀 Menjalankan Server

Setelah setup selesai, server akan berjalan di:
```
http://localhost:3000
```

## 📝 Status Code yang Digunakan

- `200` - OK (Request berhasil)
- `201` - Created (Resource berhasil dibuat)
- `400` - Bad Request (Data input tidak valid)
- `404` - Not Found (Resource tidak ditemukan)
- `500` - Internal Server Error (Error server)

## 🤝 Berkontribusi

1. Fork project
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 Lisensi

Distributed under the ISC License. See `LICENSE` untuk informasi lebih lanjut.

## 👨‍💻 Pengembangan

Untuk development, disarankan menggunakan:
```bash
npm run dev
```

Server akan restart otomatis saat ada perubahan file.

---

Dibuat dengan ❤️ menggunakan Node.js dan Express.js
