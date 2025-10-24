// ==========================================================
//               LOGIKA COUNTDOWN (JANGAN DIUBAH)
// ==========================================================

document.addEventListener('DOMContentLoaded', (event) => {
    showSection(countdownSection);
    const countdownDays = document.getElementById("countdownDays");
    const countdownHours = document.getElementById("countdownHours");
    const countdownMinutes = document.getElementById("countdownMinutes");
    const countdownSeconds = document.getElementById("countdownSeconds");
    const btnCekPengumuman = document.querySelector('.btn-cek-pengumuman');

    let countdownInterval;

    function updateCountdown() {
        const now = new Date();
        const distance = tanggalPengumuman - now;

        if (distance < 0 || DEV_MODE) {
            // Waktu pengumuman telah tiba atau DEV_MODE aktif
            countdownDays.innerText = '0';
            countdownHours.innerText = '0';
            countdownMinutes.innerText = '0';
            countdownSeconds.innerText = '0';
            if (btnCekPengumuman) {
                btnCekPengumuman.style.display = 'inline-flex';
            }
            clearInterval(countdownInterval);
        } else {
            // Waktu pengumuman belum tiba
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdownDays.innerText = days.toString();
            countdownHours.innerText = hours.toString().padStart(2, '0');
            countdownMinutes.innerText = minutes.toString().padStart(2, '0');
            countdownSeconds.innerText = seconds.toString().padStart(2, '0');
            
            if (btnCekPengumuman) {
                btnCekPengumuman.style.display = 'none';
            }
        }
    }

    // Inisialisasi countdown
    countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Panggil sekali di awal
});