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

    const savedTheme = localStorage.getItem('praktiku_theme') || 'dark';
    applyTheme(savedTheme);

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
    // SIMULATOR ANTARMUKA APLIKASI PRAKTIKU
    // =========================================================
    const simStepsContainer = document.getElementById('simStepsList');
    const simAppScreen = document.getElementById('simAppScreen');
    const simRoleBadge = document.getElementById('simRoleBadge');
    const simStepCounter = document.getElementById('simStepCounter');
    const simDeviceFrame = document.getElementById('simDeviceFrame');
    const simPrevBtn = document.getElementById('simPrevBtn');
    const simNextBtn = document.getElementById('simNextBtn');

    if (simStepsContainer && simAppScreen) {
        const scenarios = {
            dosen: {
                badge: 'Skenario Dosen Pengampu',
                steps: [
                    {
                        title: 'Buat Kelas Baru',
                        desc: 'Mengisi nama kelas, mata kuliah, semester, ruang lab, jadwal, dan bobot kehadiran (0–100%).',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">Buat Kelas Baru</span>
                                </div>
                            </div>
                            <div class="p-3 flex-grow-1">
                                <div class="pk-outlined-field is-focused">
                                    <span class="pk-field-label">Nama Kelas (mis. Mobile A)</span>
                                    <div class="fw-semibold">PBD D31</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Mata Kuliah</span>
                                    <div>Pengantar Big Data</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Semester (mis. Ganjil 2026)</span>
                                    <div>Semester 5</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Ruang Lab</span>
                                    <div>Lab SE</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Jadwal (mis. Senin 08.00)</span>
                                    <div>Sabtu 09.00</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Bobot Kehadiran (0-100%)</span>
                                    <div class="fw-semibold">10</div>
                                </div>
                                <button type="button" class="pk-btn-teal w-100 mt-1">Simpan</button>
                            </div>
                        `
                    },
                    {
                        title: 'Tunjuk Asisten Praktikum',
                        desc: 'Membuka tab Anggota dan mengubah peran mahasiswa terpilih menjadi Asisten atau sebaliknya.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-class-header">
                                <div>
                                    <div class="text-muted" style="font-size:0.72rem;">Pengantar Big Data • Semester 5 • Lab SE</div>
                                    <div class="fw-bold" style="color:#0F5C56; font-size:0.78rem;">Kode Gabung: AUG•••</div>
                                </div>
                                <span class="pk-btn-copy"><i class="bi bi-copy"></i> Salin</span>
                            </div>
                            <div class="pk-banner-amber">
                                <i class="bi bi-clock"></i> Sesi dibuka: Crawling — Ketuk ke tab Sesi
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab">Sesi</span>
                                <span class="pk-tab">Laporan</span>
                                <span class="pk-tab active">Anggota</span>
                                <span class="pk-tab">Pengumuman</span>
                            </div>
                            <div class="pk-section-label">Daftar Anggota Kelas</div>
                            <div class="pk-list-row">
                                <div class="d-flex justify-content-between align-items-start mb-2">
                                    <div>
                                        <div class="fw-semibold">Mahasiswa 1</div>
                                        <div class="text-muted" style="font-size:0.7rem;">2288••••</div>
                                    </div>
                                    <span class="pk-badge-mhs">Mahasiswa</span>
                                </div>
                                <div class="d-flex justify-content-end gap-2">
                                    <span class="pk-btn-outline text-danger px-2"><i class="bi bi-trash"></i></span>
                                    <span class="pk-btn-outline">Jadikan Asisten</span>
                                </div>
                            </div>
                            <div class="pk-list-row">
                                <div class="d-flex justify-content-between align-items-start mb-2">
                                    <div>
                                        <div class="fw-semibold">Asisten Praktikum</div>
                                        <div class="text-muted" style="font-size:0.7rem;">2288••••</div>
                                    </div>
                                    <span class="pk-badge-asisten">Asisten</span>
                                </div>
                                <div class="d-flex justify-content-end gap-2">
                                    <span class="pk-btn-outline text-danger px-2"><i class="bi bi-trash"></i></span>
                                    <span class="pk-btn-outline">Turunkan ke Mahasiswa</span>
                                </div>
                            </div>
                        `
                    },
                    {
                        title: 'Susun Modul & Rubrik Bobot 100',
                        desc: 'Menambahkan modul praktikum, batas pengumpulan, dan kriteria rubrik total bobot 100.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">Tambah Modul Baru</span>
                                </div>
                            </div>
                            <div class="p-3 flex-grow-1">
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Judul Modul</span>
                                    <div>Scrapping Web</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Deskripsi &amp; Instruksi</span>
                                    <div>Melakukan scrapping di sebuah situs</div>
                                </div>
                                <div class="pk-outlined-field is-focused">
                                    <span class="pk-field-label">Bobot Modul (0-100)</span>
                                    <div class="fw-semibold">100</div>
                                </div>
                                <div class="mb-2">
                                    <div style="color:#0F5C56; font-size:0.7rem; font-weight:600;">Batas Pengumpulan:</div>
                                    <div class="fw-semibold">26 Des 2026, 12:00 WIB</div>
                                </div>
                                <div style="color:#0F5C56; font-size:0.7rem; font-weight:600;" class="mb-1">Rubrik Penilaian (Total Bobot Wajib 100)</div>
                                <div class="pk-banner-mint rounded-2 mb-2">
                                    <i class="bi bi-check-circle"></i> Total Bobot: 100 / 100
                                </div>
                                <div class="row g-2 mb-2">
                                    <div class="col-7">
                                        <div class="pk-outlined-field mb-0">
                                            <span class="pk-field-label">Nama Kriteria</span>
                                            <div>Nilai</div>
                                        </div>
                                    </div>
                                    <div class="col-5">
                                        <div class="pk-outlined-field mb-0">
                                            <span class="pk-field-label">Bobot</span>
                                            <div>100</div>
                                        </div>
                                    </div>
                                </div>
                                <button type="button" class="pk-btn-teal w-100">Simpan</button>
                            </div>
                        `
                    },
                    {
                        title: 'Ekspor Kehadiran & Nilai (.xlsx)',
                        desc: 'Melihat rincian atau tabel nilai akhir & kehadiran mahasiswa lalu mengekspor ke Excel siap bagikan.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab">Anggota</span>
                                <span class="pk-tab">Pengumuman</span>
                                <span class="pk-tab active">Rekap</span>
                            </div>
                            <div class="p-2 px-3">
                                <div class="d-flex gap-2 mb-2">
                                    <span class="pk-btn-teal flex-grow-1"><i class="bi bi-download"></i> Ekspor Kehadiran (.xlsx)</span>
                                    <span class="pk-btn-outline"><i class="bi bi-share"></i> Bagikan File Excel</span>
                                </div>
                                <div class="pk-banner-mint rounded-2 mb-2" style="font-size:0.68rem;">
                                    <i class="bi bi-check-circle-fill"></i> Tersimpan di Unduhan (Rekap_Kehadiran_PBD_D31.xlsx). Ketuk Bagikan untuk mengirim lewat WhatsApp/Email.
                                </div>
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <span style="color:#0F5C56; font-size:0.68rem; font-weight:700;">REKAP NILAI &amp; KEHADIRAN</span>
                                    <div class="btn-group btn-group-sm">
                                        <button type="button" class="pk-chip" data-rekap-view="tabel">Tabel</button>
                                        <button type="button" class="pk-chip active" data-rekap-view="rincian">Rincian</button>
                                    </div>
                                </div>
                            </div>
                            <div id="pkRekapRincianView" class="px-3 pb-2">
                                <div class="p-2 px-3 rounded-3 border bg-white">
                                    <div class="fw-bold">Mahasiswa 1</div>
                                    <div class="text-muted mb-2" style="font-size:0.68rem;">2288••••</div>
                                    <div class="p-2 rounded-2 text-white fw-bold mb-2" style="background:#162122; font-size:0.75rem;">
                                        Nilai Akhir: 10,00 (Bobot Hadir 10%)
                                    </div>
                                    <div style="font-size:0.72rem;">Rata-rata Modul: <strong>0,00 (sementara)</strong></div>
                                    <div style="font-size:0.72rem;">Kehadiran: <strong>100,0%</strong> (H:1 I:0 S:0 A:0)</div>
                                </div>
                            </div>
                            <div id="pkRekapTabelView" class="px-3 pb-2 d-none">
                                <div class="rounded-3 border overflow-hidden bg-white">
                                    <table class="pk-rekap-table">
                                        <thead>
                                            <tr>
                                                <th>Mahasiswa</th>
                                                <th>Hadir</th>
                                                <th>Modul</th>
                                                <th>Akhir</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <div class="fw-semibold">Mahasiswa 1</div>
                                                    <div class="text-muted" style="font-size:0.65rem;">2288••••</div>
                                                </td>
                                                <td>100%</td>
                                                <td>0,00</td>
                                                <td class="fw-bold" style="color:#0F5C56;">10,00</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        `
                    }
                ]
            },
            asisten: {
                badge: 'Skenario Asisten Praktikum',
                steps: [
                    {
                        title: 'Status Peran Asisten di Kelas',
                        desc: 'Akun mahasiswa memiliki lencana kuning "Asisten" pada kelas tempat ia ditunjuk membantu praktikum.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-class-header">
                                <div>
                                    <div class="text-muted" style="font-size:0.72rem;">Pengantar Big Data • Semester 5 • Lab SE</div>
                                    <div class="fw-bold" style="color:#0F5C56; font-size:0.78rem;">Kode Gabung: AUG•••</div>
                                </div>
                                <span class="pk-btn-copy"><i class="bi bi-copy"></i> Salin</span>
                            </div>
                            <div class="pk-banner-amber">
                                <i class="bi bi-clock"></i> Sesi dibuka: Crawling — Ketuk ke tab Sesi
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab">Sesi</span>
                                <span class="pk-tab">Laporan</span>
                                <span class="pk-tab active">Anggota</span>
                                <span class="pk-tab">Pengumuman</span>
                            </div>
                            <div class="pk-section-label">Daftar Anggota Kelas</div>
                            <div class="pk-list-row d-flex justify-content-between align-items-center">
                                <div>
                                    <div class="fw-semibold">Mahasiswa 1</div>
                                    <div class="text-muted" style="font-size:0.7rem;">2288••••</div>
                                </div>
                                <span class="pk-badge-mhs">Mahasiswa</span>
                            </div>
                            <div class="pk-list-row d-flex justify-content-between align-items-center">
                                <div>
                                    <div class="fw-semibold">Asisten Praktikum</div>
                                    <div class="text-muted" style="font-size:0.7rem;">2288••••</div>
                                </div>
                                <span class="pk-badge-asisten">Asisten</span>
                            </div>
                        `
                    },
                    {
                        title: 'Buka Sesi Presensi Kode 4 Digit',
                        desc: 'Asisten membuka sesi presensi dengan durasi aktif dan menampilkan kode 4 digit di laboratorium.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">Detail Sesi &amp; Presensi</span>
                                </div>
                            </div>
                            <div class="p-3">
                                <div class="fw-bold fs-6">Crawling</div>
                                <div class="text-muted mb-2" style="font-size:0.72rem;">19 Des 2026, 09.00 WIB • DIBUKA</div>
                                <div class="pk-dark-code-card mb-3">
                                    <div style="font-size:0.68rem; color:#A7BEBA;">Kode Presensi Aktif</div>
                                    <div class="pk-dark-code-digits">9 1 • •</div>
                                    <div style="font-size:0.72rem; color:#F59E0B;"><i class="bi bi-clock me-1"></i>Sisa waktu: 09:45</div>
                                </div>
                                <div style="color:#0F5C56; font-size:0.7rem; font-weight:600;" class="mb-1">Durasi Kode Presensi:</div>
                                <div class="pk-outlined-field py-2 d-flex justify-content-between align-items-center">
                                    <span>10 menit</span>
                                    <i class="bi bi-caret-down-fill text-muted"></i>
                                </div>
                                <div class="d-flex gap-2">
                                    <span class="pk-btn-teal flex-grow-1">Buka Presensi</span>
                                    <span class="pk-btn-outline flex-grow-1">Tutup Sesi</span>
                                </div>
                            </div>
                            <div class="pk-section-label d-flex justify-content-between">
                                <span>Daftar Hadir Mahasiswa</span>
                                <span>Hadir: 1/2</span>
                            </div>
                            <div class="pk-list-row d-flex justify-content-between align-items-center">
                                <div>
                                    <div class="fw-semibold">Mahasiswa 1</div>
                                    <div class="text-muted" style="font-size:0.7rem;">2288••••</div>
                                </div>
                                <span class="pk-badge-mhs" style="background:#DDF0EA; color:#0F5C56;">HADIR</span>
                            </div>
                        `
                    },
                    {
                        title: 'Periksa Daftar Laporan Praktikan',
                        desc: 'Memfilter status pengumpulan per modul, membuka tautan laporan, dan masuk ke penilaian.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-banner-amber">
                                <i class="bi bi-clock"></i> Sesi dibuka: Crawling — Ketuk ke tab Sesi
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab">Sesi</span>
                                <span class="pk-tab active">Laporan</span>
                                <span class="pk-tab">Anggota</span>
                            </div>
                            <div class="p-2 px-3">
                                <div style="color:#0F5C56; font-size:0.68rem; font-weight:600;" class="mb-1">Pilih Modul:</div>
                                <div class="pk-outlined-field py-1 px-2 mb-2 d-flex justify-content-between align-items-center">
                                    <span>Scrapping Web</span>
                                    <i class="bi bi-caret-down-fill text-muted"></i>
                                </div>
                                <div class="d-flex flex-wrap gap-1 mb-1">
                                    <span class="pk-chip active"><i class="bi bi-check"></i> Semua Status</span>
                                    <span class="pk-chip">Dikumpulkan</span>
                                    <span class="pk-chip">Revisi</span>
                                    <span class="pk-chip">Dinilai</span>
                                </div>
                            </div>
                            <div class="pk-section-label">Daftar Laporan Praktikum</div>
                            <div class="pk-list-row" style="border-left: 3px solid #B45309;">
                                <div class="d-flex justify-content-between align-items-center">
                                    <span class="fw-semibold">Mahasiswa 1</span>
                                    <span class="pk-badge-asisten">REVISI</span>
                                </div>
                                <div class="d-flex justify-content-between text-muted my-1" style="font-size:0.68rem;">
                                    <span>Versi 1 • 15 Des 2026, 07:33 WIB</span>
                                    <span style="color:#0F5C56;"><i class="bi bi-check-circle"></i> Tepat Waktu</span>
                                </div>
                                <div class="p-2 rounded-2 mb-2" style="background:#F2EFE9; font-size:0.72rem;">
                                    Komentar: Tautan yang dikirim hanya berisikan folder kosong
                                </div>
                                <div class="d-flex justify-content-end gap-2">
                                    <span class="pk-btn-outline"><i class="bi bi-box-arrow-up-right"></i> Buka Tautan</span>
                                    <span class="pk-btn-teal">Penilaian Laporan</span>
                                </div>
                            </div>
                        `
                    },
                    {
                        title: 'Input Skor Rubrik atau Minta Revisi',
                        desc: 'Memberi nilai pada kriteria rubrik (0–100) atau mengirim komentar alasan revisi kepada praktikan.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">Penilaian Laporan</span>
                                </div>
                            </div>
                            <div class="p-3 d-flex flex-column flex-grow-1">
                                <div class="fw-bold fs-6">Mahasiswa 1</div>
                                <div class="text-muted mb-2" style="font-size:0.72rem;">Versi 1 • 15 Des 2026, 07:33 WIB</div>
                                <div class="mb-3">
                                    <span class="pk-btn-outline"><i class="bi bi-box-arrow-up-right"></i> Buka Tautan</span>
                                </div>
                                <div style="color:#0F5C56; font-size:0.68rem; font-weight:700;" class="mb-2">SKOR PER KRITERIA RUBRIK (0-100)</div>
                                <div class="pk-outlined-field is-focused">
                                    <span class="pk-field-label">Nilai (100%)</span>
                                    <div class="fw-semibold">90</div>
                                </div>
                                <div class="pk-outlined-field">
                                    <span class="pk-field-label">Komentar / Alasan Revisi</span>
                                    <div>Laporan sudah lengkap dan sesuai rubrik praktikum.</div>
                                </div>
                                <div class="mt-auto">
                                    <div class="pk-snackbar mx-0 mb-2 fw-semibold" style="font-family:monospace;">Pratinjau Nilai Modul: 90,00</div>
                                    <div class="d-flex gap-2">
                                        <span class="pk-btn-amber-outline flex-grow-1">Minta Revisi</span>
                                        <span class="pk-btn-teal flex-grow-1">Simpan Nilai</span>
                                    </div>
                                </div>
                            </div>
                        `
                    }
                ]
            },
            mahasiswa: {
                badge: 'Skenario Mahasiswa Praktikan',
                steps: [
                    {
                        title: 'Gabung Kelas Praktikum',
                        desc: 'Mengetuk tombol + pada tab Kelas untuk memasukkan kode gabung 6 digit dari Dosen.',
                        screen: `
                            <div class="pk-appbar">
                                <span class="pk-appbar-title">Kelas</span>
                            </div>
                            <div class="pk-section-label">Lembar Kelas Aktif</div>
                            <div class="pk-list-row d-flex justify-content-between align-items-start">
                                <div>
                                    <div class="fw-semibold">JARKOM A31</div>
                                    <div class="text-muted" style="font-size:0.72rem;">Jaringan Komputer</div>
                                    <div class="text-muted mt-1" style="font-size:0.68rem;"><i class="bi bi-clock"></i> Semester 5 • Lab ES • Senin 10.10</div>
                                </div>
                                <span class="pk-badge-mhs">Mahasiswa</span>
                            </div>
                            <div class="pk-list-row d-flex justify-content-between align-items-start">
                                <div>
                                    <div class="fw-semibold">PBD D31</div>
                                    <div class="text-muted" style="font-size:0.72rem;">Pengantar Big Data</div>
                                    <div class="text-muted mt-1" style="font-size:0.68rem;"><i class="bi bi-clock"></i> Semester 5 • Lab SE • Sabtu 09.00</div>
                                </div>
                                <span class="pk-badge-mhs">Mahasiswa</span>
                            </div>
                            <div class="pk-snackbar">Berhasil bergabung ke kelas</div>
                            <div class="pk-fab"><i class="bi bi-plus"></i></div>
                            <div class="pk-bottom-bar">
                                <div class="pk-bottom-tab"><i class="bi bi-house"></i><span>Beranda</span></div>
                                <div class="pk-bottom-tab active"><div class="pk-bottom-pill"><i class="bi bi-book"></i></div><span>Kelas</span></div>
                                <div class="pk-bottom-tab"><i class="bi bi-person"></i><span>Profil</span></div>
                            </div>
                        `
                    },
                    {
                        title: 'Isi Presensi Sesi Kode 4 Digit',
                        desc: 'Melihat notifikasi banner kuning saat sesi dibuka dan menuju tab Sesi untuk presensi.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-class-header">
                                <div>
                                    <div class="text-muted" style="font-size:0.72rem;">Pengantar Big Data • Semester 5 • Lab SE</div>
                                    <div class="fw-bold" style="color:#0F5C56; font-size:0.78rem;">Kode Gabung: AUG•••</div>
                                </div>
                                <span class="pk-btn-copy"><i class="bi bi-copy"></i> Salin</span>
                            </div>
                            <div class="pk-banner-amber">
                                <i class="bi bi-clock"></i> Sesi dibuka: Crawling — Ketuk ke tab Sesi
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab active">Sesi</span>
                                <span class="pk-tab">Laporan</span>
                                <span class="pk-tab">Anggota</span>
                                <span class="pk-tab">Pengumuman</span>
                            </div>
                            <div class="p-3">
                                <div class="pk-list-row rounded-3 border">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="fw-bold">Crawling</span>
                                        <span class="pk-badge-asisten">DIBUKA</span>
                                    </div>
                                    <div class="pk-outlined-field is-focused py-2">
                                        <span class="pk-field-label">Kode Presensi 4 Digit</span>
                                        <div class="fw-bold pk-code-input-preview">91••</div>
                                    </div>
                                    <button type="button" class="pk-btn-teal w-100">Kirim Presensi</button>
                                </div>
                            </div>
                        `
                    },
                    {
                        title: 'Pantau Status Revisi & Kumpul Ulang',
                        desc: 'Membaca catatan revisi dari asisten dan menekan "Kumpul Ulang" setelah memperbaiki tautan.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-class-header">
                                <div>
                                    <div class="text-muted" style="font-size:0.72rem;">Pengantar Big Data • Semester 5 • Lab SE</div>
                                    <div class="fw-bold" style="color:#0F5C56; font-size:0.78rem;">Kode Gabung: AUG•••</div>
                                </div>
                                <span class="pk-btn-copy"><i class="bi bi-copy"></i> Salin</span>
                            </div>
                            <div class="pk-banner-amber">
                                <i class="bi bi-clock"></i> Sesi dibuka: Crawling — Ketuk ke tab Sesi
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab">Sesi</span>
                                <span class="pk-tab active">Laporan</span>
                                <span class="pk-tab">Pengumuman</span>
                            </div>
                            <div class="pk-section-label">Daftar Laporan Praktikum</div>
                            <div class="pk-list-row" style="border-left: 3px solid #B45309;">
                                <div class="d-flex justify-content-between align-items-center">
                                    <span class="fw-semibold">Scrapping Web</span>
                                    <span class="pk-badge-asisten">REVISI</span>
                                </div>
                                <div class="d-flex justify-content-between text-muted my-1" style="font-size:0.68rem;">
                                    <span>Versi 1 • 15 Des 2026, 07:33 WIB</span>
                                    <span style="color:#0F5C56;"><i class="bi bi-check-circle"></i> Tepat Waktu</span>
                                </div>
                                <div class="p-2 rounded-2 mb-2" style="background:#F2EFE9; font-size:0.72rem;">
                                    Komentar: Tautan yang dikirim hanya berisikan folder kosong
                                </div>
                                <div class="d-flex justify-content-end gap-2">
                                    <span class="pk-btn-outline"><i class="bi bi-box-arrow-up-right"></i> Buka Tautan</span>
                                    <span class="pk-btn-teal">Kumpul Ulang</span>
                                </div>
                            </div>
                        `
                    },
                    {
                        title: 'Lihat Rincian Nilai & Kehadiran',
                        desc: 'Memantau skor modul yang sudah dinilai beserta persentase kehadiran secara transparan.',
                        screen: `
                            <div class="pk-appbar">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-arrow-left fs-6"></i>
                                    <span class="pk-appbar-title">PBD D31</span>
                                </div>
                                <i class="bi bi-three-dots-vertical"></i>
                            </div>
                            <div class="pk-tabs">
                                <span class="pk-tab">Sesi</span>
                                <span class="pk-tab active">Laporan</span>
                                <span class="pk-tab">Pengumuman</span>
                            </div>
                            <div class="pk-section-label">Ringkasan Evaluasi Mahasiswa</div>
                            <div class="pk-list-row">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <span class="fw-semibold">Scrapping Web</span>
                                    <span class="pk-badge-mhs" style="background:#DDF0EA; color:#0F5C56;">DINILAI: 90,0</span>
                                </div>
                                <div class="text-muted mb-2" style="font-size:0.7rem;">Versi 2 • Dinilai oleh Asisten Praktikum</div>
                                <div class="p-2 rounded-2 d-flex justify-content-between" style="background:#F2EFE9; font-size:0.73rem;">
                                    <span>Kriteria Rubrik: Nilai (100%)</span>
                                    <strong>90,0 / 100</strong>
                                </div>
                            </div>
                        `
                    }
                ]
            }
        };

        let activeRole = 'dosen';
        let activeStep = 0;

        const renderSimulator = () => {
            const currentScenario = scenarios[activeRole];
            const totalSteps = currentScenario.steps.length;
            if (activeStep >= totalSteps) activeStep = 0;

            simRoleBadge.textContent = currentScenario.badge;
            simStepCounter.textContent = `Langkah ${activeStep + 1} dari ${totalSteps}`;

            simStepsContainer.innerHTML = currentScenario.steps.map((step, index) => `
                <button type="button" class="sim-step-card ${index === activeStep ? 'is-active' : ''}" data-step-index="${index}">
                    <div class="d-flex align-items-start gap-2">
                        <span class="sim-step-num mt-1">${index + 1}</span>
                        <div>
                            <div class="fw-bold small mb-1">${step.title}</div>
                            <div class="spotify-muted-text" style="font-size: 0.78rem; line-height: 1.45;">${step.desc}</div>
                        </div>
                    </div>
                </button>
            `).join('');

            simAppScreen.innerHTML = currentScenario.steps[activeStep].screen;

            simStepsContainer.querySelectorAll('.sim-step-card').forEach((card) => {
                card.addEventListener('click', () => {
                    activeStep = Number(card.getAttribute('data-step-index'));
                    renderSimulator();
                });
            });

            simAppScreen.querySelectorAll('[data-rekap-view]').forEach((chip) => {
                chip.addEventListener('click', () => {
                    simAppScreen.querySelectorAll('[data-rekap-view]').forEach((c) => c.classList.remove('active'));
                    chip.classList.add('active');
                    const mode = chip.getAttribute('data-rekap-view');
                    const rincianEl = document.getElementById('pkRekapRincianView');
                    const tabelEl = document.getElementById('pkRekapTabelView');
                    if (rincianEl && tabelEl) {
                        rincianEl.classList.toggle('d-none', mode !== 'rincian');
                        tabelEl.classList.toggle('d-none', mode !== 'tabel');
                    }
                });
            });

            if (simPrevBtn) simPrevBtn.disabled = activeStep === 0;
            if (simNextBtn) {
                simNextBtn.innerHTML = activeStep === totalSteps - 1
                    ? 'Ulangi<i class="bi bi-arrow-counterclockwise ms-1"></i>'
                    : 'Berikutnya<i class="bi bi-arrow-right ms-1"></i>';
            }
        };

        document.querySelectorAll('.sim-role-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.sim-role-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                activeRole = btn.getAttribute('data-sim-role');
                activeStep = 0;
                renderSimulator();
            });
        });

        document.querySelectorAll('.sim-device-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.sim-device-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                const device = btn.getAttribute('data-sim-device');
                if (simDeviceFrame) {
                    simDeviceFrame.classList.toggle('is-tablet', device === 'tablet');
                    simDeviceFrame.classList.toggle('is-phone', device === 'phone');
                }
            });
        });

        if (simPrevBtn) {
            simPrevBtn.addEventListener('click', () => {
                if (activeStep > 0) {
                    activeStep -= 1;
                    renderSimulator();
                }
            });
        }

        if (simNextBtn) {
            simNextBtn.addEventListener('click', () => {
                const totalSteps = scenarios[activeRole].steps.length;
                activeStep = activeStep < totalSteps - 1 ? activeStep + 1 : 0;
                renderSimulator();
            });
        }

        renderSimulator();
    }
});