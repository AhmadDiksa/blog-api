import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true, // Judul wajib diisi
        trim: true,     // Menghapus spasi di awal dan akhir
    },
    content: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        default: 'Anonymous', // Nilai default jika tidak diisi
    },
}, {
    timestamps: true, // Secara otomatis menambahkan field createdAt dan updatedAt
});

const Post = mongoose.model('Post', postSchema);

export default Post;