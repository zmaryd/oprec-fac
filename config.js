// =================================================================
// PENGATURAN ADMIN (Ubah nilai di bawah ini sesuai kebutuhan)
// =================================================================

// Atur tanggal dan waktu pengumuman
// Format: new Date(TAHUN, BULAN - 1, TANGGAL, JAM, MENIT, DETIK)
// Contoh: 24 Oktober 2025, pukul 15:00:00
const tanggalPengumuman = new Date(2025, 9, 24, 15, 0, 0); // Bulan 9 adalah Oktober (dimulai dari 0)

// Mode Developer:
// - true: Tombol "Cek Pengumuman" akan selalu muncul, mengabaikan waktu countdown.
// - false: Tombol "Cek Pengumuman" akan muncul setelah waktu countdown selesai.
const DEV_MODE = true;