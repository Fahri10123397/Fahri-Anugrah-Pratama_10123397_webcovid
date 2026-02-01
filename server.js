const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.static(__dirname));
app.use(express.json());

// Baca data dari file JSON
let covidData = {};
try {
    const dataPath = path.join(__dirname, 'data.json');
    covidData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    console.log('Data JSON berhasil dimuat');
} catch (error) {
    console.error('Error loading data.json:', error);
    covidData = require('./data.json');
}

// Route utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route untuk file statis
app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'), { headers: { 'Content-Type': 'text/css' } });
});

app.get('/script.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'script.js'), { headers: { 'Content-Type': 'application/javascript' } });
});

// Route untuk semua data
app.get('/api/data', (req, res) => {
    res.json(covidData);
});

// Route untuk data statistik global
app.get('/api/stats/global', (req, res) => {
    res.json(covidData.globalStats || {});
});

// Route untuk data statistik Indonesia
app.get('/api/stats/indonesia', (req, res) => {
    res.json(covidData.indonesiaStats || {});
});

// Route untuk data gejala
app.get('/api/symptoms', (req, res) => {
    res.json(covidData.symptoms || []);
});

// Route untuk data pencegahan
app.get('/api/preventions', (req, res) => {
    res.json(covidData.preventions || []);
});

// Route untuk data vaksin
app.get('/api/vaccines', (req, res) => {
    res.json(covidData.vaccines || []);
});

// Route untuk data rumah sakit
app.get('/api/hospitals', (req, res) => {
    res.json(covidData.hospitals || []);
});

// Route untuk menerima pertanyaan
app.post('/api/questions', (req, res) => {
    const { name, email, question } = req.body;
    
    // Validasi input
    if (!name || !email || !question) {
        return res.status(400).json({
            success: false,
            message: "Semua field harus diisi"
        });
    }
    
    // Simpan pertanyaan ke file log
    const logPath = path.join(__dirname, 'questions.log');
    const logEntry = {
        timestamp: new Date().toISOString(),
        name,
        email,
        question
    };
    
    try {
        fs.appendFileSync(logPath, JSON.stringify(logEntry) + '\n', 'utf8');
        
        res.json({
            success: true,
            message: "Pertanyaan Anda telah diterima. Kami akan menghubungi Anda segera.",
            referenceId: `CHP-${Date.now()}`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan saat menyimpan pertanyaan"
        });
    }
});

// Route untuk test koneksi
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: "Server Chepawpaw Info berjalan dengan baik",
        timestamp: new Date().toISOString(),
        endpoints: [
            '/api/data',
            '/api/stats/global',
            '/api/stats/indonesia',
            '/api/symptoms',
            '/api/preventions',
            '/api/vaccines',
            '/api/hospitals',
            '/api/questions (POST)'
        ]
    });
});

// Route fallback untuk 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint tidak ditemukan"
    });
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`🚀 Chepawpaw Info Server`);
    console.log(`📡 Berjalan di http://localhost:${PORT}`);
    console.log(`⏰ Waktu mulai: ${new Date().toLocaleString()}`);
    console.log(`========================================`);
    console.log(`📊 API Endpoints tersedia:`);
    console.log(`   • GET  /api/test         - Test koneksi`);
    console.log(`   • GET  /api/data         - Semua data`);
    console.log(`   • GET  /api/stats/global - Statistik global`);
    console.log(`   • GET  /api/symptoms     - Data gejala`);
    console.log(`   • GET  /api/preventions  - Data pencegahan`);
    console.log(`   • POST /api/questions    - Kirim pertanyaan`);
    console.log(`========================================`);
});