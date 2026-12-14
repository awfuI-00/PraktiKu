// 1. Bayangan Halus pada Navbar Fixed Saat Halaman Di-scroll
const topbarEl = document.querySelector(".spotify-topbar");
if (topbarEl) {
    window.addEventListener("scroll", () => {
        topbarEl.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });
}

// 2. Kontrol Mode Dark / Light (Tersimpan di localStorage antar halaman)
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const themeCurrentBadge = document.getElementById("themeCurrentBadge");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("praktiku-theme", theme);

    if (themeIcon && themeLabel && themeCurrentBadge) {
        if (theme === "light") {
            themeIcon.className = "bi bi-moon-stars-fill text-forest";
            themeLabel.textContent = "Mode Gelap";
            themeCurrentBadge.textContent = "Light";
        } else {
            themeIcon.className = "bi bi-sun-fill text-warning";
            themeLabel.textContent = "Mode Terang";
            themeCurrentBadge.textContent = "Dark";
        }
    }
}

const savedTheme = localStorage.getItem("praktiku-theme") || "dark";
applyTheme(savedTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-bs-theme");
        applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
}

// 3. Kontrol Side Fragment Drawer
const menuToggleBtn = document.getElementById("spotifyMenuToggle");
const spotifyDrawer = document.getElementById("spotifyDrawer");
const spotifyBackdrop = document.getElementById("spotifyBackdrop");
const navCloseTriggers = document.querySelectorAll(".nav-close-trigger");

function setDrawerState(open) {
    if (!menuToggleBtn || !spotifyDrawer) return;
    menuToggleBtn.classList.toggle("is-active", open);
    menuToggleBtn.setAttribute("aria-expanded", String(open));
    spotifyDrawer.classList.toggle("is-open", open);
    spotifyDrawer.setAttribute("aria-hidden", String(!open));
    if (spotifyBackdrop) {
        spotifyBackdrop.classList.toggle("is-open", open);
    }
    document.body.classList.toggle("drawer-open", open);
}

if (menuToggleBtn && spotifyDrawer) {
    menuToggleBtn.addEventListener("click", () => {
        const isCurrentlyOpen = spotifyDrawer.classList.contains("is-open");
        setDrawerState(!isCurrentlyOpen);
    });

    if (spotifyBackdrop) {
        spotifyBackdrop.addEventListener("click", () => setDrawerState(false));
    }

    navCloseTriggers.forEach(link => {
        link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && spotifyDrawer.classList.contains("is-open")) {
            setDrawerState(false);
        }
    });
}

// 4. Render Kartu Fitur Utama (Non-Interaktif + Stagger Animasi)
const daftarFitur = [
    {
        ikon: "bi-key",
        judul: "Kode Gabung 6 Digit",
        deskripsi: "Dosen membuat kelas dan membagikan kode 6 karakter untuk mahasiswa bergabung."
    },
    {
        ikon: "bi-stopwatch",
        judul: "Presensi 4 Digit Berwaktu",
        deskripsi: "Sesi presensi dibuka asisten dengan kode 4 digit yang otomatis kedaluwarsa."
    },
    {
        ikon: "bi-list-check",
        judul: "Rubrik Bobot 100",
        deskripsi: "Penilaian per kriteria terstruktur lengkap dengan catatan revisi laporan."
    },
    {
        ikon: "bi-file-earmark-spreadsheet",
        judul: "Ekspor Rekap .XLSX",
        deskripsi: "Rekap nilai akhir dan persentase kehadiran siap diekspor ke file Excel."
    }
];

const fiturGrid = document.getElementById("fitur-grid");

if (fiturGrid) {
    fiturGrid.innerHTML = daftarFitur.map((item, idx) => `
        <div class="col-sm-6 col-lg-3 anim-reveal" style="--stagger: ${idx + 1};">
            <div class="spotify-info-card rounded-4 p-4 h-100">
                <div class="spotify-icon-tile rounded-3 mb-3">
                    <i class="bi ${item.ikon} fs-4"></i>
                </div>
                <h5 class="h6 fw-bold spotify-heading mb-2">${item.judul}</h5>
                <p class="spotify-muted-text small mb-0">${item.deskripsi}</p>
            </div>
        </div>
    `).join("");
}

