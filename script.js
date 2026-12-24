"use strict";

/* #####################################################################
   #                                                                   #
   #           ★★★  TARUH GAMBAR KAMU DI BAGIAN INI  ★★★               #
   #                                                                   #
   #  1. Bikin folder "img" di sebelah file index.html                 #
   #  2. Masukin gambar kamu ke folder itu                             #
   #  3. Samain nama gambarmu dengan yang tertulis di bawah            #
   #     (atau ganti tulisannya sesuai nama gambarmu)                  #
   #                                                                   #
   #  Gambar yang belum ada otomatis diganti kotak biru + ikon,        #
   #  jadi web tetap rapi walau gambarnya belum lengkap.               #
   ##################################################################### */

/* ---------- A. GAMBAR SLIDESHOW DI BERANDA (boleh 1 sampai berapa saja) ---------- */
const HERO_IMAGES = [
  { src: 'img/hero-1.jpg', alt: 'Kegiatan mahasiswa UPGRIS 1' },   // <-- GAMBAR BERANDA 1
  { src: 'img/hero-2.jpg', alt: 'Kegiatan mahasiswa UPGRIS 2' },   // <-- GAMBAR BERANDA 2
  { src: 'img/hero-3.jpg', alt: 'Kegiatan mahasiswa UPGRIS 3' },   // <-- GAMBAR BERANDA 3
  { src: 'img/hero-4.jpg', alt: 'Kegiatan mahasiswa UPGRIS 4' }    // <-- GAMBAR BERANDA 4
];

/* ---------- B. LATAR SEKSI KATEGORI (muncul saat kartu BEM / UKM / HIMA disorot) ---------- */
const KATEGORI_BG = {
  J01: 'img/kategori-bem.jpg',    // <-- GAMBAR LATAR BEM
  J02: 'img/kategori-ukm.jpg',    // <-- GAMBAR LATAR UKM
  J03: 'img/kategori-hima.jpg'    // <-- GAMBAR LATAR HIMA
};

/* ---------- C. GAMBAR TIAP ORGANISASI ----------
   foto   = gambar kartu di direktori + sampul saat "Lihat Detail"
   galeri = foto di tab "Galeri foto" (boleh tambah / kurangi)
   berita = isi tab "Berita" (foto = gambar beritanya)
   info   = isi tab "Informasi"                                          */
