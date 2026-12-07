import { store } from './store.js';

let db = null;

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function initPage(data) {
  db = data;
  const s = db.settings;

  // PPDB Banner
  const banner = document.getElementById('ppdbBanner');
  if (banner) {
    if (s.ppdb.aktif) {
      banner.style.display = 'flex';
      setText('ppdbBannerText', s.ppdb.bannerText);
    } else {
      banner.style.display = 'none';
    }
  }

  setText('navSchoolName', s.namaSekolah);
  setText('heroTagline', s.tagline);
  setText('heroDesc', s.deskripsiHero);
  const heroImg = document.getElementById('heroImg');
  if (heroImg && s.heroImage) heroImg.src = s.heroImage;

  setText('statSiswa', s.stats.siswa);
  setText('statGuru', s.stats.guru);
  setText('statEkskul', s.stats.ekskul);
  setText('statAkreditasi', s.stats.akreditasi);

  setText('kepsekNama', s.kepsek.nama);
  setText('kepsekNip', 'NIP. ' + s.kepsek.nip);
  setText('kepsekSingkat', '"' + s.kepsek.sambutanSingkat + '"');
  const kepsekFoto = document.getElementById('kepsekFoto');
  if (kepsekFoto && s.kepsek.foto) kepsekFoto.src = s.kepsek.foto;

  const sambutanFullEl = document.getElementById('kepsekLengkap');
  if (sambutanFullEl) {
    sambutanFullEl.innerHTML = s.kepsek.sambutanLengkap.split('\n').map(p => `<p style="margin-bottom:12px;">${p}</p>`).join('');
  }

  setText('profilSejarah', s.sejarah);
  setText('profilNpsn', s.npsn);
  setText('profilAkreditasi', s.akreditasi);
  setText('profilAlamat', s.alamat);
  setText('profilVisi', s.visi);

  const misiList = document.getElementById('profilMisi');
  if (misiList) {
    misiList.innerHTML = s.misi.map(m => `<li style="margin-bottom:8px;">${m}</li>`).join('');
  }

  const tatibList = document.getElementById('profilTatib');
  if (tatibList) {
    tatibList.innerHTML = s.tataTertib.map((t, i) => `
      <div class="card" style="padding:16px; display:flex; gap:12px; align-items:flex-start;">
        <span class="tag-chip tag-gold" style="margin:0;">${i + 1}</span>
        <p style="font-size:0.92rem;">${t}</p>
      </div>
    `).join('');
  }

  const fasGrid = document.getElementById('fasilitasGrid');
  if (fasGrid) {
    fasGrid.innerHTML = db.fasilitas.map(f => `
      <div class="card">
        <span class="tag-chip">Sarpras</span>
        <h4 style="color:var(--navy-900); margin-bottom:6px;">${f.nama}</h4>
        <p style="font-size:0.88rem; color:var(--slate-600);">${f.ket}</p>
      </div>
    `).join('');
  }

  renderGuru(db.guru);

  const ekskulGrid = document.getElementById('ekskulGrid');
  if (ekskulGrid) {
    ekskulGrid.innerHTML = db.ekskul.map(e => `
      <div class="card">
        <span class="tag-chip tag-green">${e.kategori}</span>
        <h4 style="color:var(--navy-900); margin-bottom:6px;">${e.nama}</h4>
        <p style="font-size:0.88rem; color:var(--slate-600); margin-bottom:12px;">${e.deskripsi}</p>
        <div style="font-size:0.8rem; color:var(--slate-800); border-top:1px solid var(--slate-200); padding-top:10px;">
          <div><strong>Jadwal:</strong> ${e.jadwal}</div>
          <div><strong>Pembina:</strong> ${e.pembina}</div>
        </div>
      </div>
    `).join('');
  }

  renderPrestasi('Semua');
  renderAcara();

  const pengumumanList = document.getElementById('pengumumanList');
  if (pengumumanList) {
    pengumumanList.innerHTML = db.pengumuman.map(p => `
      <div class="card" style="border-left: 4px solid ${p.prioritas === 'Penting' ? 'var(--red-600)' : 'var(--blue-600)'};">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="tag-chip ${p.prioritas === 'Penting' ? 'tag-red' : ''}" style="margin:0;">${p.prioritas}</span>
          <small style="color:var(--slate-600);">${p.tanggal}</small>
        </div>
        <h4 style="color:var(--navy-900); margin-bottom:6px;">${p.judul}</h4>
        <p style="font-size:0.9rem; color:var(--slate-600);">${p.isi}</p>
      </div>
    `).join('');
  }

  const galeriGrid = document.getElementById('galeriGrid');
  if (galeriGrid) {
    galeriGrid.innerHTML = db.galeri.map(g => `
      <div class="card" style="padding:14px;">
        <img src="${g.url}" alt="${g.judul}" class="card-img" style="height:200px;">
        <span class="tag-chip">${g.tipe} • ${g.tanggal}</span>
        <h4 style="font-size:0.95rem; color:var(--navy-900);">${g.judul}</h4>
      </div>
    `).join('');
  }

  const unduhanList = document.getElementById('unduhanList');
  if (unduhanList) {
    unduhanList.innerHTML = db.unduhan.map(u => `
      <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;">
        <div>
          <h4 style="color:var(--navy-900);">${u.judul}</h4>
          <small style="color:var(--slate-600);">${u.ukuran}</small>
        </div>
        <a href="${u.link}" target="_blank" class="btn btn-navy" style="padding:8px 16px; font-size:0.82rem;" onclick="if(this.getAttribute('href')==='#'){alert('Tautan file PDF dapat ditambahkan melalui Panel Admin (/admin).'); return false;}">Unduh Dokumen</a>
      </div>
    `).join('');
  }

  setText('ppdbTahun', 'Tahun Ajaran ' + s.ppdb.tahunAjaran);
  setText('ppdbKuota', s.ppdb.kuota);
  setText('ppdbJadwal', s.ppdb.jadwal);
  const ppdbStatusBadge = document.getElementById('ppdbStatusBadge');
  if (ppdbStatusBadge) {
    ppdbStatusBadge.textContent = s.ppdb.aktif ? 'PENDAFTARAN DIBUKA' : 'PENDAFTARAN DITUTUP';
    ppdbStatusBadge.className = 'tag-chip ' + (s.ppdb.aktif ? 'tag-green' : 'tag-red');
  }
  const alurEl = document.getElementById('ppdbAlur');
  if (alurEl) alurEl.innerHTML = s.ppdb.alur.map(a => `<li style="margin-bottom:8px;">${a}</li>`).join('');
  const syaratEl = document.getElementById('ppdbSyarat');
  if (syaratEl) syaratEl.innerHTML = s.ppdb.syarat.map(sy => `<li style="margin-bottom:8px;">${sy}</li>`).join('');

  setText('kontakAlamat', s.alamat);
  setText('kontakTelp', s.telepon);
  setText('kontakEmail', s.email);
  setText('kontakJam', s.jamLayanan);
  const waBtn = document.getElementById('waPanitiaBtn');
  if (waBtn) waBtn.href = `https://wa.me/${s.whatsapp}?text=${encodeURIComponent('Halo Admin SMPN 02 Nalumsari, saya ingin bertanya informasi sekolah/PPDB.')}`;
  const mapsFrame = document.getElementById('mapsFrame');
  if (mapsFrame) mapsFrame.src = s.mapsEmbed;
}