// 5. Render Langkah Panduan Penggunaan (Mahasiswa / Asisten / Dosen di panduan.html)
const dataPanduan = {
    mahasiswa: [
        {
            langkah: "1",
            ikon: "bi-key-fill",
            judul: "Gabung Kelas (Kode 6 Digit)",
            deskripsi: "Buka menu 'Gabung Kelas' di Beranda, lalu masukkan kode 6 karakter yang dibagikan oleh Dosen pengampu."
        },
        {
            langkah: "2",
            ikon: "bi-qr-code-scan",
            judul: "Isi Presensi (Kode 4 Digit)",
            deskripsi: "Saat sesi praktikum dimulai, masuk ke menu 'Presensi' dan ketik kode 4 digit dari Asisten sebelum waktu habis."
        },
        {
            langkah: "3",
            ikon: "bi-link-45deg",
            judul: "Kumpulkan Tautan Laporan",
            deskripsi: "Pilih modul praktikum yang aktif, tempelkan tautan laporan (seperti Google Drive), lalu kirim sebelum tenggat."
        },
        {
            langkah: "4",
            ikon: "bi-award-fill",
            judul: "Cek Nilai & Revisi",
            deskripsi: "Pantau rincian skor per kriteria rubrik, baca catatan evaluasi asisten, atau unggah ulang jika diminta revisi."
        }
    ],
    asisten: [
        {
            langkah: "1",
            ikon: "bi-person-check-fill",
            judul: "Masuk ke Kelas Tugas",
            deskripsi: "Gabung ke kelas lewat kode 6 digit seperti mahasiswa, lalu tunggu Dosen mengaktifkan status Asisten pada akunmu di kelas tersebut."
        },
        {
            langkah: "2",
            ikon: "bi-broadcast",
            judul: "Buka Sesi Presensi 4 Digit",
            deskripsi: "Pilih modul pertemuan, atur batas durasi aktif, lalu bagikan kode presensi 4 digit yang muncul kepada peserta praktikum."
        },
        {
            langkah: "3",
            ikon: "bi-clipboard2-check-fill",
            judul: "Periksa & Nilai Rubrik",
            deskripsi: "Buka daftar pengumpulan laporan mahasiswa, tinjau tautan dokumennya, dan isi nilai per kriteria rubrik (bobot 100)."
        },
        {
            langkah: "4",
            ikon: "bi-arrow-repeat",
            judul: "Minta Revisi Laporan",
            deskripsi: "Jika laporan belum memenuhi standar modul, kirim catatan evaluasi dan ubah status menjadi Revisi agar mahasiswa memperbaiki."
        }
    ],
    dosen: [
        {
            langkah: "1",
            ikon: "bi-folder-plus",
            judul: "Buat Kelas Praktikum",
            deskripsi: "Ketuk tombol 'Buat Kelas', isi nama mata kuliah praktikum, lalu bagikan kode gabung 6 digit ke mahasiswa."
        },
        {
            langkah: "2",
            ikon: "bi-person-up",
            judul: "Tunjuk Asisten Per Kelas",
            deskripsi: "Buka daftar anggota kelas, pilih mahasiswa yang bertugas sebagai asisten, lalu aktifkan status asistennya."
        },
        {
            langkah: "3",
            ikon: "bi-list-check",
            judul: "Susun Modul & Rubrik",
            deskripsi: "Tambahkan modul pertemuan beserta kriteria penilaian dengan total bobot 100 dan batas waktu pengumpulan."
        },
        {
            langkah: "4",
            ikon: "bi-file-earmark-spreadsheet-fill",
            judul: "Pantau & Ekspor Excel (.xlsx)",
            deskripsi: "Lihat rekap kehadiran dan nilai akhir seluruh mahasiswa dalam satu tabel, lalu ekspor ke file Excel."
        }
    ]
};

const guideContainer = document.getElementById("guide-steps-container");
const guideTabs = document.querySelectorAll(".guide-tab");

function renderPanduan(roleKey) {
    if (!guideContainer || !dataPanduan[roleKey]) return;
    guideContainer.innerHTML = dataPanduan[roleKey].map((item, idx) => `
        <div class="col-sm-6 col-lg-3 guide-card-enter" style="--stagger: ${idx + 1};">
            <div class="spotify-info-card rounded-4 p-4 h-100">
                <div class="d-flex align-items-center justify-content-between mb-3">
                    <span class="guide-step-number rounded-circle">${item.langkah}</span>
                    <i class="bi ${item.ikon} fs-5 spotify-accent-link"></i>
                </div>
                <h5 class="h6 fw-bold spotify-heading mb-2">${item.judul}</h5>
                <p class="spotify-muted-text small mb-0">${item.deskripsi}</p>
            </div>
        </div>
    `).join("");

    guideTabs.forEach(btn => btn.classList.toggle("active", btn.dataset.guide === roleKey));
}

if (guideContainer) {
    guideTabs.forEach(btn => btn.addEventListener("click", () => renderPanduan(btn.dataset.guide)));
    renderPanduan("mahasiswa");
}

// 6. Observer Animasi Masuk Saat Elemen Terlihat di Layar
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".anim-reveal").forEach(el => revealObserver.observe(el));