// URL API - menggunakan path relatif
const API_BASE_URL = '/api';

// Data fallback jika API tidak tersedia
const fallbackData = {
    symptoms: [
        {
            id: 1,
            category: "common",
            title: "Demam",
            description: "Suhu tubuh di atas 38°C yang muncul tiba-tiba",
            severity: "ringan",
            icon: "fas fa-thermometer-full"
        },
        {
            id: 2,
            category: "common",
            title: "Batuk Kering",
            description: "Batuk tanpa dahak yang terus-menerus dan sulit dikendalikan",
            severity: "ringan",
            icon: "fas fa-lungs"
        },
        {
            id: 3,
            category: "common",
            title: "Kelelahan",
            description: "Rasa lelah yang tidak biasa dan berlebihan meski sudah beristirahat",
            severity: "ringan",
            icon: "fas fa-tired"
        },
        {
            id: 4,
            category: "common",
            title: "Hilang Indera Perasa/Penciuman",
            description: "Kehilangan kemampuan mengecap atau mencium secara tiba-tiba",
            severity: "ringan",
            icon: "fas fa-smile"
        },
        {
            id: 5,
            category: "serious",
            title: "Sesak Napas",
            description: "Kesulitan bernapas atau napas pendek bahkan saat beristirahat",
            severity: "berat",
            icon: "fas fa-wind"
        },
        {
            id: 6,
            category: "serious",
            title: "Nyeri Dada",
            description: "Tekanan atau rasa sakit yang terus-menerus di dada",
            severity: "berat",
            icon: "fas fa-heartbeat"
        }
    ],
    preventions: [
        {
            id: 1,
            title: "Pakai Masker dengan Benar",
            description: "Selalu gunakan masker yang menutupi hidung dan mulut saat berada di luar rumah atau berinteraksi dengan orang lain.",
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            importance: "sangat tinggi"
        },
        {
            id: 2,
            title: "Cuci Tangan Rutin",
            description: "Cuci tangan dengan sabun dan air mengalir selama minimal 20 detik, terutama setelah dari luar, sebelum makan, dan setelah batuk/bersin.",
            image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            importance: "sangat tinggi"
        },
        {
            id: 3,
            title: "Jaga Jarak Fisik",
            description: "Jaga jarak minimal 1 meter dengan orang lain, hindari kerumunan, tempat ramai, dan ruangan tertutup dengan ventilasi buruk.",
            image: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            importance: "sangat tinggi"
        },
        {
            id: 4,
            title: "Vaksinasi Lengkap",
            description: "Dapatkan vaksin COVID-19 sesuai dengan jadwal yang ditetapkan termasuk dosis booster untuk meningkatkan kekebalan tubuh.",
            image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            importance: "sangat tinggi"
        }
    ],
    stats: {
        globalCases: "676M",
        globalRecovered: "645M",
        globalDeaths: "6.9M",
        globalVaccinated: "5.3B"
    },
    vaccines: [
        {
            name: "Sinovac (CoronaVac)",
            efficacy: "65%"
        },
        {
            name: "AstraZeneca",
            efficacy: "76%"
        },
        {
            name: "Pfizer-BioNTech",
            efficacy: "95%"
        },
        {
            name: "Moderna",
            efficacy: "94%"
        }
    ]
};

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website Chepawpaw Info dimuat');
    
    // Sembunyikan loading screen setelah 1 detik
    setTimeout(hideLoadingScreen, 1000);
    
    // Setup fungsi dasar
    setupMobileMenu();
    setupSmoothScrolling();
    setupForm();
    setupChatbot();
    
    // Coba load data dari API, jika gagal gunakan fallback
    loadDataFromAPI().catch(error => {
        console.warn('API tidak tersedia, menggunakan data fallback:', error);
        useFallbackData();
    });
    
    // Setup chart (selalu menggunakan data statis)
    setupChart();
});

