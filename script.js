document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const menuToggle = document.getElementById('spotifyMenuToggle');
    const drawer = document.getElementById('spotifyDrawer');
    const backdrop = document.getElementById('spotifyBackdrop');
    const closeTriggers = document.querySelectorAll('.nav-close-trigger');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');
    const themeCurrentBadge = document.getElementById('themeCurrentBadge');

    const applyTheme = (theme) => {
        const normalized = theme === 'light' ? 'light' : 'dark';
        htmlEl.setAttribute('data-bs-theme', normalized);
        localStorage.setItem('praktiku_theme', normalized);

        if (themeIcon && themeLabel && themeCurrentBadge) {
            if (normalized === 'dark') {
                themeIcon.className = 'bi bi-sun-fill text-warning';
                themeLabel.textContent = 'Mode Terang';
                themeCurrentBadge.textContent = 'Dark';
            } else {
                themeIcon.className = 'bi bi-moon-stars-fill text-primary';
                themeLabel.textContent = 'Mode Gelap';
                themeCurrentBadge.textContent = 'Light';
            }
        }
    };

    applyTheme(localStorage.getItem('praktiku_theme') || 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-bs-theme');
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    const openDrawer = () => {
        if (!drawer || !backdrop || !menuToggle) return;
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        menuToggle.classList.add('is-active');
        menuToggle.setAttribute('aria-expanded', 'true');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        if (!drawer || !backdrop || !menuToggle) return;
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        menuToggle.classList.remove('is-active');
        menuToggle.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = drawer && drawer.classList.contains('is-open');
            if (isOpen) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeDrawer);
    }

    closeTriggers.forEach((el) => {
        el.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
            closeDrawer();
        }
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.spotify-drawer-link').forEach((link) => {
        const href = link.getAttribute('href') || '';
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('is-current');
        }
    });

    // =========================================================
    // LIGHTBOX PRATINJAU SCREENSHOT ASLI (DENGAN GESER SLIDE)
    // =========================================================
    const lightboxModalEl = document.getElementById('screenshotLightboxModal');
    const lightboxTitleEl = document.getElementById('lightboxTitle');
    const lightboxDescEl = document.getElementById('lightboxDesc');
    const lightboxImageEl = document.getElementById('lightboxImage');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');
    const lightboxCounterEl = document.getElementById('lightboxCounter');
    const lightboxModal = lightboxModalEl && window.bootstrap ? new window.bootstrap.Modal(lightboxModalEl) : null;

    let activeShots = [];
    let activeShotIndex = 0;

    const showShotAtIndex = (index) => {
        if (!activeShots.length || !lightboxImageEl) return;
        activeShotIndex = (index + activeShots.length) % activeShots.length;
        const btn = activeShots[activeShotIndex];
        const src = btn.getAttribute('data-shot-src') || '';
        const title = btn.getAttribute('data-shot-title') || 'Pratinjau Layar Aplikasi';
        const desc = btn.getAttribute('data-shot-desc') || '';

        lightboxImageEl.src = src;
        lightboxImageEl.alt = title;
        if (lightboxTitleEl) lightboxTitleEl.textContent = title;
        if (lightboxDescEl) lightboxDescEl.textContent = desc;
        if (lightboxCounterEl) lightboxCounterEl.textContent = `${activeShotIndex + 1} / ${activeShots.length}`;

        const single = activeShots.length <= 1;
        if (lightboxPrevBtn) lightboxPrevBtn.disabled = single;
        if (lightboxNextBtn) lightboxNextBtn.disabled = single;
    };

    const getShotGroup = (triggerBtn) => {
        const groupAttr = triggerBtn.getAttribute('data-shot-group');
        if (groupAttr === 'hero') {
            return Array.from(document.querySelectorAll('[data-shot-group="hero"]'));
        }
        const galleryContainer = triggerBtn.closest('#galleryGrid');
        if (galleryContainer) {
            return Array.from(galleryContainer.querySelectorAll('.gallery-item:not(.d-none) [data-shot-src]'));
        }
        const roleContainer = triggerBtn.closest('#roleGuideGrid');
        if (roleContainer) {
            return Array.from(roleContainer.querySelectorAll('[data-shot-src]'));
        }
        return [triggerBtn];
    };

    const bindLightboxButtons = (root = document) => {
        root.querySelectorAll('[data-shot-src]').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (!lightboxModal || !lightboxImageEl) return;
                activeShots = getShotGroup(btn);
                const idx = activeShots.indexOf(btn);
                showShotAtIndex(idx >= 0 ? idx : 0);
                lightboxModal.show();
            });
        });
    };

    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', () => showShotAtIndex(activeShotIndex - 1));
    }
    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', () => showShotAtIndex(activeShotIndex + 1));
    }
    document.addEventListener('keydown', (e) => {
        if (!lightboxModalEl || !lightboxModalEl.classList.contains('show')) return;
        if (e.key === 'ArrowLeft') showShotAtIndex(activeShotIndex - 1);
        if (e.key === 'ArrowRight') showShotAtIndex(activeShotIndex + 1);
    });

    bindLightboxButtons();

    // =========================================================
    // FILTER GALERI SCREENSHOT (INDEX.HTML)
    // =========================================================
    const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
    const galleryItems = document.querySelectorAll('#galleryGrid .gallery-item');

    if (galleryFilterBtns.length && galleryItems.length) {
        galleryFilterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                galleryFilterBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                const category = btn.getAttribute('data-gallery-filter');
                galleryItems.forEach((item) => {
                    const match = category === 'semua' || item.getAttribute('data-category') === category;
                    item.classList.toggle('d-none', !match);
                });
            });
        });
    }

    // =========================================================
    // PANDUAN PER PERAN AKUN DENGAN SCREENSHOT ASLI (PANDUAN.HTML)
    // =========================================================
    const roleGuideGrid = document.getElementById('roleGuideGrid');
    const roleGuideBadge = document.getElementById('roleGuideBadge');
    const roleGuideSummary = document.getElementById('roleGuideSummary');
    const roleGuideTabs = document.querySelectorAll('[data-guide-role]');

    if (roleGuideGrid && roleGuideTabs.length) {
        const roleGuides = {
            dosen: {
                badge: 'Akun Dosen Pengampu',
                summary: 'Dosen mengelola pembuatan kelas, menunjuk mahasiswa menjadi asisten pada kelas terkait, menyusun modul dan rubrik penilaian bobot 100, serta mengekspor rekap ke Excel (.xlsx).',
                steps: [
                    {
                        title: '1. Buat Kelas Baru',
                        desc: 'Mengisi nama kelas, mata kuliah, semester, ruang lab, jadwal, serta bobot kehadiran (0–100%).',
                        img: 'assets/screenshots/dosen/kelas_baru_dosen.png'
                    },
                    {
                        title: '2. Tunjuk Asisten Kelas',
                        desc: 'Membuka tab Anggota untuk mengubah peran mahasiswa menjadi Asisten atau menurunkannya kembali.',
                        img: 'assets/screenshots/dosen/tunjuk_asisten_kelas_dosen.png'
                    },
                    {
                        title: '3. Susun Modul & Rubrik',
                        desc: 'Menambahkan modul praktikum, tenggat pengumpulan, dan kriteria rubrik dengan total bobot wajib 100.',
                        img: 'assets/screenshots/dosen/susun_modul_dosen.png'
                    },
                    {
                        title: '4. Ekspor Rekap Excel',
                        desc: 'Memeriksa matriks kehadiran dan nilai akhir lalu mengekspor atau membagikan berkas .xlsx.',
                        img: 'assets/screenshots/dosen/eksport_nilai_dosen.png'
                    }
                ]
            },
            asisten: {
                badge: 'Akun Asisten Praktikum',
                summary: 'Asisten menggunakan akun mahasiswa yang telah ditunjuk di kelas tertentu untuk membuka sesi presensi kode 4 digit, memeriksa tautan laporan, meminta revisi, dan menginput skor rubrik.',
                steps: [
                    {
                        title: '1. Status Asisten di Kelas',
                        desc: 'Akun memiliki penanda Asisten pada kelas tempat ia ditugaskan mendampingi praktikum.',
                        img: 'assets/screenshots/asisten/asisten.png'
                    },
                    {
                        title: '2. Buka Sesi Presensi',
                        desc: 'Memilih durasi kode aktif dan menampilkan kode presensi 4 digit serta daftar hadir mahasiswa.',
                        img: 'assets/screenshots/asisten/sesi_asisten.png'
                    },
                    {
                        title: '3. Periksa Laporan Praktikan',
                        desc: 'Mencari nama mahasiswa, memfilter status laporan, membuka tautan, lalu masuk ke penilaian.',
                        img: 'assets/screenshots/asisten/cek_laporan_asisten.png'
                    },
                    {
                        title: '4. Input Skor atau Revisi',
                        desc: 'Mengisi skor kriteria rubrik, melihat pratinjau nilai modul, dan meminta revisi atau menyimpan nilai.',
                        img: 'assets/screenshots/asisten/beri_skor_asisten.png'
                    }
                ]
            },
            mahasiswa: {
                badge: 'Akun Mahasiswa Praktikan',
                summary: 'Mahasiswa bergabung ke kelas menggunakan kode 6 digit, mengisi presensi sesi dengan kode 4 digit, mengirimkan tautan laporan cloud, serta memantau catatan revisi dan nilai.',
                steps: [
                    {
                        title: '1. Gabung Kelas Praktikum',
                        desc: 'Mengetuk tombol tambah (+) pada halaman Kelas dan memasukkan kode gabung 6 digit dari dosen.',
                        img: 'assets/screenshots/mahasiswa/gabung_kelas_mahasiswa.png'
                    },
                    {
                        title: '2. Presensi Sesi Aktif',
                        desc: 'Melihat sesi yang sedang dibuka pada tab Sesi, mengisi kode 4 digit, dan memastikan status HADIR.',
                        img: 'assets/screenshots/mahasiswa/hasil_presensi_mahasiswa.png'
                    },
                    {
                        title: '3. Kumpul Tautan Laporan',
                        desc: 'Mengirim URL laporan (seperti Google Drive) beserta catatan tambahan sebelum batas waktu modul.',
                        img: 'assets/screenshots/mahasiswa/tautan_laporan_mahasiswa.png'
                    },
                    {
                        title: '4. Pantau Revisi & Kumpul Ulang',
                        desc: 'Membaca komentar revisi dari asisten pada tab Laporan lalu mengirim tautan perbaikan via Kumpul Ulang.',
                        img: 'assets/screenshots/mahasiswa/cek_mahasiswa.png'
                    }
                ]
            }
        };

        const renderRoleGuide = (roleKey) => {
            const guide = roleGuides[roleKey] || roleGuides.dosen;
            if (roleGuideBadge) roleGuideBadge.textContent = guide.badge;
            if (roleGuideSummary) roleGuideSummary.textContent = guide.summary;

            roleGuideGrid.innerHTML = guide.steps.map((step) => `
                <div class="col-6 col-lg-3">
                    <article class="role-guide-step-card">
                        <button type="button" class="gallery-shot-btn" data-shot-src="${step.img}" data-shot-title="${step.title}" data-shot-desc="${step.desc}">
                            <img src="${step.img}" alt="${step.title}" loading="lazy">
                            <span class="gallery-zoom-hint"><i class="bi bi-arrows-fullscreen"></i> Perbesar</span>
                        </button>
                        <h3 class="h6 fw-bold spotify-heading mb-1">${step.title}</h3>
                        <p class="spotify-muted-text small mb-0">${step.desc}</p>
                    </article>
                </div>
            `).join('');

            bindLightboxButtons(roleGuideGrid);
        };

        roleGuideTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                roleGuideTabs.forEach((t) => {
                    t.classList.remove('active');
                    t.setAttribute('aria-pressed', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-pressed', 'true');
                renderRoleGuide(tab.getAttribute('data-guide-role'));
            });
        });

        renderRoleGuide('dosen');
    }
});
