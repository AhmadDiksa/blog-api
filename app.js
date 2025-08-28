// Mengimpor modul-modul yang diperlukan
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Mengimpor model Post yang telah kita buat
import Post from './models/postModel.js';

// Memuat variabel lingkungan dari file .env
dotenv.config();

// Inisialisasi aplikasi express
const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
// Middleware untuk mem-parsing body request dalam format JSON
// Ini memungkinkan kita untuk mengakses data yang dikirim di body (req.body)
app.use(express.json());

// --- Koneksi ke Database MongoDB Atlas ---
mongoose.connect(process.env.MONGO_URI, {
    // Opsi ini tidak lagi wajib di Mongoose v6+, tapi tidak apa-apa jika tetap ada
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('Berhasil terhubung ke MongoDB Atlas'))
.catch((error) => console.error('Koneksi MongoDB gagal:', error.message));

// --- ROUTES API UNTUK POSTS ---

/**
 * @method GET
 * @description Mendapatkan semua data post dari database
 * @route /posts
 */
app.get('/posts', async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts); // 200 = OK
    } catch (error) {
        res.status(500).json({ message: error.message }); // 500 = Internal Server Error
    }
});

/**
 * @method GET
 * @description Mendapatkan satu data post spesifik berdasarkan ID
 * @route /posts/:id
 */
app.get('/posts/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            // Jika post dengan ID tersebut tidak ditemukan
            return res.status(404).json({ message: 'Post tidak ditemukan' }); // 404 = Not Found
        }
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @method POST
 * @description Membuat sebuah post baru
 * @route /posts
 */
app.post('/posts', async (req, res) => {
    try {
        // Membuat instance baru dari model Post
        const newPost = new Post({
            title: req.body.title,
            content: req.body.content,
            author: req.body.author,
        });

        // Menyimpan post baru ke database
        const savedPost = await newPost.save();
        res.status(201).json(savedPost); // 201 = Created
    } catch (error) {
        // Jika ada error validasi dari model (misal: field yang required kosong)
        res.status(400).json({ message: error.message }); // 400 = Bad Request
    }
});

/**
 * @method PUT
 * @description Memperbarui post yang sudah ada berdasarkan ID
 * @route /posts/:id
 */
app.put('/posts/:id', async (req, res) => {
    try {
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id, // ID post yang akan diupdate
            req.body,      // Data baru dari body request
            { new: true }  // Opsi ini memastikan method mengembalikan dokumen yang sudah diperbarui
        );

        if (!updatedPost) {
            return res.status(404).json({ message: 'Post tidak ditemukan' });
        }
        res.status(200).json(updatedPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @method DELETE
 * @description Menghapus post berdasarkan ID
 * @route /posts/:id
 */
app.delete('/posts/:id', async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);

        if (!deletedPost) {
            return res.status(404).json({ message: 'Post tidak ditemukan' });
        }
        res.status(200).json({ message: 'Post berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// --- Menjalankan Server ---
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});