// Fungsi untuk menyembunyikan loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// Fungsi untuk load data dari API
async function loadDataFromAPI() {
    console.log('Memulai pemuatan data dari API...');
    
    try {
        // Test koneksi API dulu
        const testResponse = await fetch(`${API_BASE_URL}/test`);
        if (!testResponse.ok) {
            throw new Error('API test gagal');
        }
        
        const testData = await testResponse.json();
        console.log('API test berhasil:', testData.message);
        
        // Load semua data secara paralel
        const [symptomsResponse, preventionsResponse, statsResponse, vaccinesResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/symptoms`).catch(() => null),
            fetch(`${API_BASE_URL}/preventions`).catch(() => null),
            fetch(`${API_BASE_URL}/stats/global`).catch(() => null),
            fetch(`${API_BASE_URL}/vaccines`).catch(() => null)
        ]);
        
        // Proses data gejala
        if (symptomsResponse && symptomsResponse.ok) {
            const symptoms = await symptomsResponse.json();
            loadSymptomsData(symptoms);
            console.log('Data gejala berhasil dimuat dari API');
        } else {
            throw new Error('Gagal memuat data gejala');
        }
        
        // Proses data pencegahan
        if (preventionsResponse && preventionsResponse.ok) {
            const preventions = await preventionsResponse.json();
            loadPreventionsData(preventions);
            console.log('Data pencegahan berhasil dimuat dari API');
        } else {
            throw new Error('Gagal memuat data pencegahan');
        }
        
        // Proses data statistik
        if (statsResponse && statsResponse.ok) {
            const stats = await statsResponse.json();
            loadStatisticsData(stats);
            console.log('Data statistik berhasil dimuat dari API');
        } else {
            throw new Error('Gagal memuat data statistik');
        }
        
        // Proses data vaksin
        if (vaccinesResponse && vaccinesResponse.ok) {
            const vaccines = await vaccinesResponse.json();
            loadVaccinesData(vaccines);
            console.log('Data vaksin berhasil dimuat dari API');
        }
        
        console.log('Semua data berhasil dimuat dari API');
        showSuccessMessage('Data berhasil dimuat!');
        
    } catch (error) {
        console.error('Error loading data from API:', error);
        throw error; // Lempar error ke fungsi pemanggil
    }
}

// Fungsi untuk menggunakan data fallback
function useFallbackData() {
    console.log('Menggunakan data fallback...');
    
    loadSymptomsData(fallbackData.symptoms);
    loadPreventionsData(fallbackData.preventions);
    loadStatisticsData(fallbackData.stats);
    loadVaccinesData(fallbackData.vaccines);
    
    showInfoMessage('Menggunakan data lokal. Pastikan server berjalan untuk data terbaru.');
}

// Fungsi untuk memuat data gejala
function loadSymptomsData(symptoms) {
    const symptomsContainer = document.getElementById('symptoms-list');
    if (!symptomsContainer) return;
    
    symptomsContainer.innerHTML = '';
    
    symptoms.forEach(symptom => {
        const symptomCard = document.createElement('div');
        symptomCard.className = `symptom-card ${symptom.category}`;
        
        symptomCard.innerHTML = `
            <div class="symptom-icon">
                <i class="${symptom.icon || 'fas fa-stethoscope'}"></i>
            </div>
            <h3>${symptom.title}</h3>
            <p>${symptom.description}</p>
            ${symptom.severity ? `<span class="severity-badge">${symptom.severity}</span>` : ''}
        `;
        
        symptomsContainer.appendChild(symptomCard);
    });
}

// Fungsi untuk memuat data pencegahan
function loadPreventionsData(preventions) {
    const preventionContainer = document.getElementById('prevention-list');
    if (!preventionContainer) return;
    
    preventionContainer.innerHTML = '';
    
    preventions.forEach(prevention => {
        const preventionCard = document.createElement('div');
        preventionCard.className = 'prevention-card';
        
        preventionCard.innerHTML = `
            <div class="prevention-image">
                <img src="${prevention.image}" alt="${prevention.title}" 
                     onerror="this.src='https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
            </div>
            <div class="prevention-content">
                <h3>${prevention.title}</h3>
                <p>${prevention.description}</p>
                ${prevention.importance ? `<div class="importance">${prevention.importance}</div>` : ''}
            </div>
        `;
        
        preventionContainer.appendChild(preventionCard);
    });
}

// Fungsi untuk memuat data statistik
function loadStatisticsData(stats) {
    // Format angka
    function formatNumber(num) {
        if (typeof num === 'string') return num;
        
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1) + 'B';
        } else if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
    
    // Update statistik global
    if (stats.totalCases) {
        document.getElementById('global-cases').textContent = formatNumber(stats.totalCases);
        document.getElementById('hero-global-cases').textContent = formatNumber(stats.totalCases);
    }
    
    if (stats.totalRecovered) {
        document.getElementById('global-recovered').textContent = formatNumber(stats.totalRecovered);
        document.getElementById('hero-global-recovered').textContent = formatNumber(stats.totalRecovered);
    }
    
    if (stats.totalDeaths) {
        document.getElementById('global-deaths').textContent = formatNumber(stats.totalDeaths);
    }
    
    if (stats.totalVaccinated) {
        document.getElementById('global-vaccinated').textContent = formatNumber(stats.totalVaccinated);
    }
    
    // Update timestamp
    if (stats.lastUpdated) {
        const lastUpdated = new Date(stats.lastUpdated).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        document.getElementById('last-updated').textContent = lastUpdated;
    }
}

// Fungsi untuk memuat data vaksin
function loadVaccinesData(vaccines) {
    const vaccineList = document.getElementById('vaccine-list');
    if (!vaccineList) return;
    
    vaccineList.innerHTML = '';
    
    vaccines.forEach(vaccine => {
        const li = document.createElement('li');
        li.textContent = `${vaccine.name} ${vaccine.efficacy ? `(Efektivitas: ${vaccine.efficacy})` : ''}`;
        vaccineList.appendChild(li);
    });
}

// Fungsi untuk setup chart
function setupChart() {
    const ctx = document.getElementById('covidChart');
    if (!ctx) return;
    
    const chartContext = ctx.getContext('2d');
    
    // Data untuk chart
    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
        datasets: [
            {
                label: 'Kasus Baru',
                data: [50000, 45000, 60000, 80000, 120000, 90000, 70000, 50000, 40000, 30000, 20000, 15000],
                borderColor: '#e76f51',
                backgroundColor: 'rgba(231, 111, 81, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            },
            {
                label: 'Sembuh',
                data: [48000, 43000, 58000, 77000, 115000, 86000, 67000, 48000, 38000, 29000, 19000, 14500],
                borderColor: '#2a9d8f',
                backgroundColor: 'rgba(42, 157, 143, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            },
            {
                label: 'Meninggal',
                data: [1000, 900, 1200, 1500, 2000, 1500, 1200, 1000, 800, 600, 400, 300],
                borderColor: '#e63946',
                backgroundColor: 'rgba(230, 57, 70, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }
        ]
    };
    
    // Konfigurasi chart
    const config = {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    };
    
    // Buat chart
    new Chart(chartContext, config);
}

// Fungsi untuk setup form submission
function setupForm() {
    const form = document.getElementById('questionForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const question = document.getElementById('question').value.trim();
        
        if (!name || !email || !question) {
            showErrorMessage('Harap isi semua field');
            return;
        }
        
        // Validasi email sederhana
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showErrorMessage('Format email tidak valid');
            return;
        }
        
        try {
            const response = await fetch(`${API_BASE_URL}/questions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, question })
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const result = await response.json();
            
            if (result.success) {
                showSuccessMessage(`Terima kasih ${name}! Pertanyaan Anda telah diterima. ID Referensi: ${result.referenceId}`);
                form.reset();
            } else {
                showErrorMessage('Maaf, terjadi kesalahan. Silakan coba lagi.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            showSuccessMessage(`Terima kasih ${name}! Pertanyaan Anda telah direkam. (Mode offline)`);
            form.reset();
        }
    });
}

