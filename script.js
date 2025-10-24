// ========================================================== 
//               FUNGSI SISTEM (JANGAN DIUBAH) 
// ========================================================== 

// Ambil elemen-elemen DOM 
const countdownSection = document.getElementById("countdownSection"); 
const inputFormSection = document.getElementById("inputFormSection"); 
const loadingSection = document.getElementById("loadingSection"); 
const verificationCountdownSection = document.getElementById("verificationCountdownSection"); 
const resultLulusSection = document.getElementById("resultLulusSection"); 
const resultGagalSection = document.getElementById("resultGagalSection"); 

const inputNama = document.getElementById("inputNama"); 
const inputSekolah = document.getElementById("inputSekolah"); 

const lulusNama = document.getElementById("lulusNama"); 
const lulusSekolah = document.getElementById("lulusSekolah"); 
const qrCodeImage = document.getElementById("qrCodeImage"); 
const gagalNamaSekolah = document.getElementById("gagalNamaSekolah"); 
const verificationCountdownText = document.getElementById("verificationCountdownText"); 

// -- MODIFIKASI DIMULAI (1) -- 
const mainCard = document.getElementById("mainCard"); // Mengambil elemen kartu utama 
// -- MODIFIKASI SELESAI (1) -- 

// Setel link aset (mengambil data dari data.js) 
document.querySelector('.header img.logo-title').src = linkLogoTitle; 
document.querySelector('.countdown-item img').src = linkClockIcon; 
document.querySelectorAll('.star-icon').forEach(img => img.src = linkStarIcon); 
qrCodeImage.src = linkQrWA; 
document.querySelector('.gform-box a').href = linkGoogleForm; 

// Fungsi untuk menampilkan/menyembunyikan section 
function showSection(sectionToShow) { 
    const sections = [countdownSection, inputFormSection, loadingSection, verificationCountdownSection, resultLulusSection, resultGagalSection]; 
    sections.forEach(section => { 
        if (section === sectionToShow) { 
            section.style.display = "block"; 
        } else { 
            section.style.display = "none"; 
        } 
    }); 
} 

function showInputForm() { 
    // Hanya jalankan cek waktu jika BUKAN mode developer 
    if (new Date() < tanggalPengumuman && !DEV_MODE) { // Mengambil data dari config.js 
         alert("Pengumuman belum dibuka. Silakan tunggu hingga " + tanggalPengumuman.toLocaleString('id-ID', { 
            day: 'numeric', month: 'long', year: 'numeric', 
            hour: '2-digit', minute: '2-digit', second: '2-digit' 
        })); 
        return; 
    } 
    showSection(inputFormSection); 
} 

// -- MODIFIKASI DIMULAI (2) -- 
function cekKelulusan() { 
    let namaInput = inputNama.value.trim().toUpperCase(); 
    let sekolahInput = inputSekolah.value.trim(); // Sekolah tidak perlu di-uppercase 

    if (namaInput === "" || sekolahInput === "") { 
        alert("Nama dan Asal Sekolah tidak boleh kosong."); 
        return; 
    } 

    showSection(loadingSection); 

    setTimeout(() => { 
        const isLulus = dataPesertaLulus.hasOwnProperty(namaInput);

        showSection(verificationCountdownSection); 
        let countdown = 10; 
        verificationCountdownText.innerText = countdown; 

        const countdownInterval = setInterval(() => { 
            countdown--; 
            verificationCountdownText.innerText = countdown; 
            if (countdown <= 0) { 
                clearInterval(countdownInterval); 
                if (isLulus) { 
                    // --- LULUS --- 
                    mainCard.classList.remove("card-gagal"); // Pastikan kartu HIJAU 
                    lulusNama.innerText = namaInput; 
                    lulusSekolah.innerText = dataPesertaLulus[namaInput]; 
                    showSection(resultLulusSection); 
                } else { 
                    // --- GAGAL --- 
                    mainCard.classList.add("card-gagal"); // Ubah kartu jadi MERAH 
                    gagalNamaSekolah.innerText = `Nama: ${namaInput}\nSekolah: ${sekolahInput}`; 
                    showSection(resultGagalSection); 
                } 
            } 
        }, 1000); 
    }, 1500); // Simulasi loading 1.5 detik 
} 
// -- MODIFIKASI SELESAI (2) -- 


// -- MODIFIKASI DIMULAI (3) -- 
function resetToCountdown() { 
    inputNama.value = ""; 
    inputSekolah.value = ""; 
    showSection(countdownSection); 
    
    mainCard.classList.remove("card-gagal"); // Kembalikan kartu ke warna HIJAU 
} 
// -- MODIFIKASI SELESAI (3) -- 
