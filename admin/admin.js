import { store } from '../assets/js/store.js';

let currentDb = null;

function compressImageToDataUrl(file, maxWidth = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function renderAdmin() {
  const statusEl = document.getElementById('cloudSyncStatus');
  if (statusEl) {
    statusEl.textContent = store.isCloudMode()
      ? 'Terhubung ke Firebase Cloud Firestore (Sinkron Online)'
      : 'Mode Penyimpanan Lokal (Isi assets/js/firebase-config.js untuk Online Cloud)';
  }

  currentDb = await store.fetchAll();
  const db = currentDb;

  document.getElementById('ovAcara').textContent = db.acara.length;
  document.getElementById('ovPrestasi').textContent = db.prestasi.length;
  document.getElementById('ovGuru').textContent = db.guru.length;
  document.getElementById('ovPesan').textContent = db.pesan.length;
  const unread = db.pesan.filter(p => !p.dibaca).length;
  document.getElementById('unreadBadge').textContent = unread;

  document.getElementById('adminAcaraBody').innerHTML = db.acara.map(a => `
    <tr>
      <td><strong>${a.judul}</strong> ${a.pinned ? '<span class="tag-chip tag-gold" style="margin:0;">Pin</span>' : ''}</td>
      <td>${a.kategori}</td>
      <td>${a.tanggal}</td>
      <td><span class="tag-chip ${a.status === 'Publish' ? 'tag-green' : 'tag-red'}" style="margin:0;">${a.status}</span></td>
      <td>
        <button class="btn btn-sm btn-navy" data-toggle-acara="${a.id}">${a.status === 'Publish' ? 'Draft' : 'Publish'}</button>
        <button class="btn btn-sm btn-danger" data-del-acara="${a.id}">Hapus</button>
      </td>
    </tr>
  `).join('');

  document.getElementById('adminPengumumanList').innerHTML = db.pengumuman.map(p => `
    <div class="card">
      <div style="display:flex; justify-content:space-between;">
        <span class="tag-chip">${p.prioritas} • ${p.tanggal}</span>
        <button class="btn btn-sm btn-danger" data-del-pg="${p.id}">Hapus</button>
      </div>
      <h4>${p.judul}</h4>
      <p style="font-size:0.88rem; color:var(--slate-600); margin-top:6px;">${p.isi}</p>
    </div>
  `).join('');

  document.getElementById('adminPrestasiBody').innerHTML = db.prestasi.map(p => `
    <tr>
      <td><strong>${p.judul}</strong></td>
      <td>${p.peraih}</td>
      <td>${p.kategori}</td>
      <td>${p.tingkat}</td>
      <td>${p.tahun}</td>
      <td><button class="btn btn-sm btn-danger" data-del-pr="${p.id}">Hapus</button></td>
    </tr>
  `).join('');

  document.getElementById('adminGuruGrid').innerHTML = db.guru.map(g => `
    <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
      <div>
        <h4>${g.nama}</h4>
        <small style="color:var(--blue-600); font-weight:700;">${g.jabatan}</small> • <small>${g.mapel}</small>
      </div>
      <button class="btn btn-sm btn-danger" data-del-gr="${g.id}">Hapus</button>
    </div>
  `).join('');

  document.getElementById('adminEkskulGrid').innerHTML = db.ekskul.map(e => `
    <div class="card">
      <div style="display:flex; justify-content:space-between;">
        <span class="tag-chip tag-green">${e.kategori}</span>
        <button class="btn btn-sm btn-danger" data-del-ek="${e.id}">Hapus</button>
      </div>
      <h4>${e.nama}</h4>
      <p style="font-size:0.85rem; color:var(--slate-600); margin:6px 0;">${e.deskripsi}</p>
      <small><strong>Jadwal:</strong> ${e.jadwal}</small>
    </div>
  `).join('');

  document.getElementById('adminGaleriList').innerHTML = db.galeri.map(g => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--slate-200);">
      <span style="font-size:0.86rem;">${g.judul}</span>
      <button class="btn btn-sm btn-danger" data-del-gl="${g.id}">Hapus</button>
    </div>
  `).join('');

  document.getElementById('adminUnduhanList').innerHTML = db.unduhan.map(u => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--slate-200);">
      <span style="font-size:0.86rem;">${u.judul}</span>
      <button class="btn btn-sm btn-danger" data-del-dl="${u.id}">Hapus</button>
    </div>
  `).join('');

  document.getElementById('setPpdbAktif').checked = db.settings.ppdb.aktif;
  document.getElementById('setPpdbTahun').value = db.settings.ppdb.tahunAjaran;
  document.getElementById('setPpdbKuota').value = db.settings.ppdb.kuota;
  document.getElementById('setPpdbBanner').value = db.settings.ppdb.bannerText;
  document.getElementById('setPpdbJadwal').value = db.settings.ppdb.jadwal;

  document.getElementById('setSiswa').value = db.settings.stats.siswa;
  document.getElementById('setGuru').value = db.settings.stats.guru;
  document.getElementById('setEkskul').value = db.settings.stats.ekskul;
  document.getElementById('setAkreditasi').value = db.settings.stats.akreditasi;
  document.getElementById('setKepsekNama').value = db.settings.kepsek.nama;
  document.getElementById('setWa').value = db.settings.whatsapp;
  document.getElementById('setTagline').value = db.settings.tagline;
  document.getElementById('setSambutan').value = db.settings.kepsek.sambutanLengkap;

  document.getElementById('adminPesanList').innerHTML = db.pesan.length ? db.pesan.map(m => `
    <div class="card">
      <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
        <strong>${m.nama}</strong>
        <small style="color:var(--slate-600);">${m.tanggal}</small>
      </div>
      <div style="font-size:0.82rem; color:var(--blue-600); margin-bottom:6px;">Kontak: ${m.kontak} • Subjek: ${m.subjek}</div>
      <p style="font-size:0.9rem; color:var(--slate-800); margin-bottom:12px;">${m.isi}</p>
      <button class="btn btn-sm btn-danger" data-del-msg="${m.id}">Hapus Pesan</button>
    </div>
  `).join('') : '<p>Belum ada pesan masuk dari pengunjung.</p>';

  bindDeleteActions();
}