// Fungsi untuk setup mobile menu
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            
            // Ubah ikon menu
            const icon = this.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Tutup menu mobile saat link diklik
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }
}

// Fungsi untuk setup smooth scrolling
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a, .footer-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            
            // Jika link adalah anchor internal
            if (targetId.startsWith('#')) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Update active nav link
                    navLinks.forEach(navLink => navLink.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Smooth scroll ke target
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Fungsi untuk setup chatbot
function setupChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotWidget = document.getElementById('chatbotWidget');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotBody = document.getElementById('chatbotBody');
    
    if (!chatbotButton || !chatbotWidget) return;
    
    // Toggle chatbot widget
    chatbotButton.addEventListener('click', () => {
        chatbotWidget.classList.add('active');
    });
    
    chatbotClose.addEventListener('click', () => {
        chatbotWidget.classList.remove('active');
    });
    
    // Kirim pesan chatbot
    function sendChatbotMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;
        
        // Tambahkan pesan user
        addChatMessage(message, 'user');
        chatbotInput.value = '';
        
        // Generate response bot
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addChatMessage(botResponse, 'bot');
        }, 500);
    }
    
    chatbotSend.addEventListener('click', sendChatbotMessage);
    
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatbotMessage();
        }
    });
    
    // Tambahkan pesan awal
    setTimeout(() => {
        addChatMessage('Saya bisa membantu menjawab pertanyaan tentang gejala, pencegahan, dan informasi COVID-19. Silakan tanyakan apa saja!', 'bot');
    }, 1000);
}

