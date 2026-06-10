const express = require('express');
const mysql = require('mysql2'); // atau 'pg' jika menggunakan PostgreSQL
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); // Mengizinkan frontend mengakses backend

// Koneksi ke Database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Sesuaikan dengan user database Anda
    password: '',      // Sesuaikan dengan password database Anda
    database: 'projectimk'
});

// 1. API UNTUK REGISTER
app.post('/api/register', (req, res) => {
    const { username, email, password, role } = req.body;
    
    // PENTING: Di aplikasi nyata, gunakan library 'bcrypt' untuk hash password!
    const sql = "INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [username, email, password, role], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Username atau Email sudah terdaftar!" });
        }
        res.json({ success: true, message: "Registrasi berhasil disimpan ke database!" });
    });
});

// 2. API UNTUK LOGIN
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    const sql = "SELECT username, password_hash, role FROM users WHERE username = ?";
    
    db.query(sql, [username], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: "Terjadi kesalahan server." });
        
        if (results.length > 0) {
            const user = results[0];
            
            // Mencocokkan password langsung dari database
            if (user.password_hash === password) {
                // Mengirimkan username dan role kembali ke frontend jika sukses
                res.json({ 
                    success: true, 
                    username: user.username, 
                    role: user.role 
                });
            } else {
                res.status(401).json({ success: false, message: "Password salah!" });
            }
        } else {
            res.status(404).json({ success: false, message: "Username tidak ditemukan!" });
        }
    });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));