function bindDeleteActions() {
  document.querySelectorAll('[data-del-acara]').forEach(b => b.onclick = async () => {
    await store.updateSection('acara', currentDb.acara.filter(x => x.id !== b.dataset.delAcara));
    renderAdmin();
  });
  document.querySelectorAll('[data-toggle-acara]').forEach(b => b.onclick = async () => {
    const item = currentDb.acara.find(x => x.id === b.dataset.toggleAcara);
    if (item) item.status = item.status === 'Publish' ? 'Draft' : 'Publish';
    await store.updateSection('acara', currentDb.acara);
    renderAdmin();
  });
  document.querySelectorAll('[data-del-pg]').forEach(b => b.onclick = async () => {
    await store.updateSection('pengumuman', currentDb.pengumuman.filter(x => x.id !== b.dataset.delPg));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-pr]').forEach(b => b.onclick = async () => {
    await store.updateSection('prestasi', currentDb.prestasi.filter(x => x.id !== b.dataset.delPr));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-gr]').forEach(b => b.onclick = async () => {
    await store.updateSection('guru', currentDb.guru.filter(x => x.id !== b.dataset.delGr));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-ek]').forEach(b => b.onclick = async () => {
    await store.updateSection('ekskul', currentDb.ekskul.filter(x => x.id !== b.dataset.delEk));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-gl]').forEach(b => b.onclick = async () => {
    await store.updateSection('galeri', currentDb.galeri.filter(x => x.id !== b.dataset.delGl));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-dl]').forEach(b => b.onclick = async () => {
    await store.updateSection('unduhan', currentDb.unduhan.filter(x => x.id !== b.dataset.delDl));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-msg]').forEach(b => b.onclick = async () => {
    await store.updateSection('pesan', currentDb.pesan.filter(x => x.id !== b.dataset.delMsg));
    renderAdmin();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const modeBadgeLogin = document.getElementById('modeBadgeLogin');
  const demoHintBox = document.getElementById('demoHintBox');
  if (store.isCloudMode()) {
    modeBadgeLogin.innerHTML = '<span class="status-pill tag-green">Firebase Cloud Aktif</span>';
    demoHintBox.innerHTML = 'Gunakan email & password akun admin yang sudah Anda daftarkan di <strong>Firebase Authentication</strong>.';
  } else {
    modeBadgeLogin.innerHTML = '<span class="status-pill tag-gold">Mode Lokal (Firebase Belum Diisi)</span>';
  }

  store.watchAuth((isLogged, email) => {
    document.getElementById('loginScreen').style.display = isLogged ? 'none' : 'flex';
    document.getElementById('dashboardScreen').style.display = isLogged ? 'grid' : 'none';
    if (isLogged) {
      document.getElementById('adminEmailLabel').textContent = 'Login: ' + email;
      renderAdmin();
    }
  });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('loginSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Memeriksa...';
    try {
      const u = document.getElementById('adminUser').value.trim();
      const p = document.getElementById('adminPass').value.trim();
      await store.loginAdmin(u, p);
      if (!store.isCloudMode()) {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('dashboardScreen').style.display = 'grid';
        document.getElementById('adminEmailLabel').textContent = 'Login: ' + u;
        renderAdmin();
      }
    } catch (err) {
      alert('Login gagal: ' + err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Masuk ke Dashboard';
    }
  });

  document.getElementById('logoutBtn').addEventListener('click', async () => {
    await store.logoutAdmin();
    if (!store.isCloudMode()) {
      document.getElementById('loginScreen').style.display = 'flex';
      document.getElementById('dashboardScreen').style.display = 'none';
    }
  });

  document.getElementById('resetDemoBtn').addEventListener('click', async () => {
    if (confirm('Kembalikan semua data ke pengaturan awal bawaan?')) {
      await store.resetDemo();
      renderAdmin();
      alert('Data berhasil di-reset.');
    }
  });

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-nav]').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.nav).classList.add('active');
      document.getElementById('pageHeading').textContent = btn.textContent.replace(/[0-9]+$/, '').trim();
    });
  });

  document.getElementById('formAcara').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Menyimpan...';
    try {
      let imgUrl = document.getElementById('acGambar').value;
      const fileInput = document.getElementById('acFile');
      if (fileInput.files && fileInput.files[0]) {
        imgUrl = await compressImageToDataUrl(fileInput.files[0]);
      }
      currentDb.acara.unshift({
        id: 'ac-' + Date.now(),
        judul: document.getElementById('acJudul').value,
        kategori: document.getElementById('acKategori').value,
        tanggal: document.getElementById('acTanggal').value,
        lokasi: document.getElementById('acLokasi').value,
        gambar: imgUrl,
        ringkasan: document.getElementById('acRingkasan').value,
        isi: document.getElementById('acIsi').value,
        pinned: document.getElementById('acPinned').checked,
        status: document.getElementById('acStatus').value
      });
      await store.updateSection('acara', currentDb.acara);
      e.target.reset();
      await renderAdmin();
      alert('Acara/Berita berhasil dipublikasikan!');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Simpan & Publikasikan Acara';
    }
  });

  document.getElementById('formPengumuman').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.pengumuman.unshift({
      id: 'pg-' + Date.now(),
      judul: document.getElementById('pgJudul').value,
      prioritas: document.getElementById('pgPrioritas').value,
      tanggal: new Date().toISOString().slice(0, 10),
      isi: document.getElementById('pgIsi').value
    });
    await store.updateSection('pengumuman', currentDb.pengumuman);
    e.target.reset();
    renderAdmin();
    alert('Pengumuman berhasil diterbitkan!');
  });

  document.getElementById('formPrestasi').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.prestasi.unshift({
      id: 'pr-' + Date.now(),
      judul: document.getElementById('prJudul').value,
      peraih: document.getElementById('prPeraih').value,
      kategori: document.getElementById('prKategori').value,
      tingkat: document.getElementById('prTingkat').value,
      tahun: document.getElementById('prTahun').value
    });
    await store.updateSection('prestasi', currentDb.prestasi);
    e.target.reset();
    renderAdmin();
    alert('Prestasi berhasil ditambahkan!');
  });

  document.getElementById('formGuru').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.guru.push({
      id: 'gr-' + Date.now(),
      nama: document.getElementById('grNama').value,
      jabatan: document.getElementById('grJabatan').value,
      mapel: document.getElementById('grMapel').value,
      foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    });
    await store.updateSection('guru', currentDb.guru);
    e.target.reset();
    renderAdmin();
    alert('Data Guru ditambahkan!');
  });

  document.getElementById('formEkskul').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.ekskul.push({
      id: 'ek-' + Date.now(),
      nama: document.getElementById('ekNama').value,
      kategori: document.getElementById('ekKategori').value,
      jadwal: document.getElementById('ekJadwal').value,
      pembina: document.getElementById('ekPembina').value,
      deskripsi: document.getElementById('ekDeskripsi').value
    });
    await store.updateSection('ekskul', currentDb.ekskul);
    e.target.reset();
    renderAdmin();
    alert('Ekstrakurikuler ditambahkan!');
  });

  document.getElementById('formGaleri').addEventListener('submit', async (e) => {
    e.preventDefault();
    let url = document.getElementById('glUrl').value;
    const f = document.getElementById('glFile');
    if (f.files && f.files[0]) url = await compressImageToDataUrl(f.files[0]);
    currentDb.galeri.unshift({
      id: 'gl-' + Date.now(),
      judul: document.getElementById('glJudul').value,
      tipe: 'Foto',
      url,
      tanggal: new Date().toISOString().slice(0, 10)
    });
    await store.updateSection('galeri', currentDb.galeri);
    e.target.reset();
    renderAdmin();
    alert('Foto berhasil ditambahkan ke Galeri!');
  });

  document.getElementById('formUnduhan').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.unduhan.unshift({
      id: 'dl-' + Date.now(),
      judul: document.getElementById('dlJudul').value,
      ukuran: document.getElementById('dlUkuran').value,
      link: document.getElementById('dlLink').value
    });
    await store.updateSection('unduhan', currentDb.unduhan);
    e.target.reset();
    renderAdmin();
    alert('Dokumen unduhan ditambahkan!');
  });

  document.getElementById('formPpdb').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.settings.ppdb.aktif = document.getElementById('setPpdbAktif').checked;
    currentDb.settings.ppdb.tahunAjaran = document.getElementById('setPpdbTahun').value;
    currentDb.settings.ppdb.kuota = document.getElementById('setPpdbKuota').value;
    currentDb.settings.ppdb.bannerText = document.getElementById('setPpdbBanner').value;
    currentDb.settings.ppdb.jadwal = document.getElementById('setPpdbJadwal').value;
    await store.updateSection('settings', currentDb.settings);
    alert('Pengaturan PPDB berhasil disimpan!');
  });

  document.getElementById('formProfil').addEventListener('submit', async (e) => {
    e.preventDefault();
    currentDb.settings.stats.siswa = document.getElementById('setSiswa').value;
    currentDb.settings.stats.guru = document.getElementById('setGuru').value;
    currentDb.settings.stats.ekskul = document.getElementById('setEkskul').value;
    currentDb.settings.stats.akreditasi = document.getElementById('setAkreditasi').value;
    currentDb.settings.kepsek.nama = document.getElementById('setKepsekNama').value;
    currentDb.settings.whatsapp = document.getElementById('setWa').value;
    currentDb.settings.tagline = document.getElementById('setTagline').value;
    currentDb.settings.kepsek.sambutanLengkap = document.getElementById('setSambutan').value;
    await store.updateSection('settings', currentDb.settings);
    alert('Identitas & Sambutan berhasil diperbarui!');
  });
});
