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
            images: [
                {
                    src: "SourceImage/beranda_mhs.png",
                    alt: "Layar Beranda Mahasiswa di PraktiKu",
                    caption: "1. Beranda Mahasiswa"
                },
                {
                    src: "SourceImage/kelas_mhs.png",
                    alt: "Daftar Kelas Mahasiswa di PraktiKu",
                    caption: "2. Daftar Kelas"
                },
                {
                    src: "SourceImage/sesi_mhs.png",
                    alt: "Jadwal Sesi dan Status Presensi Mahasiswa",
                    caption: "3. Sesi & Presensi"
                },
                {
                    src: "SourceImage/modul_mhs.png",
                    alt: "Daftar Modul Praktikum dan Rubrik",
                    caption: "4. Modul Praktikum"
                },
                {
                    src: "SourceImage/kumpul_mhs.png",
                    alt: "Form Kumpul Tautan Laporan",
                    caption: "5. Kumpul Laporan"
                },
                {
                    src: "SourceImage/laporan_mhs.png",
                    alt: "Status dan Nilai Laporan Praktikum",
                    caption: "6. Status & Nilai Laporan"
                },
                {
                    src: "SourceImage/pengumuman_mhs.png",
                    alt: "Papan Pengumuman Kelas",
                    caption: "7. Papan Pengumuman"
                },
                {
                    src: "SourceImage/rekap_mhs.png",
                    alt: "Rekap Nilai Akhir dan Kehadiran Mahasiswa",
                    caption: "8. Rekap Nilai & Kehadiran"
                },
                {
                    src: "SourceImage/profile_mhs.png",
                    alt: "Profil Pengguna Mahasiswa",
                    caption: "9. Profil Pengguna"
                }
            ],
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
            images: [
                {
                    src: "SourceImage/beranda_asisten.png",
                    alt: "Layar Beranda Asisten di PraktiKu",
                    caption: "1. Beranda Asisten"
                },
                {
                    src: "SourceImage/kelas_asisten.png",
                    alt: "Daftar Kelas yang Diasisteni",
                    caption: "2. Kelas Diasisteni"
                },
                {
                    src: "SourceImage/sesi_asisten.png",
                    alt: "Buka Sesi Presensi Kode 4 Digit",
                    caption: "3. Sesi Presensi 4 Digit"
                },
                {
                    src: "SourceImage/laporan_asisten.png",
                    alt: "Daftar Laporan Masuk Mahasiswa",
                    caption: "4. Laporan Masuk"
                },
                {
                    src: "SourceImage/nilai_asisten.png",
                    alt: "Form Penilaian Rubrik Bobot 100",
                    caption: "5. Penilaian Rubrik"
                },
                {
                    src: "SourceImage/pengumuman_asisten.png",
                    alt: "Papan Pengumuman Kelas Asisten",
                    caption: "6. Pengumuman Kelas"
                },
                {
                    src: "SourceImage/rekap_asisten.png",
                    alt: "Rekap Kehadiran dan Nilai Kelas",
                    caption: "7. Rekap Kelas"
                }
            ],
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
            images: [
                {
                    src: "SourceImage/beranda_dosen.png",
                    alt: "Layar Beranda Dosen di PraktiKu",
                    caption: "1. Beranda Dosen"
                },
                {
                    src: "SourceImage/kelas_dosen.png",
                    alt: "Daftar dan Buat Kelas Baru oleh Dosen",
                    caption: "2. Kelola & Buat Kelas"
                },
                {
                    src: "SourceImage/anggota_dosen.png",
                    alt: "Daftar Anggota Kelas dan Penunjukan Asisten",
                    caption: "3. Anggota & Tunjuk Asisten"
                },
                {
                    src: "SourceImage/modul_dosen.png",
                    alt: "Susun Modul dan Rubrik Penilaian Bobot 100",
                    caption: "4. Modul & Rubrik 100"
                },
                {
                    src: "SourceImage/sesi_dosen.png",
                    alt: "Monitoring Sesi Presensi Kelas",
                    caption: "5. Monitoring Sesi"
                },
                {
                    src: "SourceImage/laporan_dosen.png",
                    alt: "Monitoring Pengumpulan Laporan Mahasiswa",
                    caption: "6. Monitoring Laporan"
                },
                {
                    src: "SourceImage/rekap_dosen.png",
                    alt: "Rekap Nilai Akhir dan Ekspor Excel",
                    caption: "7. Rekap & Ekspor Excel"
                },
                {
                    src: "SourceImage/profile_dosen.png",
                    alt: "Profil Pengguna Dosen",
                    caption: "8. Profil Dosen"
                }
            ],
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

    function setupGalleryInteraction() {
        const track = document.getElementById("screenshotScrollTrack");
        const prevBtn = document.getElementById("galleryPrevBtn");
        const nextBtn = document.getElementById("galleryNextBtn");
        if (!track) return;

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                track.scrollBy({ left: -260, behavior: "smooth" });
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                track.scrollBy({ left: 260, behavior: "smooth" });
            });
        }

        // Dukungan klik-tahan dan geser dengan mouse di desktop
        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;

        track.addEventListener("mousedown", (e) => {
            isDown = true;
            track.classList.add("is-dragging");
            startX = e.pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });

        track.addEventListener("mouseleave", () => {
            isDown = false;
            track.classList.remove("is-dragging");
        });

        track.addEventListener("mouseup", () => {
            isDown = false;
            track.classList.remove("is-dragging");
        });

        track.addEventListener("mousemove", (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - track.offsetLeft;
            const walk = (x - startX) * 1.5;
            track.scrollLeft = scrollLeft - walk;
        });
    }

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

        if (data.images && data.images.length > 0) {
            const galleryItemsHtml = data.images.map((img) => `
                <figure class="screenshot-scroll-item mb-0">
                    <div class="app-screenshot-frame">
                        <img src="${img.src}" alt="${img.alt}" class="app-screenshot-img" draggable="false" onerror="this.closest('.screenshot-scroll-item').style.display='none'">
                    </div>
                    ${img.caption ? `<figcaption class="spotify-muted-text small text-center mt-2 fw-medium">${img.caption}</figcaption>` : ""}
                </figure>
            `).join("");

            guideRoleContent.innerHTML = `
                <div class="plain-section-box mb-4">
                    ${stepsHtml}
                </div>
                <div id="guide-gallery-wrapper">
                    <div class="d-flex align-items-center justify-content-between mb-2 gap-2">
                        <span class="spotify-muted-text small fw-semibold">Tampilan Layar Aplikasi</span>
                        <div class="d-flex align-items-center gap-2">
                            <button type="button" id="galleryPrevBtn" class="btn btn-sm gallery-nav-btn rounded-circle" aria-label="Geser Kiri">
                                <i class="bi bi-chevron-left"></i>
                            </button>
                            <button type="button" id="galleryNextBtn" class="btn btn-sm gallery-nav-btn rounded-circle" aria-label="Geser Kanan">
                                <i class="bi bi-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    <div id="screenshotScrollTrack" class="screenshot-scroll-track">
                        ${galleryItemsHtml}
                    </div>
                </div>
            `;
            setupGalleryInteraction();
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