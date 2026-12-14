document.addEventListener("DOMContentLoaded", () => {
    const htmlElement = document.documentElement;
    const menuToggle = document.getElementById("spotifyMenuToggle");
    const drawer = document.getElementById("spotifyDrawer");
    const backdrop = document.getElementById("spotifyBackdrop");
    const closeTriggers = document.querySelectorAll(".nav-close-trigger");

    // 1. Pengaturan Tema Dark / Light
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");
    const themeCurrentBadge = document.getElementById("themeCurrentBadge");

    function applyTheme(theme) {
        htmlElement.setAttribute("data-bs-theme", theme);
        localStorage.setItem("praktiku_theme", theme);

        if (themeIcon && themeLabel && themeCurrentBadge) {
            if (theme === "light") {
                themeIcon.className = "bi bi-moon-stars-fill text-primary";
                themeLabel.textContent = "Mode Gelap";
                themeCurrentBadge.textContent = "Light";
            } else {
                themeIcon.className = "bi bi-sun-fill text-warning";
                themeLabel.textContent = "Mode Terang";
                themeCurrentBadge.textContent = "Dark";
            }
        }
    }

    const savedTheme = localStorage.getItem("praktiku_theme") || "dark";
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = htmlElement.getAttribute("data-bs-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }

    // 2. Side Drawer Menu
    function openDrawer() {
        if (!menuToggle || !drawer || !backdrop) return;
        menuToggle.classList.add("is-active");
        menuToggle.setAttribute("aria-expanded", "true");
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        backdrop.classList.add("is-open");
        document.body.classList.add("drawer-open");
    }

    function closeDrawer() {
        if (!menuToggle || !drawer || !backdrop) return;
        menuToggle.classList.remove("is-active");
        menuToggle.setAttribute("aria-expanded", "false");
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        backdrop.classList.remove("is-open");
        document.body.classList.remove("drawer-open");
    }

    if (menuToggle && drawer && backdrop) {
        menuToggle.addEventListener("click", () => {
            const isOpen = drawer.classList.contains("is-open");
            if (isOpen) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });

        backdrop.addEventListener("click", closeDrawer);
        closeTriggers.forEach((el) => el.addEventListener("click", closeDrawer));

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && drawer.classList.contains("is-open")) {
                closeDrawer();
            }
        });
    }

    // 3. Panduan per Peran di Halaman panduan.html
    const guideRoleContent = document.getElementById("guide-role-content");
    const guideTabs = document.querySelectorAll(".guide-tab");

    const guideData = {
        mahasiswa: {
            image: "SourceImage/kelas.png",
            imageAlt: "Tampilan layar Kelas untuk Mahasiswa di aplikasi PraktiKu",
            steps: [
                {
                    judul: "Gabung ke kelas praktikum",
                    deskripsi: "Buka tab Kelas, ketuk tombol + di pojok kanan bawah, lalu masukkan kode gabung 6 digit dari Dosen."
                },
                {
                    judul: "Isi presensi 4 digit",
                    deskripsi: "Saat sesi praktikum dimulai, buka menu Presensi dan masukkan kode 4 digit dari Asisten sebelum waktu sesi habis."
                },
                {
                    judul: "Kumpulkan tautan laporan",
                    deskripsi: "Pilih modul praktikum yang aktif, tempel tautan dokumen laporan (misalnya Google Drive), lalu kirim sebelum tenggat."
                },
                {
                    judul: "Cek revisi dan nilai",
                    deskripsi: "Pantau status laporan apakah sudah dinilai atau perlu revisi, serta lihat rincian skor per kriteria rubrik."
                }
            ]
        },
        asisten: {
            image: null,
            steps: [
                {
                    judul: "Buka kelas yang diasisteni",
                    deskripsi: "Masuk dengan akun Mahasiswa yang sudah ditunjuk sebagai asisten oleh Dosen, lalu buka kelas praktikum terkait."
                },
                {
                    judul: "Buka sesi presensi 4 digit",
                    deskripsi: "Buat sesi pertemuan baru dan atur durasi presensi. Bagikan kode 4 digit yang muncul kepada peserta di kelas."
                },
                {
                    judul: "Periksa tautan laporan masuk",
                    deskripsi: "Buka daftar pengumpulan laporan pada modul yang berjalan dan periksa tautan dokumen dari tiap mahasiswa."
                },
                {
                    judul: "Beri skor rubrik atau minta revisi",
                    deskripsi: "Masukkan nilai pada setiap kriteria rubrik bobot 100, atau tandai laporan perlu revisi beserta catatannya."
                }
            ]
        },
        dosen: {
            image: null,
            steps: [
                {
                    judul: "Buat kelas baru",
                    deskripsi: "Masuk dengan akun Dosen, buat kelas praktikum baru, dan bagikan kode gabung 6 digit kepada mahasiswa."
                },
                {
                    judul: "Tunjuk asisten kelas",
                    deskripsi: "Buka daftar anggota kelas yang sudah bergabung, lalu pilih mahasiswa yang bertugas sebagai asisten di kelas tersebut."
                },
                {
                    judul: "Susun modul dan rubrik bobot 100",
                    deskripsi: "Tambahkan modul pertemuan beserta kriteria penilaian dengan total bobot 100 dan tenggat pengumpulan laporan."
                },
                {
                    judul: "Ekspor rekap nilai ke Excel",
                    deskripsi: "Unduh rekap nilai akhir dan persentase kehadiran seluruh mahasiswa dalam format file .xlsx."
                }
            ]
        }
    };

    function renderGuideRole(roleKey) {
        if (!guideRoleContent || !guideData[roleKey]) return;
        const data = guideData[roleKey];

        const stepsHtml = data.steps.map((step, index) => `
            <div class="d-flex align-items-start gap-3 ${index < data.steps.length - 1 ? "mb-3 pb-3 border-bottom border-secondary-subtle" : ""}">
                <span class="guide-step-number rounded-circle flex-shrink-0">${index + 1}</span>
                <div>
                    <h3 class="h6 fw-bold spotify-heading mb-1">${step.judul}</h3>
                    <p class="spotify-muted-text small mb-0">${step.deskripsi}</p>
                </div>
            </div>
        `).join("");

        if (data.image) {
            guideRoleContent.innerHTML = `
                <div class="row align-items-center g-4">
                    <div class="col-12 col-lg-7">
                        <div class="plain-section-box">
                            ${stepsHtml}
                        </div>
                    </div>
                    <div class="col-12 col-lg-5 d-flex justify-content-center" id="guide-screenshot-col">
                        <div class="app-screenshot-frame">
                            <img src="${data.image}" alt="${data.imageAlt}" class="app-screenshot-img" onerror="document.getElementById('guide-screenshot-col').remove()">
                        </div>
                    </div>
                </div>
            `;
        } else {
            guideRoleContent.innerHTML = `
                <div class="plain-section-box">
                    ${stepsHtml}
                </div>
            `;
        }
    }

    if (guideRoleContent && guideTabs.length > 0) {
        renderGuideRole("mahasiswa");

        guideTabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                guideTabs.forEach((btn) => btn.classList.remove("active"));
                tab.classList.add("active");
                renderGuideRole(tab.getAttribute("data-guide"));
            });
        });
    }
});