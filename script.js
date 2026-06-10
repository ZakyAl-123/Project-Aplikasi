const registerBox = document.getElementById('register-box');
const loginBox = document.getElementById('login-box');
const dashboardBox = document.getElementById('dashboard-box');
const API_URL = "http://localhost:3000/api"; // Alamat server backend

function switchForm(type) {
    if (type === 'login') {
        registerBox.classList.add('hidden');
        loginBox.classList.remove('hidden');
    } else {
        loginBox.classList.add('hidden');
        registerBox.classList.remove('hidden');
    }
}

// 1. PROSES REGISTER (Kirim ke Database lewat API)
document.getElementById('register-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;

    try {
        // Mengirim data ke backend menggunakan metode POST
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password, role })
        });

        const data = await response.json();

        if (data.success) {
            alert(data.message);
            document.getElementById('register-form').reset();
            switchForm('login');
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert("Gagal terhubung ke server backend.");
    }
});

// 2. PROSES LOGIN (Validasi dari Database)
document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
            alert('Login Berhasil!');
            // Menjalankan fungsi dashboard dengan data asli dari database
            masukKeDashboard(data.username, data.role);
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert("Gagal terhubung ke server backend.");
    }
});

function masukKeDashboard(username, role) {
    // 1. Simpan data user & role sementara ke localStorage agar bisa dibaca di file dashboard.html
    localStorage.setItem("loggedInUser", username);
    localStorage.setItem("loggedInRole", role);

    // 2. Alihkan halaman browser ke file dashboard.html
    window.location.href = "dashboard.html";
}

function logout() {
    document.getElementById('login-form').reset();
    dashboardBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
}