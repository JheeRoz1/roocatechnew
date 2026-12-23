/* ====== DAFTAR PORTOFOLIO: UBAH DI SINI ======
   Tambah project: salin satu blok { ... }, tempel di bawahnya, lalu ganti isinya.
   gambar  nama file di folder img/portofolio (ukuran 1280 x 800). Kosongkan '' untuk memakai sampul nama.
   alur    langkah cara kerjanya, satu baris satu langkah. Boleh dihapus.
   alat    teknologi yang dipakai. Boleh dihapus.
   lebar   true = kartu selebar halaman. */
const KARYA = [
  {
    nama: 'The Grantage Hotel & Sky Lounge',
    jenis: 'Website',
    isi: 'Website hotel di BSD Serpong, dekat ICE BSD. Tamu bisa melihat tiga tipe kamar suite, ruang meeting dan acara, fasilitas, galeri, serta blog, lalu mencari kamar kosong langsung dari halaman depan.',
    alur: [
      'Tamu memilih tanggal dan jumlah orang di bilah pencarian, lalu mesin reservasi Exely mencarikan kamarnya.',
      'Setelah kamar dipilih, pembayaran diproses secara online lewat payment gateway DOKU.',
      'Setiap tipe kamar punya halaman sendiri berisi ukuran, fasilitas, dan tombol pesan ke WhatsApp hotel.',
      'Untuk meeting, pernikahan, dan acara, tamu melihat pilihan ruang lalu menghubungi bagian reservasi.',
      'Artikel blog dan halaman seputar ICE BSD membantu hotel ditemukan di Google, dan unggahan Instagram tampil di halaman depan.'
    ],
    alat: 'WordPress, Divi, Exely, DOKU, Google Analytics, WhatsApp',
    gambar: 'grantage.jpg',
    link: 'https://thegrantagehotel.com/',
    tombol: 'Buka thegrantagehotel.com',
    lebar: true
  },
  {
    nama: 'Ienhub',
    jenis: 'Website',
    isi: 'Portal berita Islam yang memuat berita, kolom opini, catatan perjalanan, dan galeri foto. Setiap jenis tulisan punya bagiannya sendiri, jadi pembaca mudah menemukan yang dicari.',
    alur: [
      'Berita terbaru tampil bergantian di bagian paling atas halaman depan.',
      'Di bawahnya, tulisan dikelompokkan menjadi berita, kolom, perjalanan, dan galeri.',
      'Setiap tulisan punya halaman dan alamat sendiri, sehingga mudah dibagikan dan ditemukan di Google.'
    ],
    alat: 'Laravel, PHP, Tailwind CSS, Vite',
    gambar: 'ienhub.jpg',
    link: 'https://ienhub.com/',
    tombol: 'Buka ienhub.com'
  },
  {
    nama: 'Servistama Pro',
    jenis: 'Website',
    isi: 'Company profile PT Servistama Pro Indonesia, dealer servis resmi mesin pertambangan XCMG. Isinya profil perusahaan, layanan suku cadang, servis, dan pelatihan operator, sampai lowongan kerja.',
    alur: [
      'Calon klien mengenal perusahaan lewat halaman profil, layanan, dan galeri proyek.',
      'Kalau tertarik, mereka mengisi formulir kontak atau langsung chat lewat tombol WhatsApp.',
      'Pelamar kerja melihat posisi yang dibuka di halaman karier, lalu mengirim CV dari sana.'
    ],
    alat: 'WordPress, Elementor, Contact Form 7, WhatsApp',
    gambar: 'servistama.jpg',
    link: 'https://www.servistamapro.com/',
    tombol: 'Buka servistamapro.com'
  },
  {
    nama: 'MUTU',
    jenis: 'Website',
    isi: 'Company profile PT Mahadaya Unggul Traktor Nusantara untuk sektor industri dan tambang, berupa landing page dengan katalog produk digital.',
    alur: [
      'Halaman depan langsung memberi dua pilihan: melihat katalog atau menghubungi perusahaan.',
      'Pengunjung menelusuri produk di katalog digital, tanpa perlu meminta brosur lebih dulu.',
      'Halaman layanan dan blog memberi penjelasan tambahan sebelum mereka menghubungi lewat halaman kontak.'
    ],
    gambar: 'mutu.jpg',
    link: 'https://mutu-id.com/',
    tombol: 'Buka mutu-id.com'
  },
  {
    nama: 'WiseGetCode',
    jenis: 'Website',
    isi: 'Untuk satu rumah yang memakai akun streaming seperti Netflix. Setiap orang bisa melihat kode masuknya sendiri, tanpa menunggu pemilik akun meneruskan email. Proyek freelance yang saya kerjakan sendiri, dari baris kode pertama sampai online, sekitar tiga minggu.',
    alur: [
      'Pemilik akun menghubungkan kotak masuk Microsoft lewat login resmi (OAuth), jadi aplikasi tidak pernah butuh kata sandi.',
      'Anggota rumah masuk ke portal memakai token dari pemilik akun.',
      'Aplikasi membaca email yang masuk, lalu menampilkan kode hanya kepada orang yang berhak.',
      'Email sensitif, seperti kode untuk mengubah akun, otomatis ditahan.'
    ],
    alat: 'Next.js, TypeScript, Cloudflare Workers, D1, R2, Workers AI, Microsoft Graph API',
    gambar: 'wisegetcode.jpg',
    link: 'https://wisegetcode.com/',
    tombol: 'Buka wisegetcode.com'
  },
  {
    nama: 'Shioping',
    jenis: 'Android dan iOS',
    isi: 'Aplikasi marketplace untuk Android dan iOS. Pembeli bisa mencari produk, membayar, chat dengan penjual secara real-time, dan mendapat notifikasi push.',
    alur: [
      'Pembeli mencari produk lewat kata kunci, foto, atau kategori, lalu bertanya ke penjual lewat chat.',
      'Saat checkout, pembeli memilih kurir dan membayar dengan QRIS, transfer bank, atau COD.',
      'Notifikasi push dikirim lewat Firebase Cloud Messaging, dan perjalanan paket bisa dilacak di aplikasi.',
      'Satu kode Flutter berjalan di Android dan iOS, tersambung ke server lewat REST API.'
    ],
    alat: 'Flutter, REST API, Firebase Cloud Messaging',
    gambar: 'shioping.jpg',
    link: 'https://apps.apple.com/id/app/shioping/id6757153938',
    tombol: 'Lihat di App Store',
    lebar: true
  }
];

