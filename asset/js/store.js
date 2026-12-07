import { USE_FIREBASE, firebaseConfig } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';

const STORAGE_KEY = 'smpn02_nalumsari_db_v2';
const DOC_COLLECTION = 'sekolah_portal';
const DOC_ID = 'smpn02nalumsari_data';

export const DEFAULT_DATA = {
  settings: {
    namaSekolah: 'SMP Negeri 02 Nalumsari',
    tagline: 'Unggul dalam Prestasi, Santun dalam Budi Pekerti, Berwawasan Lingkungan',
    deskripsiHero: 'Mewujudkan generasi pelajar Pancasila yang cerdas, berkarakter, adaptif terhadap teknologi, dan siap menghadapi tantangan masa depan di Kecamatan Nalumsari, Kabupaten Jepara.',
    heroImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80',
    npsn: '20318345',
    akreditasi: 'A (Unggul)',
    status: 'Negeri',
    alamat: 'Jl. Raya Nalumsari - Jepara, Kec. Nalumsari, Kabupaten Jepara, Jawa Tengah 59466',
    telepon: '(0291) 4256789',
    whatsapp: '6281234567890',
    email: 'info@smpn02nalumsari.sch.id',
    jamLayanan: 'Senin - Kamis: 07.00 - 15.00 WIB | Jumat: 07.00 - 11.30 WIB',
    mapsEmbed: 'https://www.google.com/maps?q=Nalumsari,Jepara,Jawa+Tengah&output=embed',
    stats: {
      siswa: '648',
      guru: '42',
      ekskul: '16',
      akreditasi: 'A'
    },
    kepsek: {
      nama: 'Drs. H. Ahmad Sudrajat, M.Pd.',
      nip: '19680512 199412 1 003',
      foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      sambutanSingkat: 'Selamat datang di portal digital resmi SMP Negeri 02 Nalumsari. Website ini hadir sebagai jendela informasi transparan bagi siswa, orang tua, dan masyarakat.',
      sambutanLengkap: 'Assalamu’alaikum Warahmatullahi Wabarakatuh.\n\nPuji syukur ke hadirat Allah SWT atas segala limpahan rahmat-Nya. Di era transformasi digital saat ini, SMP Negeri 02 Nalumsari berkomitmen menghadirkan layanan pendidikan yang berkualitas, inklusif, dan berbasis karakter Profil Pelajar Pancasila.\n\nMelalui website resmi ini, seluruh pemangku kepentingan dapat mengakses perkembangan kegiatan akademik, prestasi peserta didik, agenda kesiswaan, hingga informasi Penerimaan Peserta Didik Baru (PPDB) secara cepat dan akurat. Mari bersinergi mencetak generasi penerus bangsa yang membanggakan Jepara dan Indonesia.'
    },
    sejarah: 'SMP Negeri 02 Nalumsari didirikan untuk memperluas akses pendidikan menengah pertama yang bermutu bagi masyarakat wilayah Kecamatan Nalumsari dan sekitarnya. Sejak berdiri, sekolah ini terus bertransformasi baik dari segi sarana prasarana pembelajaran berbasis digital maupun pembinaan karakter dan prestasi siswa di tingkat kabupaten hingga provinsi.',
    visi: 'Terwujudnya Peserta Didik yang Beriman, Bertakwa, Berakhlak Mulia, Berprestasi, Kreatif, dan Peduli Lingkungan.',
    misi: [
      'Menanamkan keimanan dan ketakwaan melalui pembiasaan ibadah dan budaya religius di sekolah.',
      'Melaksanakan pembelajaran aktif, inovatif, dan berdiferensiasi sesuai Kurikulum Merdeka.',
      'Mengembangkan potensi akademik dan non-akademik siswa melalui pembinaan olimpiade dan ekstrakurikuler.',
      'Membentuk karakter disiplin, gotong royong, dan sopan santun dalam kehidupan sehari-hari.',
      'Mewujudkan lingkungan sekolah yang bersih, hijau, sehat, dan ramah anak.'
    ],
    tataTertib: [
      'Siswa hadir di sekolah selambat-lambatnya pukul 06.55 WIB sebelum bel masuk berbunyi.',
      'Mengenakan seragam sekolah lengkap sesuai jadwal hari (OSIS, Identitas/Batik, Pramuka, Olahraga).',
      'Menjaga kebersihan kelas, taman sekolah, serta dilarang membuang sampah sembarangan.',
      'Penggunaan ponsel/gawai di lingkungan sekolah hanya diperbolehkan saat jam pembelajaran atas izin guru mapel.',
      'Menjunjung tinggi sikap hormat kepada guru, tenaga kependidikan, dan sesama teman.'
    ],
    ppdb: {
      aktif: true,
      tahunAjaran: '2026/2027',
      bannerText: 'PPDB SMPN 02 Nalumsari Tahun Ajaran 2026/2027 Telah Dibuka! Cek Jalur & Jadwal Pendaftaran.',
      kuota: '224 Siswa (7 Rombongan Belajar)',
      jadwal: 'Gelombang Utama: 15 - 25 Juni 2026 | Daftar Ulang: 29 - 30 Juni 2026',
      alur: [
        'Calon peserta didik menyiapkan berkas persyaratan asli dan fotokopi.',
        'Melakukan pengajuan akun & verifikasi berkas secara online/offline di posko PPDB sekolah.',
        'Memilih jalur pendaftaran (Zonasi, Prestasi, Afirmasi, atau Perpindahan Tugas Orang Tua).',
        'Memantau jurnal peringkat harian secara real-time.',
        'Pengumuman hasil seleksi dan proses daftar ulang bagi siswa yang diterima.'
      ],
      syarat: [
        'Surat Keterangan Lulus (SKL) / Ijazah SD/MI sederajat.',
        'Kartu Keluarga (KK) asli yang diterbitkan minimal 1 tahun sebelum pendaftaran.',
        'Akta Kelahiran calon peserta didik (usia maksimal 15 tahun pada 1 Juli).',
        'Kartu KIP/PKH/DTKS (khusus pendaftar Jalur Afirmasi).',
        'Piagam/Sertifikat kejuaraan minimal tingkat kecamatan/kabupaten (khusus Jalur Prestasi).'
      ]
    }
  },
  acara: [
    {
      id: 'ac-1',
      judul: 'Pekan Projek Penguatan Profil Pelajar Pancasila (P5) & Gelar Karya Siswa',
      kategori: 'Acara Utama',
      tanggal: '2026-12-12',
      lokasi: 'Lapangan Utama & Aula SMPN 02 Nalumsari',
      pinned: true,
      status: 'Publish',
      gambar: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
      ringkasan: 'Pameran kewirausahaan, pentas seni budaya Jepara, dan inovasi daur ulang karya seluruh siswa kelas VII, VIII, dan IX.',
      isi: 'SMP Negeri 02 Nalumsari kembali menggelar acara tahunan Gelar Karya P5 yang menampilkan kreativitas siswa dalam tema Kewirausahaan dan Kearifan Lokal Jepara. Kegiatan ini dihadiri oleh komite sekolah, orang tua siswa, serta pengawas SMP Dinas Pendidikan Pemuda dan Olahraga Kabupaten Jepara.'
    },
    {
      id: 'ac-2',
      judul: 'Class Meeting Semester Gasal: Turnamen Futsal & E-Sport Edukatif',
      kategori: 'Kesiswaan',
      tanggal: '2026-12-16',
      lokasi: 'GOR & Lapangan Olahraga Sekolah',
      pinned: false,
      status: 'Publish',
      gambar: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=900&q=80',
      ringkasan: 'Pengurus OSIS menyelenggarakan pekan olahraga dan kreativitas antar kelas setelah pelaksanaan Asesmen Sumatif Akhir Semester.',
      isi: 'Sebagai ajang penyegaran sekaligus mempererat sportivitas antar kelas, OSIS SMPN 02 Nalumsari mengadakan lomba Futsal Putra, Voli Putri, Lomba Kebersihan Kelas, dan Cerdas Cermat Wawasan Kebangsaan.'
    },
    {
      id: 'ac-3',
      judul: 'Workshop Literasi Digital & Keamanan Berinternet untuk Pelajar',
      kategori: 'Akademik',
      tanggal: '2026-11-24',
      lokasi: 'Lab Komputer SMPN 02 Nalumsari',
      pinned: false,
      status: 'Publish',
      gambar: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
      ringkasan: 'Pembekalan etika bermedia sosial, pencegahan cyberbullying, dan pemanfaatan AI secara bijak untuk belajar.',
      isi: 'Bekerja sama dengan praktisi IT lokal Jepara, siswa dibekali keterampilan memilah informasi hoaks serta memanfaatkan teknologi digital untuk mendukung tugas sekolah.'
    }
  ],
  pengumuman: [
    {
      id: 'pg-1',
      judul: 'Jadwal Pengambilan Rapor Semester Gasal Tahun Pelajaran 2026/2027',
      tanggal: '2026-12-19',
      prioritas: 'Penting',
      isi: 'Diberitahukan kepada seluruh orang tua/wali murid kelas VII, VIII, dan IX bahwa pembagian rapor akan dilaksanakan pada Sabtu, 19 Desember 2026 pukul 08.00 WIB di ruang kelas masing-masing.'
    },
    {
      id: 'pg-2',
      judul: 'Libur Akhir Semester Gasal & Awal Masuk Semester Genap',
      tanggal: '2026-12-21',
      prioritas: 'Info',
      isi: 'Libur semester gasal berlangsung mulai 21 Desember 2026 s.d. 2 Januari 2027. Kegiatan Belajar Mengajar (KBM) Semester Genap dimulai kembali pada Senin, 4 Januari 2027.'
    }
  ],
  prestasi: [
    { id: 'pr-1', judul: 'Juara 1 Olimpiade Sains Nasional (OSN) IPA Tingkat Kabupaten Jepara', peraih: 'Nabila Putri Ramadhani (Kelas VIII-A)', kategori: 'Akademik', tingkat: 'Kabupaten', tahun: '2026' },
    { id: 'pr-2', judul: 'Juara 2 Lomba PBB & Variasi Formasi Pramuka Penggalang', peraih: 'Regu Rajawali & Melati SMPN 02 Nalumsari', kategori: 'Non-Akademik', tingkat: 'Karesidenan Pati', tahun: '2026' },
    { id: 'pr-3', judul: 'Juara 1 FLS2N Cabang Seni Tari Tradisional Kreasi', peraih: 'Tim Tari Sekar Nalumsari', kategori: 'Non-Akademik', tingkat: 'Kabupaten', tahun: '2026' },
    { id: 'pr-4', judul: 'Juara 3 O2SN Atletik Lompat Jauh Putra', peraih: 'Dimas Pratama (Kelas IX-C)', kategori: 'Non-Akademik', tingkat: 'Provinsi Jawa Tengah', tahun: '2025' }
  ],
  guru: [
    { id: 'gr-1', nama: 'Drs. H. Ahmad Sudrajat, M.Pd.', jabatan: 'Kepala Sekolah', mapel: 'Manajemen Pendidikan', foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80' },
    { id: 'gr-2', nama: 'Siti Nurjanah, S.Pd., M.Pd.', jabatan: 'Waka Kurikulum', mapel: 'Matematika', foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
    { id: 'gr-3', nama: 'Budi Santoso, S.Pd.', jabatan: 'Waka Kesiswaan', mapel: 'PJOK', foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
    { id: 'gr-4', nama: 'Rina Kusumawati, S.Si.', jabatan: 'Kepala Lab IPA', mapel: 'Ilmu Pengetahuan Alam', foto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
    { id: 'gr-5', nama: 'Eko Prasetyo, S.Kom.', jabatan: 'Kepala Lab TIK', mapel: 'Informatika', foto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
    { id: 'gr-6', nama: 'Dewi Anggraini, S.Pd.', jabatan: 'Koordinator BK', mapel: 'Bimbingan Konseling', foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' }
  ],
  ekskul: [
    { id: 'ek-1', nama: 'Pramuka (Wajib)', kategori: 'Kepanduan', jadwal: 'Jumat, 14.00 - 16.00 WIB', pembina: 'Kak Budi Santoso, S.Pd.', deskripsi: 'Membentuk kemandirian, kepemimpinan, dan keterampilan kepramukaan penggalang.' },
    { id: 'ek-2', nama: 'Paskibra', kategori: 'Kedisiplinan', jadwal: 'Sabtu, 08.00 - 10.30 WIB', pembina: 'Bapak Hendra Wijaya, S.Pd.', deskripsi: 'Latihan baris-berbaris, tata upacara bendera, dan pembentukan karakter disiplin.' },
    { id: 'ek-3', nama: 'PMR Madya', kategori: 'Kemanusiaan', jadwal: 'Rabu, 14.30 - 16.00 WIB', pembina: 'Ibu Dewi Anggraini, S.Pd.', deskripsi: 'Pertolongan pertama, edukasi kesehatan remaja, dan siaga UKS sekolah.' },
    { id: 'ek-4', nama: 'Futsal & Bola Voli', kategori: 'Olahraga', jadwal: 'Selasa & Kamis, 15.00 WIB', pembina: 'Bapak Budi Santoso, S.Pd.', deskripsi: 'Pembinaan teknik dasar, fisik, dan tim bertanding O2SN/turnamen pelajar.' },
    { id: 'ek-5', nama: 'Seni Tari & Karawitan', kategori: 'Seni Budaya', jadwal: 'Rabu, 14.30 - 16.30 WIB', pembina: 'Ibu Ratna Sari, S.Sn.', deskripsi: 'Pelestarian seni tari tradisional Jawa Tengah dan kreasi untuk ajang FLS2N.' },
    { id: 'ek-6', nama: 'KIR & Klub Olimpiade (OSN)', kategori: 'Akademik', jadwal: 'Kamis, 14.30 - 16.00 WIB', pembina: 'Ibu Rina Kusumawati, S.Si.', deskripsi: 'Bimbingan intensif Matematika, IPA, IPS, dan karya ilmiah remaja.' }
  ],
  fasilitas: [
    { nama: '21 Ruang Kelas Digital', ket: 'Dilengkapi proyektor/smart TV dan sirkulasi udara nyaman.' },
    { nama: 'Laboratorium Komputer & TIK', ket: '40 unit PC terkoneksi internet fiber optic untuk ANBK & Informatika.' },
    { nama: 'Laboratorium IPA Terpadu', ket: 'Alat praktikum Fisika dan Biologi standar nasional.' },
    { nama: 'Perpustakaan Pelita Ilmu', ket: 'Koleksi ribuan buku paket, fiksi, referensi, dan sudut baca digital.' },
    { nama: 'Masjid Al-Ikhlas Sekolah', ket: 'Pusat kegiatan ibadah berjamaah, BTQ, dan peringatan hari besar Islam.' },
    { nama: 'Lapangan Olahraga & UKS', ket: 'Lapangan basket/voli/futsal serta ruang kesehatan siswa.' }
  ],
  galeri: [
    { id: 'gl-1', judul: 'Upacara Hari Pahlawan & Pengukuhan Pengurus OSIS', tipe: 'Foto', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80', tanggal: '2026-11-10' },
    { id: 'gl-2', judul: 'Praktikum Sains di Laboratorium IPA', tipe: 'Foto', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80', tanggal: '2026-10-18' },
    { id: 'gl-3', judul: 'Kegiatan Literasi Pagi di Perpustakaan', tipe: 'Foto', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80', tanggal: '2026-09-25' }
  ],
  unduhan: [
    { id: 'dl-1', judul: 'Kalender Akademik SMPN 02 Nalumsari TA 2026/2027', ukuran: 'PDF • 1.2 MB', link: '#' },
    { id: 'dl-2', judul: 'Brosur & Panduan Lengkap PPDB 2026/2027', ukuran: 'PDF • 2.4 MB', link: '#' },
    { id: 'dl-3', judul: 'Buku Saku Tata Tertib Siswa & Poin Karakter', ukuran: 'PDF • 890 KB', link: '#' }
  ],
  pesan: [
    {
      id: 'msg-1',
      nama: 'Bapak Hendro Susilo',
      kontak: '081390112233',
      subjek: 'Tanya Jalur Prestasi PPDB',
      isi: 'Selamat pagi admin, apakah piagam juara tingkat kecamatan bisa digunakan untuk jalur prestasi PPDB tahun ini?',
      tanggal: '2026-12-05 09:15',
      dibaca: false
    }
  ]
};

const isFirebaseConfigured = () =>
  USE_FIREBASE &&
  firebaseConfig &&
  firebaseConfig.apiKey &&
  !firebaseConfig.apiKey.includes('PASTE_');

class SchoolStore {
  constructor() {
    this.data = this.loadLocal();
    this.cloudReady = false;
    this.db = null;
    this.auth = null;

    if (isFirebaseConfigured()) {
      try {
        const app = initializeApp(firebaseConfig);
        this.db = getFirestore(app);
        this.auth = getAuth(app);
        this.cloudReady = true;
      } catch (err) {
        console.warn('Firebase gagal diinisialisasi, beralih ke mode lokal:', err);
      }
    }
  }

  isCloudMode() {
    return this.cloudReady;
  }

  loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  saveLocal(dataObj) {
    this.data = dataObj;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataObj));
  }

  async fetchAll() {
    if (this.cloudReady && this.db) {
      try {
        const ref = doc(this.db, DOC_COLLECTION, DOC_ID);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const cloudData = snap.data();
          this.saveLocal(cloudData);
          return cloudData;
        } else {
          // Seed initial data to Firestore if empty
          await setDoc(ref, DEFAULT_DATA);
          this.saveLocal(DEFAULT_DATA);
          return JSON.parse(JSON.stringify(DEFAULT_DATA));
        }
      } catch (e) {
        console.warn('Gagal mengambil data Firestore, menggunakan cache lokal:', e);
        return this.loadLocal();
      }
    }
    return this.loadLocal();
  }

  async updateSection(key, value) {
    const current = await this.fetchAll();
    current[key] = value;
    this.saveLocal(current);

    if (this.cloudReady && this.db) {
      const ref = doc(this.db, DOC_COLLECTION, DOC_ID);
      await setDoc(ref, current);
    }
    return current;
  }

  async addPesan(pesanBaru) {
    const current = await this.fetchAll();
    current.pesan.unshift(pesanBaru);
    return await this.updateSection('pesan', current.pesan);
  }

  async resetDemo() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
    this.saveLocal(fresh);
    if (this.cloudReady && this.db) {
      const ref = doc(this.db, DOC_COLLECTION, DOC_ID);
      await setDoc(ref, fresh);
    }
    return fresh;
  }

  // Firebase Auth Helpers
  async loginAdmin(email, password) {
    if (this.cloudReady && this.auth) {
      await signInWithEmailAndPassword(this.auth, email, password);
      return true;
    }
    // Fallback local demo login when Firebase config not yet pasted
    if (email === 'admin@smpn02nalumsari.sch.id' && password === 'admin123') {
      sessionStorage.setItem('smpn02_demo_auth', 'true');
      return true;
    }
    throw new Error('Email atau kata sandi admin salah.');
  }

  async logoutAdmin() {
    if (this.cloudReady && this.auth) {
      await signOut(this.auth);
    }
    sessionStorage.removeItem('smpn02_demo_auth');
  }

  watchAuth(callback) {
    if (this.cloudReady && this.auth) {
      onAuthStateChanged(this.auth, (user) => {
        callback(!!user, user ? user.email : null);
      });
    } else {
      const isDemoLogged = sessionStorage.getItem('smpn02_demo_auth') === 'true';
      callback(isDemoLogged, isDemoLogged ? 'admin@smpn02nalumsari.sch.id (Mode Lokal)' : null);
    }
  }
}

export const store = new SchoolStore();