const MEDIA = {

  /* ==================== BEM UNIVERSITAS ==================== */
  '001': {
    foto: 'img/bem-univ.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/bem-univ-1.jpg', 'img/bem-univ-2.jpg', 'img/bem-univ-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi BEM Universitas di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 BEM Universitas', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/bem-univ-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 BEM Universitas', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/bem-univ-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== BEM FEB ==================== */
  '004': {
    foto: 'img/BEM-FEB.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/bem-feb-1.jpg', 'img/bem-feb-2.jpg', 'img/bem-feb-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi BEM FEB di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 BEM FEB', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/bem-feb-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 BEM FEB', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/bem-feb-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== HIMA PENDIDIKAN INFORMATIKA ==================== */
  '003': {
    foto: 'img/hima-pti.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/hima-pti-1.jpg', 'img/hima-pti-2.jpg', 'img/hima-pti-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi HIMA Pendidikan Informatika di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 HIMA Pendidikan Informatika', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/hima-pti-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 HIMA Pendidikan Informatika', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/hima-pti-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== HIMA INFORMATIKA ==================== */
  '005': {
    foto: 'img/hima-informatika.png',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/hima-informatika-1.jpg', 'img/hima-informatika-2.jpg', 'img/hima-informatika-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi HIMA Informatika di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 HIMA Informatika', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/hima-informatika-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 HIMA Informatika', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/hima-informatika-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM SENI MUSIK ==================== */
  '002': {
    foto: 'img/musik.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/musik-1.jpg', 'img/musik-2.jpg', 'img/musik-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM Seni Musik di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM Seni Musik', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/musik-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM Seni Musik', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/musik-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM FUTSAL ==================== */
  '006': {
    foto: 'img/ukm-futsal.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/futsal-1.jpg', 'img/futsal-2.jpg', 'img/futsal-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM Futsal di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM Futsal', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/futsal-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM Futsal', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/futsal-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM BULU TANGKIS ==================== */
  '007': {
    foto: 'img/ukm-bulutangkis.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/bulutangkis-1.jpg', 'img/bulutangkis-2.jpg', 'img/bulutangkis-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM Bulu Tangkis di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM Bulu Tangkis', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/bulutangkis-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM Bulu Tangkis', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/bulutangkis-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM CATUR ==================== */
  '008': {
    foto: 'img/ukm-catur.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/catur-1.jpg', 'img/catur-2.jpg', 'img/catur-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM Catur di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM Catur', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/catur-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM Catur', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/catur-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM KIAS ==================== */
  '009': {
    foto: 'img/ukm-kias.jpeg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/kias-1.jpg', 'img/kias-2.jpg', 'img/kias-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM KIAS di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM KIAS', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/kias-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM KIAS', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/kias-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM SPENA ==================== */
  '010': {
    foto: 'img/spena.jpg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/spena-1.jpg', 'img/spena-2.jpg', 'img/spena-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM SPENA di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM SPENA', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/spena-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM SPENA', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/spena-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  },

  /* ==================== UKM PENCAK SILAT ==================== */
  '011': {
    foto: 'img/ukm-silat.jpeg',                                          // <-- GAMBAR KARTU + SAMPUL
    galeri: ['img/silat-1.jpg', 'img/silat-2.jpg', 'img/silat-3.jpg'],  // <-- FOTO GALERI
    info: { deskripsi: 'Tulis deskripsi UKM Pencak Silat di sini.', jadwal: '-', lokasi: '-', kontak: '-' },
    berita: [
      { judul: 'Berita 1 UKM Pencak Silat', tanggal: '16 Des 2026', kategori: 'Kegiatan', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/silat-berita-1.jpg' },                           // <-- GAMBAR BERITA 1
      { judul: 'Berita 2 UKM Pencak Silat', tanggal: '16 Des 2026', kategori: 'Informasi', penulis: 'Admin', ringkas: 'Tulis isi berita di sini.', views: 0,
        foto: 'img/silat-berita-2.jpg' }                            // <-- GAMBAR BERITA 2
    ]
  }
};

/* ===================================================================== */
/* ============================ DATABASE =============================== */
/* ===================================================================== */
const initialDB = {
  fakultas: [
    { id_fakultas: 'F01', nama_fakultas: 'FPMIPATI' },
    { id_fakultas: 'F02', nama_fakultas: 'FEB' },
    { id_fakultas: 'F03', nama_fakultas: 'Fakultas Teknik dan Informatika' }],
  program_studi: [
    { id_prodi: 'P01', id_fakultas: 'F01', nama_prodi: 'Pendidikan Informatika' },
    { id_prodi: 'P02', id_fakultas: 'F01', nama_prodi: 'Pendidikan Matematika' },
    { id_prodi: 'P03', id_fakultas: 'F02', nama_prodi: 'Manajemen' },
    { id_prodi: 'P04', id_fakultas: 'F03', nama_prodi: 'Informatika' },
    { id_prodi: 'P05', id_fakultas: 'F02', nama_prodi: 'Akuntansi' }],
  mahasiswa: [
    { nim: '25670055', id_prodi: 'P01', nama_mahasiswa: 'Andi Pratama', angkatan: 2025 },
    { nim: '25670065', id_prodi: 'P02', nama_mahasiswa: 'Sinta Lestari', angkatan: 2025 },
    { nim: '25670075', id_prodi: 'P03', nama_mahasiswa: 'Budi Santoso', angkatan: 2025 },
    { nim: '25670034', id_prodi: 'P04', nama_mahasiswa: 'Rizky Fauzan Hidayat', angkatan: 2025 },
    { nim: '25670085', id_prodi: 'P05', nama_mahasiswa: 'Nadia Putri Maharani', angkatan: 2025 },
    { nim: '24670012', id_prodi: 'P04', nama_mahasiswa: 'Galih Prasetyo', angkatan: 2024 },
    { nim: '24670023', id_prodi: 'P03', nama_mahasiswa: 'Maya Kusuma Dewi', angkatan: 2024 }],
  jenis_organisasi: [
    { id_jenis: 'J01', nama_jenis: 'BEM', keterangan: 'Badan Eksekutif Mahasiswa' },
    { id_jenis: 'J02', nama_jenis: 'UKM', keterangan: 'Unit Kegiatan Mahasiswa' },
    { id_jenis: 'J03', nama_jenis: 'HIMA', keterangan: 'Himpunan Mahasiswa Program Studi' }],
  organisasi: [
    { id_organisasi: '001', id_jenis: 'J01', id_fakultas: null, id_prodi: null, nama_organisasi: 'BEM Universitas', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '002', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM Seni Musik', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '003', id_jenis: 'J03', id_fakultas: 'F01', id_prodi: 'P01', nama_organisasi: 'HIMA Pendidikan Informatika', tingkat_organisasi: 'Program Studi', foto: '' },
    { id_organisasi: '004', id_jenis: 'J01', id_fakultas: 'F02', id_prodi: null, nama_organisasi: 'BEM FEB', tingkat_organisasi: 'Fakultas', foto: '' },
    { id_organisasi: '005', id_jenis: 'J03', id_fakultas: 'F03', id_prodi: 'P04', nama_organisasi: 'HIMA Informatika', tingkat_organisasi: 'Program Studi', foto: '' },
    { id_organisasi: '006', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM Futsal', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '007', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM Bulu Tangkis', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '008', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM Catur', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '009', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM KIAS', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '010', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM SPENA', tingkat_organisasi: 'Universitas', foto: '' },
    { id_organisasi: '011', id_jenis: 'J02', id_fakultas: null, id_prodi: null, nama_organisasi: 'UKM Pencak Silat', tingkat_organisasi: 'Universitas', foto: '' }],
  keanggotaan: [
    { id_anggota: 'A01', nim: '25670055', id_organisasi: '003', tanggal_gabung: '2025-09-15', status_anggota: 'Aktif' },
    { id_anggota: 'A02', nim: '25670055', id_organisasi: '001', tanggal_gabung: '2025-09-20', status_anggota: 'Aktif' },
    { id_anggota: 'A03', nim: '25670065', id_organisasi: '002', tanggal_gabung: '2025-09-18', status_anggota: 'Aktif' },
    { id_anggota: 'A04', nim: '25670075', id_organisasi: '002', tanggal_gabung: '2025-09-10', status_anggota: 'Aktif' },
    { id_anggota: 'A05', nim: '25670075', id_organisasi: '004', tanggal_gabung: '2025-10-01', status_anggota: 'Aktif' },
    { id_anggota: 'A06', nim: '25670034', id_organisasi: '005', tanggal_gabung: '2025-09-12', status_anggota: 'Aktif' },
    { id_anggota: 'A07', nim: '24670012', id_organisasi: '005', tanggal_gabung: '2024-09-14', status_anggota: 'Aktif' },
    { id_anggota: 'A08', nim: '25670085', id_organisasi: '004', tanggal_gabung: '2025-10-05', status_anggota: 'Nonaktif' },
    { id_anggota: 'A09', nim: '25670034', id_organisasi: '001', tanggal_gabung: '2025-09-22', status_anggota: 'Aktif' }],
  jabatan: [
    { id_jabatan: 'JB01', nama_jabatan: 'Ketua', keterangan: 'Pimpinan organisasi' },
    { id_jabatan: 'JB02', nama_jabatan: 'Sekretaris', keterangan: 'Administrasi' },
    { id_jabatan: 'JB03', nama_jabatan: 'Bendahara', keterangan: 'Keuangan' },
    { id_jabatan: 'JB04', nama_jabatan: 'Anggota', keterangan: 'Tanpa jabatan struktural' },
    { id_jabatan: 'JB05', nama_jabatan: 'Wakil Ketua', keterangan: 'Wakil pimpinan' }],
  periode: [
    { id_periode: 'PR01', nama_periode: '2025/2026', tanggal_mulai: '2025-09-01', tanggal_selesai: '2026-08-31' },
    { id_periode: 'PR02', nama_periode: '2026/2027', tanggal_mulai: '2026-09-01', tanggal_selesai: '2027-08-31' }],
  kepengurusan: [
    { id_pengurus: 'PG01', id_anggota: 'A01', id_jabatan: 'JB01', id_periode: 'PR02', tanggal_mulai: '2026-09-01', tanggal_selesai: '2027-08-31' },
    { id_pengurus: 'PG02', id_anggota: 'A02', id_jabatan: 'JB04', id_periode: 'PR02', tanggal_mulai: '2026-09-01', tanggal_selesai: '2027-08-31' },
    { id_pengurus: 'PG03', id_anggota: 'A03', id_jabatan: 'JB02', id_periode: 'PR02', tanggal_mulai: '2026-09-01', tanggal_selesai: '2027-08-31' },
    { id_pengurus: 'PG04', id_anggota: 'A04', id_jabatan: 'JB04', id_periode: 'PR01', tanggal_mulai: '2025-09-01', tanggal_selesai: '2026-08-31' },
    { id_pengurus: 'PG05', id_anggota: 'A05', id_jabatan: 'JB03', id_periode: 'PR02', tanggal_mulai: '2026-09-01', tanggal_selesai: '2027-08-31' },
    { id_pengurus: 'PG06', id_anggota: 'A06', id_jabatan: 'JB01', id_periode: 'PR01', tanggal_mulai: '2025-09-01', tanggal_selesai: '2026-08-31' },
    { id_pengurus: 'PG07', id_anggota: 'A07', id_jabatan: 'JB05', id_periode: 'PR01', tanggal_mulai: '2025-09-01', tanggal_selesai: '2026-08-31' },
    { id_pengurus: 'PG08', id_anggota: 'A09', id_jabatan: 'JB02', id_periode: 'PR02', tanggal_mulai: '2026-09-01', tanggal_selesai: '2027-08-31' }]
};
let db = JSON.parse(JSON.stringify(initialDB));

const JENIS_DESC = {
  J01: 'Lembaga eksekutif mahasiswa di tingkat universitas dan fakultas.',
  J02: 'Wadah minat, bakat, olahraga, dan penalaran mahasiswa.',
  J03: 'Himpunan mahasiswa yang menaungi tiap program studi.'
};

/* ===================================================================== */
/* ============================== HELPER =============================== */
/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const find = (t, k, v) => db[t].find((x) => x[k] === v);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const opts = (arr, v, l) => arr.map((x) => `<option value="${esc(v(x))}">${esc(l(x))}</option>`).join('');

const ICONS = {
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  J01: '<path d="M3 21h18"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M2 10 12 4l10 6z"/>',
  J02: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  J03: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.image}</svg>`;

/* kurva pegas (spring) */
const SPRING_MS = 750;
const SPRING = (() => {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return i === 40 ? 1 : +(1 - Math.exp(-7 * t) * (Math.cos(9 * t) + (7 / 9) * Math.sin(9 * t))).toFixed(4);
  });
  const curve = `linear(${pts.join(',')})`;
  return CSS.supports('animation-timing-function', curve) ? curve : 'cubic-bezier(.22, 1.2, .36, 1)';
})();
document.documentElement.style.setProperty('--spring', SPRING);

/* gambar: kalau file ada tampil, kalau belum ada tetap kotak biru + ikon */
function cekGambar(root) {
  $$('[data-img]', root).forEach((el) => {
    const src = el.dataset.img, im = new Image();
    im.onload = () => { el.style.backgroundImage = `url("${src}")`; el.querySelector('.ph')?.remove(); };
    im.src = src;
  });
}
function getMedia(o) {
  const m = MEDIA[o.id_organisasi] || {};
  return {
    foto: m.foto || o.foto || '',
    galeri: (m.galeri && m.galeri.length) ? m.galeri : ['', '', '', '', '', ''],
    info: m.info || {},
    berita: (m.berita && m.berita.length) ? m.berita : [
      { judul: 'Pendaftaran anggota baru ' + o.nama_organisasi, tanggal: 'Segera', kategori: 'Informasi', ringkas: 'Ini contoh berita. Ganti dengan berita asli di bagian MEDIA pada script.js.', foto: '', penulis: 'Admin' },
      { judul: 'Kegiatan rutin ' + o.nama_organisasi, tanggal: 'Segera', kategori: 'Kegiatan', ringkas: 'Contoh berita kedua. Isi judul, tanggal, ringkasan, dan foto di bagian MEDIA.', foto: '', penulis: 'Admin' }]
  };
}

/* toast */
function toast(msg, type = 'info') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3200);
}

/* scroll mulus buatan sendiri (sama di Windows dan Android) */
let scrollFrame = 0;
function smoothScrollTo(el, duration = 900) {
  cancelAnimationFrame(scrollFrame);
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const targetY = Math.min(el.getBoundingClientRect().top + startY - offset, maxY);
  let t0 = null;
  const step = (now) => {
    if (t0 === null) t0 = now;
    const p = Math.min((now - t0) / duration, 1);
    const e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    window.scrollTo({ top: startY + (targetY - startY) * e, behavior: 'instant' });
    if (p < 1) scrollFrame = requestAnimationFrame(step);
  };
  scrollFrame = requestAnimationFrame(step);
}
['wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => cancelAnimationFrame(scrollFrame), { passive: true }));

/* ===================================================================== */
/* ====================== CHIP + PIL MELUNCUR ========================== */
/* ===================================================================== */
const chipBoxes = [];
function initChips(box, onSelect) {
  const chips = $$('.chip', box);
  const pill = Object.assign(document.createElement('span'), { className: 'chip-pill' });
  const hover = Object.assign(document.createElement('span'), { className: 'chip-hover-pill' });
  [pill, hover].forEach((p) => { p.setAttribute('aria-hidden', 'true'); box.appendChild(p); });
  const place = (p, c) => {
    if (!c) return;
    p.style.width = `${c.offsetWidth}px`;
    p.style.height = `${c.offsetHeight}px`;
    p.style.transform = `translate3d(${c.offsetLeft}px, ${c.offsetTop}px, 0)`;
  };
  box._sync = (instant) => {
    if (instant) pill.style.transition = 'none';
    place(pill, box.querySelector('.chip.is-active'));
    if (instant) { void pill.offsetWidth; pill.style.transition = ''; }
  };
  box._select = (chip, silent) => {
    chips.forEach((c) => { const on = c === chip; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', String(on)); });
    hover.classList.remove('is-visible');
    box._sync();
    if (!silent) onSelect?.(chip);
  };
  chips.forEach((c) => {
    c.addEventListener('click', () => { if (!c.classList.contains('is-active')) box._select(c); });
    c.addEventListener('pointerenter', () => {
      if (c.classList.contains('is-active')) return hover.classList.remove('is-visible');
      place(hover, c); hover.classList.add('is-visible');
    });
  });
  box.addEventListener('pointerleave', () => hover.classList.remove('is-visible'));
  followPointer(box, '.chip',
    (el, x, y) => setVars(el, { '--tx': `${(x - .5) * 6}px`, '--ty': `${(y - .5) * 4}px` }),
    (el) => ['--tx', '--ty'].forEach((k) => el.style.removeProperty(k)));
  chipBoxes.push(box);
  box._sync(true);
}
const setVars = (el, v) => Object.entries(v).forEach(([k, x]) => el.style.setProperty(k, x));
function followPointer(box, selector, move, reset) {
  let current = null;
  const leave = () => { if (current) reset(current); current = null; };
  box.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || calm) return;
    const el = e.target.closest(selector);
    if (el !== current) leave();
    if (!el) return;
    current = el;
    const host = el.offsetParent || document.body;
    const base = host.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - base.left - host.clientLeft - el.offsetLeft) / el.offsetWidth, 0), 1);
    const y = Math.min(Math.max((e.clientY - base.top - host.clientTop - el.offsetTop) / el.offsetHeight, 0), 1);
    move(el, x, y);
  });
  box.addEventListener('pointerleave', leave);
}

/* ===================================================================== */
/* ================================ HERO =============================== */
/* ===================================================================== */
const SLIDE_DELAY = 5000;
const hero = $('#beranda');
let slides = [], dots = [], slideIndex = 0, slideTimer = null, paused = calm;
hero.style.setProperty('--slide-delay', `${SLIDE_DELAY}ms`);

async function initHero() {
  const loaded = await Promise.all(HERO_IMAGES.map((h) => new Promise((res) => {
    const im = new Image(); im.onload = () => res(h); im.onerror = () => res(null); im.src = h.src;
  })));
  const box = $('#slides');
  loaded.filter(Boolean).forEach((h) => {
    const im = document.createElement('img');
    im.className = 'slide'; im.src = h.src; im.alt = ''; im.setAttribute('aria-hidden', 'true');
    box.appendChild(im);
  });
  slides = Array.from(box.children);
  hero.classList.toggle('single', slides.length < 2);
  if (!slides.length) return;
  dots = slides.map((_, i) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'slide-dot'; d.setAttribute('aria-label', `Tampilkan gambar ${i + 1}`);
    d.addEventListener('click', () => { if (i === slideIndex) return; showSlide(i, i > slideIndex ? 1 : -1); playSlides(); });
    $('#slide-dots').appendChild(d);
    return d;
  });
  showSlide(0);
  playSlides();
}
function showSlide(i, dir = 1) {
  if (!slides.length) return;
  const prev = slideIndex;
  slideIndex = (i + slides.length) % slides.length;
  slides.forEach((s, n) => {
    const cur = n === slideIndex, was = n === prev && prev !== slideIndex;
    s.classList.remove('is-active', 'is-leaving', 'anim-next', 'anim-prev');
    s.style.setProperty('--dir', dir);
    if (was) { s.classList.add('is-leaving'); s.setAttribute('aria-hidden', 'true'); }
    else if (cur) {
      void s.offsetWidth;
      s.classList.add('is-active');
      if (prev !== slideIndex) s.classList.add(dir >= 0 ? 'anim-next' : 'anim-prev');
      s.setAttribute('aria-hidden', 'false');
    } else s.setAttribute('aria-hidden', 'true');
  });
  dots.forEach((d, n) => {
    d.classList.remove('is-active'); void d.offsetWidth;
    const on = n === slideIndex; d.classList.toggle('is-active', on); d.setAttribute('aria-current', String(on));
  });
}
function playSlides() {
  clearInterval(slideTimer);
  hero.classList.toggle('is-paused', paused);
  if (!paused && !document.hidden && slides.length > 1) slideTimer = setInterval(() => showSlide(slideIndex + 1, 1), SLIDE_DELAY);
  $('#slide-pause').textContent = paused ? 'Putar' : 'Jeda';
}
$('#slide-pause').addEventListener('click', () => { paused = !paused; playSlides(); });
document.addEventListener('visibilitychange', playSlides);
const stepSlide = (n) => { showSlide(slideIndex + n, n); playSlides(); };
$('#slide-prev').addEventListener('click', () => stepSlide(-1));
$('#slide-next').addEventListener('click', () => stepSlide(1));
let tx = null, ty = null;
hero.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
hero.addEventListener('touchend', (e) => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) stepSlide(dx < 0 ? 1 : -1);
}, { passive: true });

/* ===================================================================== */
/* ============================== RENDER =============================== */
/* ===================================================================== */
let firstStats = true;
function setStat(id, value) {
  const el = $(id);
  if (firstStats && !calm) {
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min((now - t0) / 1100, 1);
      el.textContent = Math.round(value * (1 - Math.pow(1 - t, 4)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else el.textContent = value;
}
function renderStats() {
  setStat('#st-fak', db.fakultas.length);
  setStat('#st-org', db.organisasi.length);
  setStat('#st-mhs', db.mahasiswa.length);
  setStat('#st-png', db.kepengurusan.filter((p) => find('keanggotaan', 'id_anggota', p.id_anggota)?.status_anggota === 'Aktif').length);
  firstStats = false;
}

/* ---- Kategori ---- */
let activeJenis = 'ALL', activeTingkat = 'ALL';
function renderCategories() {
  const box = $('#categories');
  box.innerHTML = db.jenis_organisasi.map((j) => {
    const n = db.organisasi.filter((o) => o.id_jenis === j.id_jenis).length;
    return `<li><button type="button" class="category" data-jenis="${j.id_jenis}">
      <span class="category-name">${icon(j.id_jenis)}${esc(j.nama_jenis)}</span>
      <span class="category-desc">${esc(JENIS_DESC[j.id_jenis] || j.keterangan)}</span>
      <span class="category-count">${n} organisasi</span></button></li>`;
  }).join('');

  const glider = Object.assign(document.createElement('span'), { className: 'category-glider' });
  glider.setAttribute('aria-hidden', 'true');
  box.prepend(glider);
  const move = (li) => {
    if (!li) return;
    glider.style.width = `${li.offsetWidth}px`;
    glider.style.height = `${li.offsetHeight}px`;
    glider.style.transform = `translate3d(${li.offsetLeft}px, ${li.offsetTop - 8}px, 0) scale(1)`;
    glider.classList.add('is-visible');
  };
  $$('li', box).forEach((li) => {
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') move(li); });
    li.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) move(li); });
  });
  box.addEventListener('pointerleave', () => glider.classList.remove('is-visible'));
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) glider.classList.remove('is-visible'); });

  followPointer(box, '.category',
    (el, x, y) => {
      el.classList.add('is-tilting');
      setVars(el, { '--rx': `${(.5 - y) * 12}deg`, '--ry': `${(x - .5) * 12}deg`, '--mx': `${x * 100}%`, '--my': `${y * 100}%` });
    },
    (el) => { el.classList.remove('is-tilting'); ['--rx', '--ry'].forEach((k) => el.style.removeProperty(k)); });
}
function setupCategoryBg() {
  const section = $('#kategori'), box = $('#categories');
  const bg = Object.assign(document.createElement('div'), { className: 'cat-bg' });
  bg.setAttribute('aria-hidden', 'true');
  const imgs = {};
  Object.entries(KATEGORI_BG).forEach(([id, src]) => {
    const im = new Image(); im.alt = ''; im.src = src; imgs[id] = im; bg.appendChild(im);
  });
  section.prepend(bg);
  /* hanya dipakai kalau gambarnya benar-benar ada */
  const ready = (id) => imgs[id] && imgs[id].complete && imgs[id].naturalWidth > 0;
  const show = (id) => {
    const ok = id && ready(id);
    Object.entries(imgs).forEach(([k, im]) => im.classList.toggle('is-active', ok && k === id));
    section.classList.toggle('has-bg', Boolean(ok));
  };
  $$('.category', box).forEach((c) => {
    c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(c.dataset.jenis); });
    c.addEventListener('focus', () => show(c.dataset.jenis));
  });
  box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(null); });
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) show(null); });
  if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
    const vis = new Set();
    const io = new IntersectionObserver((en) => {
      en.forEach((x) => vis[x.isIntersecting ? 'add' : 'delete'](x.target));
      const last = Array.from(vis).pop();
      show(last ? last.dataset.jenis : null);
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('.category', box).forEach((c) => io.observe(c));
  }
}
$('#categories').addEventListener('click', (e) => {
  const btn = e.target.closest('.category');
  if (!btn) return;
  activeJenis = btn.dataset.jenis;
  chipBoxes.find((b) => b.id === 'f-jenis')._select($(`#f-jenis [data-filter="${activeJenis}"]`), true);
  renderOrgs();
  flyToFilter(btn);
  smoothScrollTo($('#direktori'));
});
function flyToFilter(card) {
  if (calm) return;
  const from = card.getBoundingClientRect(), to = $('#f-jenis').getBoundingClientRect();
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const delta = Math.min($('#direktori').getBoundingClientRect().top - offset, maxScroll - window.scrollY);
  const ghost = Object.assign(document.createElement('div'), { className: 'ghost', textContent: card.querySelector('.category-name').textContent });
  ghost.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ghost);
  const box = (r, s) => ({ left: `${r.left}px`, top: `${r.top - s}px`, width: `${r.width}px`, height: `${r.height}px` });
  ghost.animate([box(from, 0), { ...box(to, delta), offset: .85, opacity: 1 }, { ...box(to, delta), opacity: 0 }],
    { duration: 900, easing: 'cubic-bezier(.3, .8, .2, 1)', fill: 'forwards' }).onfinish = () => ghost.remove();
}

/* ---- Direktori (FLIP + masuk bertahap) ---- */
const orgGrid = $('#org-grid');
function renderOrgs() {
  const q = $('#f-q').value.toLowerCase().trim();
  const list = db.organisasi.filter((o) =>
    (activeJenis === 'ALL' || o.id_jenis === activeJenis) &&
    (activeTingkat === 'ALL' || o.tingkat_organisasi === activeTingkat) &&
    (!q || o.nama_organisasi.toLowerCase().includes(q)));

  const before = new Map(Array.from(orgGrid.children, (el) => [el.dataset.key, el.getBoundingClientRect()]));
  orgGrid.innerHTML = list.map((o) => {
    const jn = find('jenis_organisasi', 'id_jenis', o.id_jenis);
    const fak = find('fakultas', 'id_fakultas', o.id_fakultas), pr = find('program_studi', 'id_prodi', o.id_prodi);
    const ang = db.keanggotaan.filter((k) => k.id_organisasi === o.id_organisasi);
    const aktif = ang.filter((k) => k.status_anggota === 'Aktif').length;
    const png = db.kepengurusan.filter((p) => ang.some((a) => a.id_anggota === p.id_anggota)).length;
    const naung = pr ? `${fak.nama_fakultas} • ${pr.nama_prodi}` : fak ? `Fakultas ${fak.nama_fakultas}` : 'Tingkat Universitas';
    const foto = getMedia(o).foto;
    return `<li class="org" data-key="${o.id_organisasi}" data-jenis="${o.id_jenis}">
      <div class="org-img"><div class="org-img-bg" ${foto ? `data-img="${esc(foto)}"` : ''}><span class="ph">${icon(o.id_jenis)}</span></div>
        <span class="jenis-tag">${esc(jn?.nama_jenis)}</span></div>
      <div class="org-body">
        <h3>${esc(o.nama_organisasi)}</h3>
        <span class="kategori">${esc(naung)}</span>
        <dl class="org-stats"><div><dd>${aktif}</dd><dt>Anggota aktif</dt></div><div><dd>${png}</dd><dt>Pengurus</dt></div></dl>
        <button type="button" class="pinjam-btn" data-open="${o.id_organisasi}" data-label="Lihat Detail →" aria-label="Lihat detail ${esc(o.nama_organisasi)}"><span>Lihat Detail →</span></button>
      </div></li>`;
  }).join('');
  cekGambar(orgGrid);
  animateLayout(before);
  $('#org-empty').hidden = list.length > 0;
  $('#org-count').textContent = `${list.length} dari ${db.organisasi.length} organisasi ditampilkan`;
}
function animateLayout(before) {
  if (calm) return;
  let n = 0;
  Array.from(orgGrid.children).forEach((el) => {
    const old = before.get(el.dataset.key);
    if (!old) {
      el.animate([{ opacity: 0, transform: 'translateY(16px) scale(.94)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
        { duration: 480, delay: Math.min(n++ * 45, 300), easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' });
      return;
    }
    const now = el.getBoundingClientRect(), dx = old.left - now.left, dy = old.top - now.top;
    if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }], { duration: SPRING_MS, easing: SPRING });
  });
}
orgGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.org');
  if (card) openOrg(card.dataset.key);
});
$('#f-q').addEventListener('input', renderOrgs);
$('#f-tingkat').addEventListener('change', (e) => { activeTingkat = e.target.value; renderOrgs(); });

/* ---- Tabel kepengurusan dan mahasiswa ---- */
function renderKp() {
  const per = $('#kp-per').value || 'ALL', org = $('#kp-org').value || 'ALL';
  const rows = db.kepengurusan.map((p) => {
    const k = find('keanggotaan', 'id_anggota', p.id_anggota), m = find('mahasiswa', 'nim', k?.nim);
    return { p, k, m, ps: find('program_studi', 'id_prodi', m?.id_prodi), o: find('organisasi', 'id_organisasi', k?.id_organisasi),
      j: find('jabatan', 'id_jabatan', p.id_jabatan), pr: find('periode', 'id_periode', p.id_periode) };
  }).filter((r) => (per === 'ALL' || r.p.id_periode === per) && (org === 'ALL' || r.k?.id_organisasi === org));
  $('#kp-body').innerHTML = rows.map((r) => `<tr><td><b>${r.p.id_pengurus}</b></td><td>${esc(r.pr?.nama_periode)}</td><td>${esc(r.o?.nama_organisasi)}</td>
    <td><span class="tag">${esc(r.j?.nama_jabatan)}</span></td><td>${esc(r.m?.nama_mahasiswa)}</td><td><code>${r.m?.nim}</code> • ${esc(r.ps?.nama_prodi)}</td>
    <td>${statusBadge(r.k?.status_anggota)}</td></tr>`).join('') || '<tr><td colspan="7" class="none">Tidak ada data.</td></tr>';
}
const statusBadge = (s) => `<span class="badge ${s === 'Aktif' ? 'aktif' : 'nonaktif'}">${esc(s)}</span>`;
function renderMhs() {
  const q = $('#m-q').value.toLowerCase().trim();
  const list = db.mahasiswa.filter((m) => !q || m.nim.includes(q) || m.nama_mahasiswa.toLowerCase().includes(q));
  $('#m-body').innerHTML = list.map((m) => {
    const ps = find('program_studi', 'id_prodi', m.id_prodi);
    const orgs = db.keanggotaan.filter((k) => k.nim === m.nim)
      .map((k) => `<span class="chipmini ${k.status_anggota === 'Aktif' ? '' : 'off'}">${esc(find('organisasi', 'id_organisasi', k.id_organisasi)?.nama_organisasi)}</span>`).join('');
    return `<tr><td><b>${m.nim}</b></td><td>${esc(m.nama_mahasiswa)}</td><td>${esc(ps?.nama_prodi)}</td>
      <td>${esc(find('fakultas', 'id_fakultas', ps?.id_fakultas)?.nama_fakultas)}</td><td>${m.angkatan}</td><td>${orgs || '<i>Belum bergabung</i>'}</td></tr>`;
  }).join('') || '<tr><td colspan="6" class="none">Tidak ditemukan.</td></tr>';
}
$('#kp-per').addEventListener('change', renderKp);
$('#kp-org').addEventListener('change', renderKp);
$('#m-q').addEventListener('input', renderMhs);

/* ---- Isi dropdown ---- */
function fillSelect(sel, html) {
  const v = sel.value;
  sel.innerHTML = html;
  if (v && Array.from(sel.options).some((o) => o.value === v)) sel.value = v;
}
const F = { mhs: $('#f-mhs'), ang: $('#f-ang'), png: $('#f-png'), org: $('#f-org') };
function fillForms() {
  fillSelect($('#kp-per'), '<option value="ALL">Semua periode</option>' + opts(db.periode, (p) => p.id_periode, (p) => p.nama_periode));
  fillSelect($('#kp-org'), '<option value="ALL">Semua organisasi</option>' + opts(db.organisasi, (o) => o.id_organisasi, (o) => o.nama_organisasi));
  fillSelect(F.mhs.elements.prodi, opts(db.program_studi, (p) => p.id_prodi, (p) => `${p.nama_prodi} (${find('fakultas', 'id_fakultas', p.id_fakultas).nama_fakultas})`));
  fillSelect(F.ang.elements.nim, opts(db.mahasiswa, (m) => m.nim, (m) => `${m.nim} — ${m.nama_mahasiswa}`));
  fillSelect(F.ang.elements.org, opts(db.organisasi, (o) => o.id_organisasi, (o) => o.nama_organisasi));
  fillSelect(F.png.elements.anggota, opts(db.keanggotaan, (k) => k.id_anggota,
    (k) => `${k.id_anggota} • ${find('mahasiswa', 'nim', k.nim)?.nama_mahasiswa} — ${find('organisasi', 'id_organisasi', k.id_organisasi)?.nama_organisasi} [${k.status_anggota}]`));
  fillSelect(F.png.elements.jabatan, opts(db.jabatan, (j) => j.id_jabatan, (j) => j.nama_jabatan));
  fillSelect(F.png.elements.periode, opts(db.periode, (p) => p.id_periode, (p) => p.nama_periode));
  fillSelect(F.org.elements.jenis, opts(db.jenis_organisasi, (j) => j.id_jenis, (j) => `${j.nama_jenis} — ${j.keterangan}`));
  fillSelect(F.org.elements.fak, opts(db.fakultas, (f) => f.id_fakultas, (f) => f.nama_fakultas));
  fillProdiOrg();
}
function fillProdiOrg() {
  fillSelect(F.org.elements.prodi, opts(db.program_studi.filter((p) => p.id_fakultas === F.org.elements.fak.value), (p) => p.id_prodi, (p) => p.nama_prodi));
}
function tingkatChange() {
  const t = F.org.elements.tingkat.value;
  $('[data-when="fak"]', F.org).hidden = t === 'Universitas';
  $('[data-when="prodi"]', F.org).hidden = t !== 'Program Studi';
}
F.org.elements.tingkat.addEventListener('change', tingkatChange);
F.org.elements.fak.addEventListener('change', fillProdiOrg);

function renderQuick() {
  const box = $('#quick'), top = box.scrollTop;
  box.innerHTML = db.keanggotaan.map((k) => `<div class="quick-row"><div class="who">
    <b>${k.id_anggota} • ${esc(find('mahasiswa', 'nim', k.nim)?.nama_mahasiswa)}</b><span>${esc(find('organisasi', 'id_organisasi', k.id_organisasi)?.nama_organisasi)}</span></div>
    <button type="button" class="status-btn ${k.status_anggota === 'Aktif' ? 'aktif' : 'nonaktif'}" data-id="${k.id_anggota}" aria-label="Ubah status ${k.id_anggota}">${k.status_anggota}</button></div>`).join('');
  box.scrollTop = top;
}
$('#quick').addEventListener('click', (e) => {
  const b = e.target.closest('.status-btn');
  if (!b) return;
  const k = find('keanggotaan', 'id_anggota', b.dataset.id);
  k.status_anggota = k.status_anggota === 'Aktif' ? 'Nonaktif' : 'Aktif';
  refreshAll();
  toast(`Status ${k.id_anggota} berubah menjadi ${k.status_anggota}`, 'ok');
});

function refreshAll() {
  renderStats(); renderCategories_counts(); fillForms();
  renderOrgs(); renderKp(); renderMhs(); renderQuick();
}
function renderCategories_counts() {
  $$('#categories .category').forEach((c) => {
    const n = db.organisasi.filter((o) => o.id_jenis === c.dataset.jenis).length;
    c.querySelector('.category-count').textContent = `${n} organisasi`;
  });
}

/* ===================================================================== */
/* ======================== FORM + VALIDASI ============================ */
/* ===================================================================== */
const hariIni = () => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
function bindForm(form, rules, submit) {
  const out = $('.form-result', form);
  const check = (name) => {
    const f = form.elements[name], msg = rules[name](f.value, form);
    $(`.error[data-for="${name}"]`, form).textContent = msg;
    f.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };
  Object.keys(rules).forEach((n) => {
    const f = form.elements[n];
    f.addEventListener('blur', () => check(n));
    const again = () => { if (f.getAttribute('aria-invalid') === 'true') check(n); };
    f.addEventListener('input', again); f.addEventListener('change', again);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    out.textContent = ''; out.classList.remove('is-bad');
    if (!Object.keys(rules).map(check).every(Boolean)) { $('[aria-invalid="true"]', form)?.focus(); return; }
    const r = submit(form);
    out.textContent = r.msg; out.classList.toggle('is-bad', !r.ok);
    toast(r.msg, r.ok ? 'ok' : 'bad');
    if (r.ok) { form.reset(); $$('[aria-invalid]', form).forEach((x) => x.removeAttribute('aria-invalid')); tingkatChange(); refreshAll(); }
  });
}
const wajib = (label) => (v) => (!String(v).trim() ? `${label} wajib diisi.` : '');

bindForm(F.mhs, {
  nim: (v) => !/^\d{6,10}$/.test(v.trim()) ? 'NIM berupa angka, 6 sampai 10 digit.' : '',
  angkatan: (v) => (+v < 2000 || +v > 2100) ? 'Isi angkatan antara 2000 dan 2100.' : '',
  nama: (v) => v.trim().length < 3 ? 'Isi nama lengkap, minimal 3 huruf.' : '',
  prodi: wajib('Program studi')
}, (f) => {
  const nim = f.elements.nim.value.trim();
  if (find('mahasiswa', 'nim', nim)) return { ok: false, msg: `Gagal: NIM ${nim} sudah terdaftar.` };
  db.mahasiswa.push({ nim, id_prodi: f.elements.prodi.value, nama_mahasiswa: f.elements.nama.value.trim(), angkatan: +f.elements.angkatan.value });
  f.elements.angkatan.defaultValue = f.elements.angkatan.value;
  return { ok: true, msg: 'Mahasiswa berhasil ditambahkan.' };
});

bindForm(F.ang, {
  nim: wajib('Mahasiswa'), org: wajib('Organisasi'), tanggal: wajib('Tanggal gabung'), status: wajib('Status')
}, (f) => {
  const { nim, org, tanggal, status } = Object.fromEntries(['nim', 'org', 'tanggal', 'status'].map((n) => [n, f.elements[n].value]));
  if (db.keanggotaan.some((k) => k.nim === nim && k.id_organisasi === org && k.status_anggota === 'Aktif'))
    return { ok: false, msg: 'Ditolak: mahasiswa ini sudah menjadi anggota Aktif di organisasi tersebut.' };
  const id = 'A' + String(db.keanggotaan.length + 1).padStart(2, '0');
  db.keanggotaan.push({ id_anggota: id, nim, id_organisasi: org, tanggal_gabung: tanggal, status_anggota: status });
  return { ok: true, msg: `Keanggotaan ${id} berhasil didaftarkan.` };
});

bindForm(F.png, {
  anggota: wajib('Anggota'), jabatan: wajib('Jabatan'), periode: wajib('Periode')
}, (f) => {
  const ang = find('keanggotaan', 'id_anggota', f.elements.anggota.value);
  if (ang?.status_anggota !== 'Aktif') return { ok: false, msg: 'Aturan F ditolak: anggota Nonaktif tidak bisa jadi pengurus.' };
  const per = find('periode', 'id_periode', f.elements.periode.value);
  const id = 'PG' + String(db.kepengurusan.length + 1).padStart(2, '0');
  db.kepengurusan.push({ id_pengurus: id, id_anggota: ang.id_anggota, id_jabatan: f.elements.jabatan.value, id_periode: per.id_periode, tanggal_mulai: per.tanggal_mulai, tanggal_selesai: per.tanggal_selesai });
  return { ok: true, msg: `Pengurus ${id} ditetapkan untuk periode ${per.nama_periode}.` };
});

bindForm(F.org, {
  jenis: wajib('Kategori'), tingkat: wajib('Tingkat'),
  nama: (v) => v.trim().length < 3 ? 'Isi nama organisasi, minimal 3 huruf.' : '',
  foto: () => '',
  fak: (v, f) => f.elements.tingkat.value !== 'Universitas' && !v ? 'Pilih fakultas.' : '',
  prodi: (v, f) => f.elements.tingkat.value === 'Program Studi' && !v ? 'Pilih program studi.' : ''
}, (f) => {
  const t = f.elements.tingkat.value, nama = f.elements.nama.value.trim();
  if (db.organisasi.some((o) => o.nama_organisasi.toLowerCase() === nama.toLowerCase())) return { ok: false, msg: `Gagal: organisasi "${nama}" sudah ada.` };
  const id = String(db.organisasi.length + 1).padStart(3, '0');
  db.organisasi.push({ id_organisasi: id, id_jenis: f.elements.jenis.value, id_fakultas: t === 'Universitas' ? null : f.elements.fak.value,
    id_prodi: t === 'Program Studi' ? f.elements.prodi.value : null, nama_organisasi: nama, tingkat_organisasi: t, foto: f.elements.foto.value.trim() });
  return { ok: true, msg: `Organisasi "${nama}" ditambahkan.` };
});

/* tab form kelola */
function openTab(name) {
  const box = $('#k-tabs');
  box._select($(`[data-tab="${name}"]`, box), true);
  showPanel(name);
}
function showPanel(name) {
  $$('[data-panel]').forEach((p) => {
    const on = p.dataset.panel === name;
    p.hidden = !on; p.classList.remove('panel-in');
    if (on) { void p.offsetWidth; p.classList.add('panel-in'); }
  });
}
$$('[data-open-tab]').forEach((a) => a.addEventListener('click', () => openTab(a.dataset.openTab)));


/* ===================================================================== */
/* ============================== MODAL ================================ */
/* ===================================================================== */
let openedModal = null, lastFocus = null;
function openModal(m, from) {
  lastFocus = from || document.activeElement;
  openedModal = m;
  m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => $('.modal-close', m)?.focus({ preventScroll: true }), 50);
}
function closeModal() {
  if (!openedModal) return;
  openedModal.classList.remove('is-open'); openedModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  openedModal = null;
  lastFocus?.focus?.({ preventScroll: true });
}
$$('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); }));
document.addEventListener('keydown', (e) => {
  if (!openedModal) return;
  if (e.key === 'Escape') return closeModal();
  if (e.key !== 'Tab') return;
  const f = $$('button, a[href], input, select, [tabindex]:not([tabindex="-1"])', openedModal).filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

const mdTabs = $('#md-tabs');
function showModalTab(name) {
  $$('[data-tab-panel]').forEach((p) => {
    const on = p.dataset.tabPanel === name;
    p.hidden = !on; p.classList.remove('is-in');
    if (on) { void p.offsetWidth; p.classList.add('is-in'); }
  });
}
function openOrg(id) {
  const o = find('organisasi', 'id_organisasi', id), jn = find('jenis_organisasi', 'id_jenis', o.id_jenis), m = getMedia(o), inf = m.info;
  $('#md-badge').textContent = `${jn.nama_jenis} • ${jn.keterangan}`;
  $('#md-title').textContent = o.nama_organisasi;
  $('#md-sub').textContent = 'Tingkat ' + o.tingkat_organisasi;
  const cover = $('#md-cover');
  cover.style.backgroundImage = '';
  if (m.foto) cover.dataset.img = m.foto; else delete cover.dataset.img;

  $('#md-news').innerHTML = m.berita.map((b, i) => `<li class="news" style="--i:${i}">
    <div class="news-img" ${b.foto ? `data-img="${esc(b.foto)}"` : ''}><span class="ph">${icon('image')}</span></div>
    <div class="news-body"><div class="news-meta"><span class="avatar">${esc((b.penulis || 'A')[0])}</span>
      <div><b>${esc(b.penulis || 'Admin')}</b><small>${esc(b.tanggal || '')} · <em>${esc(b.kategori || 'Berita')}</em></small></div></div>
      <h3>${esc(b.judul)}</h3><p>${esc(b.ringkas || '')}</p></div>
    <div class="news-foot"><span>${b.views ?? 0} dilihat</span><span>Baca · Bagikan</span></div></li>`).join('');

  const rows = [['Tentang', inf.deskripsi || `${o.nama_organisasi} adalah organisasi kemahasiswaan UPGRIS. Isi deskripsi di bagian MEDIA pada script.js.`],
    ['Jadwal', inf.jadwal || '-'], ['Lokasi', inf.lokasi || '-'], ['Kontak', inf.kontak || '-']];
  $('#md-info').innerHTML = rows.map((r) => `<div class="info-row"><small>${r[0]}</small>${esc(r[1])}</div>`).join('');
  $('#md-gal').innerHTML = m.galeri.map((g, i) => `<li style="--i:${i}"><div class="gal-tile" ${g ? `data-img="${esc(g)}"` : ''}><span class="ph">${icon('image')}</span></div></li>`).join('');

  const ang = db.keanggotaan.filter((k) => k.id_organisasi === id);
  $('#md-ang').innerHTML = ang.map((k) => `<tr><td>${k.id_anggota}</td><td>${k.nim}</td><td>${esc(find('mahasiswa', 'nim', k.nim)?.nama_mahasiswa)}</td><td>${k.tanggal_gabung}</td><td>${statusBadge(k.status_anggota)}</td></tr>`).join('') || '<tr><td colspan="5" class="none">Belum ada anggota.</td></tr>';
  const png = db.kepengurusan.filter((p) => ang.some((a) => a.id_anggota === p.id_anggota));
  $('#md-png').innerHTML = png.map((p) => {
    const mh = find('mahasiswa', 'nim', find('keanggotaan', 'id_anggota', p.id_anggota)?.nim);
    return `<tr><td>${esc(find('periode', 'id_periode', p.id_periode)?.nama_periode)}</td><td><span class="tag">${esc(find('jabatan', 'id_jabatan', p.id_jabatan)?.nama_jabatan)}</span></td><td>${esc(mh?.nama_mahasiswa)}</td><td>${mh?.nim}</td></tr>`;
  }).join('') || '<tr><td colspan="4" class="none">Belum ada pengurus.</td></tr>';

  const first = $('.chip', mdTabs);
  mdTabs._select(first, true); showModalTab('news');
  openModal($('#orgModal'), document.activeElement);
  cekGambar($('#orgModal'));
  requestAnimationFrame(() => mdTabs._sync(true));
}

/* ===================================================================== */
/* ====================== NAVIGASI + ANIMASI SCROLL ==================== */
/* ===================================================================== */
const toggle = $('.nav-toggle'), nav = $('#menu');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); });
const tutupMenu = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
nav.addEventListener('click', (e) => { if (e.target.closest('a')) tutupMenu(); });
document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) tutupMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { tutupMenu(); toggle.focus(); } });

const navLinks = $$('a', nav);
const line = Object.assign(document.createElement('span'), { className: 'magic-line' });
line.setAttribute('aria-hidden', 'true'); nav.appendChild(line);
let currentLink = null;
function moveLine(link) {
  line.style.opacity = link ? '1' : '0';
  if (!link) return;
  line.style.width = `${link.offsetWidth}px`;
  line.style.translate = `${link.offsetLeft}px 0`;
}
function spy() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  currentLink = atBottom ? navLinks[navLinks.length - 1]
    : navLinks.filter((a) => $(a.hash).getBoundingClientRect().top <= window.innerHeight * .4).pop() || null;
  navLinks.forEach((a) => a.classList.toggle('is-current', a === currentLink));
  if (!nav.matches(':hover, :focus-within')) moveLine(currentLink);
}
navLinks.forEach((a) => { a.addEventListener('mouseenter', () => moveLine(a)); a.addEventListener('focus', () => moveLine(a)); });
nav.addEventListener('mouseleave', () => moveLine(currentLink));
nav.addEventListener('focusout', (e) => { if (!nav.contains(e.relatedTarget)) moveLine(currentLink); });
window.addEventListener('scroll', spy, { passive: true });
window.addEventListener('resize', () => { spy(); chipBoxes.forEach((b) => b._sync(true)); });

function revealOnScroll() {
  if (calm || !('IntersectionObserver' in window)) return;
  const items = $$('.band h2, .categories li, .tools-controls, .table-wrap, .kelola-grid > .box');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target; io.unobserve(el); el.classList.add('is-visible');
      el.addEventListener('transitionend', function done(ev) {
        if (ev.target !== el || ev.propertyName !== 'opacity') return;
        el.classList.remove('reveal', 'is-visible'); el.removeEventListener('transitionend', done);
      });
    });
  }, { threshold: 0.1 });
  items.forEach((el) => {
    const order = Array.from(el.parentElement.children).indexOf(el);
    if (el.matches('article, li, .box')) el.style.setProperty('--delay', `${order * 0.1}s`);
    el.classList.add('reveal'); io.observe(el);
  });
}

/* ===================================================================== */
/* =============================== MULAI =============================== */
/* ===================================================================== */
renderCategories();
setupCategoryBg();
initChips($('#f-jenis'), (chip) => { activeJenis = chip.dataset.filter; renderOrgs(); });
initChips($('#k-tabs'), (chip) => showPanel(chip.dataset.tab));
initChips(mdTabs, (chip) => showModalTab(chip.dataset.tab));
renderStats(); fillForms(); renderOrgs(); renderKp(); renderMhs(); renderQuick();
tingkatChange();
initHero();
revealOnScroll();
document.fonts.ready.then(() => { spy(); chipBoxes.forEach((b) => b._sync(true)); });
spy();