/* Skripsi dan tugas. Gambar disimpan di img/portofolio/skripsi.
   Hapus nama dan NIM dari gambar SEBELUM dimasukkan ke folder itu. */
const AKADEMIK = [
  {
    prodi: 'Ilmu Hukum',
    jenis: 'Skripsi',
    fakultas: 'Fakultas Hukum',
    kampus: 'Universitas Pamulang',
    gambar: 'hukum.png'
  },
  {
    prodi: 'Sastra Inggris',
    jenis: 'Thesis',
    fakultas: 'Fakultas Humaniora',
    kampus: 'UIN Maulana Malik Ibrahim Malang',
    gambar: 'sastra-inggris.png'
  },
  {
    prodi: 'Psikologi',
    jenis: 'Skripsi',
    fakultas: 'Fakultas Psikologi',
    kampus: 'Universitas Merdeka Malang',
    gambar: 'psikologi.png'
  },
  {
    prodi: 'Bisnis Digital',
    jenis: 'Tugas studi kasus',
    fakultas: 'Fakultas Ekonomi dan Bisnis',
    kampus: 'Universitas Telkom, Bandung',
    gambar: 'bisnis-digital.png'
  },
  {
    prodi: 'Manajemen',
    jenis: 'Skripsi',
    fakultas: 'Fakultas Ekonomi dan Bisnis',
    kampus: 'Universitas Riau Kepulauan, Batam',
    gambar: 'manajemen.png'
  },
  {
    prodi: 'Hospitality dan Pariwisata',
    jenis: 'Skripsi',
    fakultas: 'Fakultas Ilmu Sosial dan Humaniora',
    kampus: 'Universitas Bunda Mulia, Jakarta',
    gambar: 'pariwisata.png'
  },
  {
    prodi: 'Teknik Informatika',
    jenis: 'Tugas akhir',
    fakultas: 'Sekolah Teknik Elektro dan Informatika',
    kampus: 'Institut Teknologi Bandung',
    gambar: 'informatika.png'
  }
];