// Fungsi untuk menambahkan pesan ke chat
function addChatMessage(message, sender) {
    const chatbotBody = document.getElementById('chatbotBody');
    if (!chatbotBody) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${sender}`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    chatbotBody.appendChild(messageDiv);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

// Fungsi untuk generate response bot
function generateBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('gejala') || lowerMessage.includes('tanda')) {
        return "Gejala umum COVID-19 meliputi demam, batuk kering, kelelahan, dan hilang indera perasa/penciuman. Gejala serius termasuk sesak napas dan nyeri dada.";
    } else if (lowerMessage.includes('cegah') || lowerMessage.includes('hindari')) {
        return "Pencegahan COVID-19: gunakan masker, cuci tangan rutin, jaga jarak fisik, dan dapatkan vaksinasi lengkap.";
    } else if (lowerMessage.includes('vaksin') || lowerMessage.includes('suntik')) {
        return "Vaksin COVID-19 yang tersedia di Indonesia antara lain: Sinovac, AstraZeneca, Pfizer, dan Moderna. Vaksinasi mengurangi risiko gejala berat.";
    } else if (lowerMessage.includes('kontak') || lowerMessage.includes('hubung')) {
        return "Untuk bantuan COVID-19, hubungi hotline 119 atau kunjungi situs resmi covid19.go.id.";
    } else if (lowerMessage.includes('sembuh') || lowerMessage.includes('isolasi')) {
        return "Isolasi mandiri minimal 10 hari sejak gejala muncul plus 3 hari bebas gejala. Konsultasi dokter untuk penanganan tepat.";
    } else if (lowerMessage.includes('halo') || lowerMessage.includes('hi') || lowerMessage.includes('hai')) {
        return "Halo! Saya Chatbot Chepawpaw Info. Ada yang bisa saya bantu mengenai COVID-19?";
    } else {
        return "Saya memahami Anda bertanya tentang: \"" + message + "\". Untuk informasi lebih detail tentang COVID-19, silakan kunjungi bagian Gejala, Pencegahan, atau Vaksin di website ini.";
    }
}

// Fungsi untuk menampilkan pesan error
function showErrorMessage(message) {
    showMessage(message, 'error');
}

// Fungsi untuk menampilkan pesan sukses
function showSuccessMessage(message) {
    showMessage(message, 'success');
}

// Fungsi untuk menampilkan pesan info
function showInfoMessage(message) {
    showMessage(message, 'info');
}

// Fungsi umum untuk menampilkan pesan
function showMessage(message, type = 'info') {
    // Cari atau buat elemen message
    let messageDiv = document.querySelector('.message-container');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'message-container';
        document.body.appendChild(messageDiv);
    }
    
    // Buat pesan
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.innerHTML = `
        <div class="message-content">
            <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="message-close"><i class="fas fa-times"></i></button>
    `;
    
    // Tambahkan ke container
    messageDiv.appendChild(messageElement);
    
    // Auto remove setelah 5 detik
    setTimeout(() => {
        messageElement.classList.add('fade-out');
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 300);
    }, 5000);
    
    // Close button
    const closeBtn = messageElement.querySelector('.message-close');
    closeBtn.addEventListener('click', () => {
        messageElement.classList.add('fade-out');
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 300);
    });
    
    // Tambahkan style jika belum ada
    if (!document.querySelector('#message-styles')) {
        const style = document.createElement('style');
        style.id = 'message-styles';
        style.textContent = `
            .message-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                max-width: 400px;
            }
            
            .message {
                background: white;
                border-radius: 8px;
                padding: 15px 20px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
                animation: slideInRight 0.3s ease;
                border-left: 4px solid #ddd;
            }
            
            .message.error {
                border-left-color: #e63946;
                background-color: #ffe6e6;
            }
            
            .message.success {
                border-left-color: #2a9d8f;
                background-color: #e6f4f1;
            }
            
            .message.info {
                border-left-color: #3a86ff;
                background-color: #e6f0ff;
            }
            
            .message-content {
                display: flex;
                align-items: center;
                gap: 10px;
                flex: 1;
            }
            
            .message-content i {
                font-size: 18px;
            }
            
            .message.error .message-content i {
                color: #e63946;
            }
            
            .message.success .message-content i {
                color: #2a9d8f;
            }
            
            .message.info .message-content i {
                color: #3a86ff;
            }
            
            .message-close {
                background: none;
                border: none;
                color: #666;
                cursor: pointer;
                padding: 5px;
                margin-left: 10px;
            }
            
            .message.fade-out {
                animation: fadeOut 0.3s ease forwards;
            }
            
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Update statistik secara berkala (setiap 30 detik)
setInterval(async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/stats/global`);
        if (response.ok) {
            const stats = await response.json();
            loadStatisticsData(stats);
        }
    } catch (error) {
        console.log('Tidak dapat memperbarui statistik:', error);
    }
}, 30000);

// Log saat website berhasil dimuat
console.log('Website Chepawpaw Info siap digunakan!');