function renderGuru(list) {
  const guruGrid = document.getElementById('guruGrid');
  if (!guruGrid) return;
  guruGrid.innerHTML = list.map(g => `
    <div class="card" style="text-align:center;">
      <img src="${g.foto}" alt="${g.nama}" style="width:92px; height:92px; border-radius:50%; object-fit:cover; margin:0 auto 12px; border:3px solid var(--gold-500);">
      <h4 style="color:var(--navy-900); font-size:0.98rem;">${g.nama}</h4>
      <div style="color:var(--blue-600); font-weight:700; font-size:0.82rem; margin:4px 0;">${g.jabatan}</div>
      <div style="color:var(--slate-600); font-size:0.8rem;">Mapel: ${g.mapel}</div>
    </div>
  `).join('');
}

function renderPrestasi(filter) {
  const tbody = document.getElementById('prestasiBody');
  if (!tbody || !db) return;
  const filtered = filter === 'Semua' ? db.prestasi : db.prestasi.filter(p => p.kategori === filter);
  tbody.innerHTML = filtered.map((p, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${p.judul}</strong></td>
      <td>${p.peraih}</td>
      <td><span class="tag-chip ${p.kategori === 'Akademik' ? '' : 'tag-gold'}" style="margin:0;">${p.kategori}</span></td>
      <td>${p.tingkat}</td>
      <td>${p.tahun}</td>
    </tr>
  `).join('');
}

function renderAcara() {
  const acaraGrid = document.getElementById('acaraGrid');
  if (!acaraGrid || !db) return;
  const published = db.acara.filter(a => a.status === 'Publish');
  published.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  acaraGrid.innerHTML = published.map(a => `
    <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <img src="${a.gambar}" alt="${a.judul}" class="card-img">
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
          ${a.pinned ? '<span class="tag-chip tag-gold" style="margin:0;">Disematkan</span>' : ''}
          <span class="tag-chip" style="margin:0;">${a.kategori}</span>
          <span style="font-size:0.78rem; color:var(--slate-600); align-self:center;">• ${a.tanggal}</span>
        </div>
        <h4 style="color:var(--navy-900); margin-bottom:8px; font-size:1.05rem;">${a.judul}</h4>
        <p style="font-size:0.88rem; color:var(--slate-600); margin-bottom:14px;">${a.ringkasan}</p>
      </div>
      <div>
        <div style="font-size:0.78rem; color:var(--slate-600); margin-bottom:12px;">Lokasi: ${a.lokasi}</div>
        <button class="btn btn-navy" style="width:100%; padding:9px;" data-read-id="${a.id}">Baca Selengkapnya</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('[data-read-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = db.acara.find(x => x.id === btn.dataset.readId);
      if (!item) return;
      document.getElementById('modalTitle').textContent = item.judul;
      document.getElementById('modalMeta').textContent = `${item.kategori} • ${item.tanggal} • Lokasi: ${item.lokasi}`;
      document.getElementById('modalImg').src = item.gambar;
      document.getElementById('modalBody').textContent = item.isi;
      document.getElementById('detailModal').classList.add('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  // Render cached first for zero-lag, then sync latest from Firebase Firestore
  initPage(store.loadLocal());
  const latestData = await store.fetchAll();
  initPage(latestData);

  const toggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      document.querySelectorAll(`.tab-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  document.querySelectorAll('[data-prestasi-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-prestasi-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPrestasi(btn.dataset.prestasiFilter);
    });
  });

  const searchGuru = document.getElementById('searchGuru');
  if (searchGuru) {
    searchGuru.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtered = db.guru.filter(g =>
        g.nama.toLowerCase().includes(q) ||
        g.jabatan.toLowerCase().includes(q) ||
        g.mapel.toLowerCase().includes(q)
      );
      renderGuru(filtered);
    });
  }

  const closeModal = document.getElementById('closeModal');
  if (closeModal) {
    closeModal.addEventListener('click', () => document.getElementById('detailModal').classList.remove('open'));
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Mengirim...';
      try {
        await store.addPesan({
          id: 'msg-' + Date.now(),
          nama: document.getElementById('msgNama').value,
          kontak: document.getElementById('msgKontak').value,
          subjek: document.getElementById('msgSubjek').value,
          isi: document.getElementById('msgIsi').value,
          tanggal: new Date().toLocaleString('id-ID'),
          dibaca: false
        });
        alert('Terima kasih! Pesan Anda berhasil dikirim ke Admin SMPN 02 Nalumsari.');
        contactForm.reset();
      } catch (err) {
        alert('Gagal mengirim pesan: ' + err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Kirim Pesan Sekarang';
      }
    });
  }
});
