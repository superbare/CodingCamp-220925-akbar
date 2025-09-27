// Fungsi untuk meminta dan menampilkan nama pengguna setiap kali halaman dimuat
function askAndSetUserName() {
    // Selalu minta pengguna untuk memasukkan nama
    let name = prompt("Selamat datang! Silakan masukkan nama Anda:", "");
    
    // Jika pengguna memasukkan nama, gunakan nama tersebut.
    // Jika pengguna mengklik "Cancel" atau membiarkannya kosong, gunakan "Guest" sebagai nama default.
    if (name && name.trim() !== "") {
        document.getElementById("welcome-message").innerHTML = `Hi ${name}, Welcome!`;
    } else {
        document.getElementById("welcome-message").innerHTML = `Hi Guest, Welcome!`;
    }
}

// Menjalankan fungsi saat halaman dimuat
window.onload = askAndSetUserName;

// Fungsi untuk validasi form (tidak ada perubahan di sini)
function validateForm() {
    const fullName = document.getElementById("full-name").value;
    const birthDate = document.getElementById("birth-date").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const messages = document.getElementById("messages").value;

    if (fullName.trim() === "" || birthDate.trim() === "" || gender === null || messages.trim() === "") {
        alert("Harap isi semua kolom!");
        return false;
    }

    document.getElementById("current-time").innerText = new Date().toLocaleString();
    document.getElementById("output-name").innerText = fullName;
    document.getElementById("output-birthdate").innerText = birthDate;
    document.getElementById("output-gender").innerText = gender.value;
    document.getElementById("output-messages").innerText = messages;
    
    document.getElementById("message-form").reset();

    return false; 
}