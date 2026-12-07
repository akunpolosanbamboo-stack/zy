import { store } from '../assets/js/store.js';

let db = null;

async function renderAdmin() {
  document.getElementById('cloudSyncStatus').textContent = store.isCloudMode()
    ? 'Sinkronisasi Firebase Cloud Firestore Aktif'
    : 'Mode Lokal Browser (Aktifkan Firebase di firebase-config.js untuk Cloud)';

  db = await store.fetchAll();
  document.getElementById('pesanCount').textContent = db.pesan.length;
  document.getElementById('kpiAcara').textContent = db.acara.length;
  document.getElementById('kpiPrestasi').textContent = db.prestasi.length;
  document.getElementById('kpiPpdbStatus').textContent = db.settings.ppdb.aktif ? 'Dibuka' : 'Ditutup';
  document.getElementById('kpiPesan').textContent = db.pesan.length;

  document.getElementById('adminAcaraList').innerHTML = db.acara.map(a => `
    <div class="ios-row-capsule">
      <div><strong>${a.judul}</strong> <small style="color:var(--ios-muted);">(${a.tanggal} • ${a.kategori})</small></div>
      <button type="button" class="ios-btn ios-btn-danger ios-btn-sm" data-del-ac="${a.id}">Hapus</button>
    </div>
  `).join('');

  document.getElementById('adminPrestasiList').innerHTML = db.prestasi.map(p => `
    <div class="ios-row-capsule">
      <div><strong>${p.judul}</strong> — <small>${p.peraih} (${p.tahun})</small></div>
      <button type="button" class="ios-btn ios-btn-danger ios-btn-sm" data-del-pr="${p.id}">Hapus</button>
    </div>
  `).join('');

  document.getElementById('setPpdbAktif').checked = db.settings.ppdb.aktif;
  document.getElementById('setPpdbBanner').value = db.settings.ppdb.bannerText;
  document.getElementById('setPpdbKuota').value = db.settings.ppdb.kuota;
  document.getElementById('setPpdbJadwal').value = db.settings.ppdb.jadwal;

  document.getElementById('setSiswa').value = db.settings.stats.siswa;
  document.getElementById('setGuru').value = db.settings.stats.guru;
  document.getElementById('setEkskul').value = db.settings.stats.ekskul;
  document.getElementById('setAkreditasi').value = db.settings.stats.akreditasi;
  document.getElementById('setTagline').value = db.settings.tagline;

  document.getElementById('adminPesanList').innerHTML = db.pesan.length ? db.pesan.map(m => `
    <div class="ios-card">
      <strong>${m.nama}</strong> <small style="color:var(--ios-muted);">• ${m.tanggal}</small>
      <div style="font-size:0.8rem; color:var(--ios-blue); margin:4px 0;">${m.kontak} — ${m.subjek}</div>
      <p style="font-size:0.88rem; margin-bottom:10px;">${m.isi}</p>
      <button type="button" class="ios-btn ios-btn-danger ios-btn-sm" data-del-msg="${m.id}">Hapus</button>
    </div>
  `).join('') : '<p style="color:var(--ios-muted);">Belum ada pesan masuk dari pengunjung.</p>';

  document.querySelectorAll('[data-del-ac]').forEach(b => b.onclick = async () => {
    await store.updateSection('acara', db.acara.filter(x => x.id !== b.dataset.delAc));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-pr]').forEach(b => b.onclick = async () => {
    await store.updateSection('prestasi', db.prestasi.filter(x => x.id !== b.dataset.delPr));
    renderAdmin();
  });
  document.querySelectorAll('[data-del-msg]').forEach(b => b.onclick = async () => {
    await store.updateSection('pesan', db.pesan.filter(x => x.id !== b.dataset.delMsg));
    renderAdmin();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const badge = document.getElementById('modeBadgeLogin');
  badge.innerHTML = store.isCloudMode()
    ? '<span class="ios-badge ios-badge-green">Firebase Cloud Aktif</span>'
    : '<span class="ios-badge ios-badge-amber">Mode Lokal</span>';

  store.watchAuth((logged, email) => {
    document.getElementById('loginScreen').style.display = logged ? 'none' : 'flex';
    document.getElementById('dashboardScreen').style.display = logged ? 'block' : 'none';
    if (logged) {
      document.getElementById('adminEmailLabel').textContent = email;
      renderAdmin();
    }
  });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const u = document.getElementById('adminUser').value.trim();
      const p = document.getElementById('adminPass').value.trim();
      await store.loginAdmin(u, p);
      if (!store.isCloudMode()) {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('dashboardScreen').style.display = 'block';
        document.getElementById('adminEmailLabel').textContent = u;
        renderAdmin();
      }
    } catch (err) {
      alert(err.message);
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
    if (confirm('Kembalikan data ke pengaturan awal?')) { await store.resetDemo(); renderAdmin(); }
  });

  document.querySelectorAll('[data-adm-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-adm-tab]').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.sub-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.admTab).classList.add('active');
    });
  });

  document.getElementById('formAcara').addEventListener('submit', async (e) => {
    e.preventDefault();
    db.acara.unshift({
      id: 'ac-' + Date.now(),
      judul: document.getElementById('acJudul').value,
      kategori: document.getElementById('acKategori').value,
      tanggal: document.getElementById('acTanggal').value,
      lokasi: document.getElementById('acLokasi').value,
      gambar: document.getElementById('acGambar').value,
      ringkasan: document.getElementById('acRingkasan').value,
      isi: document.getElementById('acIsi').value,
      pinned: document.getElementById('acPinned').checked,
      status: 'Publish'
    });
    await store.updateSection('acara', db.acara);
    e.target.reset();
    renderAdmin();
    alert('Acara berhasil dipublikasikan!');
  });

  document.getElementById('formPrestasi').addEventListener('submit', async (e) => {
    e.preventDefault();
    db.prestasi.unshift({
      id: 'pr-' + Date.now(),
      judul: document.getElementById('prJudul').value,
      peraih: document.getElementById('prPeraih').value,
      kategori: document.getElementById('prKategori').value,
      tingkat: document.getElementById('prTingkat').value,
      tahun: document.getElementById('prTahun').value
    });
    await store.updateSection('prestasi', db.prestasi);
    e.target.reset();
    renderAdmin();
    alert('Prestasi berhasil disimpan!');
  });

  document.getElementById('formPpdb').addEventListener('submit', async (e) => {
    e.preventDefault();
    db.settings.ppdb.aktif = document.getElementById('setPpdbAktif').checked;
    db.settings.ppdb.bannerText = document.getElementById('setPpdbBanner').value;
    db.settings.ppdb.kuota = document.getElementById('setPpdbKuota').value;
    db.settings.ppdb.jadwal = document.getElementById('setPpdbJadwal').value;
    await store.updateSection('settings', db.settings);
    renderAdmin();
    alert('Pengaturan PPDB tersimpan!');
  });

  document.getElementById('formProfil').addEventListener('submit', async (e) => {
    e.preventDefault();
    db.settings.stats.siswa = document.getElementById('setSiswa').value;
    db.settings.stats.guru = document.getElementById('setGuru').value;
    db.settings.stats.ekskul = document.getElementById('setEkskul').value;
    db.settings.stats.akreditasi = document.getElementById('setAkreditasi').value;
    db.settings.tagline = document.getElementById('setTagline').value;
    await store.updateSection('settings', db.settings);
    renderAdmin();
    alert('Statistik & tagline tersimpan!');
  });
});
