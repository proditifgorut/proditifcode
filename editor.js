// Jalankan kode saat halaman dimuat
window.onload = function() {
    runCode();
};

// Function untuk menjalankan kode
function runCode() {
    const code = document.getElementById('code-editor').value;
    const outputFrame = document.getElementById('output-frame');
    
    // Buat dokumen baru di iframe
    const iframeDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(code);
    iframeDoc.close();
}

// Function untuk menghapus kode
function clearCode() {
    if (confirm('Apakah Anda yakin ingin menghapus semua kode?')) {
        document.getElementById('code-editor').value = '';
        document.getElementById('output-frame').src = 'about:blank';
    }
}

// Function untuk memuat contoh kode
function loadExample() {
    const examples = [
        {
            name: "Form Login",
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Form Login</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
        }
        .login-box {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            width: 300px;
        }
        h2 {
            text-align: center;
            color: #333;
        }
        input {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #ddd;
            border-radius: 5px;
            box-sizing: border-box;
        }
        button {
            width: 100%;
            padding: 12px;
            background: #04AA6D;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
        }
        button:hover {
            background: #059862;
        }
    </style>
</head>
<body>
    <div class="login-box">
        <h2>Login</h2>
        <form onsubmit="handleLogin(event)">
            <input type="text" placeholder="Username" required>
            <input type="password" placeholder="Password" required>
            <button type="submit">Masuk</button>
        </form>
    </div>
    <script>
        function handleLogin(e) {
            e.preventDefault();
            alert('Login berhasil!');
        }
    </script>
</body>
</html>`
        },
        {
            name: "Card Profile",
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Profile Card</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: #f0f0f0;
            margin: 0;
        }
        .card {
            background: white;
            border-radius: 15px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
            overflow: hidden;
            width: 300px;
        }
        .card-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            height: 150px;
        }
        .avatar {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: white;
            margin: -50px auto 0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            border: 5px solid white;
        }
        .card-body {
            padding: 20px;
            text-align: center;
        }
        h2 {
            margin: 10px 0;
            color: #333;
        }
        p {
            color: #666;
            margin: 5px 0;
        }
        .btn {
            background: #04AA6D;
            color: white;
            padding: 10px 30px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            margin-top: 15px;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="card-header"></div>
        <div class="avatar">👤</div>
        <div class="card-body">
            <h2>John Doe</h2>
            <p>Web Developer</p>
            <p>📧 john@example.com</p>
            <button class="btn" onclick="alert('Profil diklik!')">Lihat Profil</button>
        </div>
    </div>
</body>
</html>`
        },
        {
            name: "Counter App",
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Counter App</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: #282c34;
            margin: 0;
        }
        .counter {
            background: white;
            padding: 40px;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        }
        h1 {
            color: #333;
            margin-bottom: 30px;
        }
        #count {
            font-size: 72px;
            font-weight: bold;
            color: #04AA6D;
            margin: 20px 0;
        }
        button {
            padding: 15px 30px;
            margin: 10px;
            font-size: 18px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: transform 0.2s;
        }
        button:hover {
            transform: scale(1.05);
        }
        .btn-increment {
            background: #04AA6D;
            color: white;
        }
        .btn-decrement {
            background: #f44336;
            color: white;
        }
        .btn-reset {
            background: #666;
            color: white;
        }
    </style>
</head>
<body>
    <div class="counter">
        <h1>Counter App</h1>
        <div id="count">0</div>
        <button class="btn-increment" onclick="increment()">+ Tambah</button>
        <button class="btn-decrement" onclick="decrement()">- Kurang</button>
        <button class="btn-reset" onclick="reset()">Reset</button>
    </div>
    <script>
        let count = 0;
        
        function updateDisplay() {
            document.getElementById('count').textContent = count;
        }
        
        function increment() {
            count++;
            updateDisplay();
        }
        
        function decrement() {
            count--;
            updateDisplay();
        }
        
        function reset() {
            count = 0;
            updateDisplay();
        }
    </script>
</body>
</html>`
        }
    ];
    
    // Tampilkan pilihan contoh
    let choice = prompt(
        "Pilih contoh:\n" +
        "1. Form Login\n" +
        "2. Card Profile\n" +
        "3. Counter App\n\n" +
        "Masukkan nomor (1-3):"
    );
    
    if (choice >= 1 && choice <= 3) {
        document.getElementById('code-editor').value = examples[choice - 1].code;
        runCode();
    }
}

// Auto-run saat mengetik (dengan delay)
let typingTimer;
const doneTypingInterval = 1000; // 1 detik

document.getElementById('code-editor').addEventListener('keyup', function() {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(runCode, doneTypingInterval);
});

document.getElementById('code-editor').addEventListener('keydown', function() {
    clearTimeout(typingTimer);
});
