import { store } from './store.js';

let db = null;

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function assignStaggerIndexes(container) {
  if (!container) return;
  const items = container.querySelectorAll('.stagger-item');
  items.forEach((el, idx) => {
    el.style.setProperty('--stagger-i', idx);
    // Restart CSS spring animation cleanly on tab entry
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
}

function initMotionEngines() {
  // 1. Lenis smooth scroll
  if (window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // 2. GSAP ambient float & hero entrance
  if (window.gsap) {
    window.gsap.from('.ios-header-glass', {
      y: -24,
      opacity: 0,
      duration: 0.85,
      ease: 'elastic.out(1, 0.72)'
    });
    window.gsap.to('.orb-1', { x: 26, y: -22, duration: 5.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    window.gsap.to('.orb-2', { x: -24, y: 20, duration: 6.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
}

function updateDockThumb(activeBtn) {
  const thumb = document.getElementById('dockLiquidThumb');
  if (!thumb || !activeBtn) return;
  thumb.style.width = `${activeBtn.offsetWidth}px`;
  thumb.style.transform = `translateX(${activeBtn.offsetLeft - 10}px)`;
}

function switchMainTab(tabId) {
  document.querySelectorAll('.dock-item').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector(`.dock-item[data-tab="${tabId}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
    updateDockThumb(activeBtn);
  }

  document.querySelectorAll('.ios-tab-view').forEach(view => view.classList.remove('is-active'));
  const targetView = document.getElementById(tabId);
  if (targetView) {
    targetView.classList.add('is-active');
    assignStaggerIndexes(targetView);

    if (window.Motion && window.Motion.animate) {
      window.Motion.animate(
        targetView,
        { opacity: [0.3, 1], scale: [0.985, 1] },
        { duration: 0.45, easing: [0.22, 1.35, 0.36, 1] }
      );
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAll(data) {
  db = data;
  const s = db.settings;

  const ppdbWrap = document.getElementById('ppdbFloatWrap');
  if (ppdbWrap) {
    ppdbWrap.style.display = s.ppdb.aktif ? 'flex' : 'none';
    setText('ppdbBannerText', s.ppdb.bannerText);
  }

  setText('navSchoolName', s.namaSekolah);
  setText('heroTagline', s.tagline);
  setText('heroDesc', s.deskripsiHero);
  setText('profilNpsn', s.npsn);
  setText('profilAkreditasi', s.akreditasi);
  const heroImg = document.getElementById('heroImg');
  if (heroImg && s.heroImage) heroImg.src = s.heroImage;

  setText('statSiswa', s.stats.siswa);
  setText('statGuru', s.stats.guru);
  setText('statEkskul', s.stats.ekskul);
  setText('statAkreditasi', s.stats.akreditasi);

  setText('kepsekNama', s.kepsek.nama);
  setText('kepsekNip', 'NIP. ' + s.kepsek.nip);
  const kepsekFoto = document.getElementById('kepsekFoto');
  if (kepsekFoto && s.kepsek.foto) kepsekFoto.src = s.kepsek.foto;
  const kepsekFull = document.getElementById('kepsekLengkap');
  if (kepsekFull) {
    kepsekFull.innerHTML = s.kepsek.sambutanLengkap.split('
').map(p => `<p style="margin-bottom:10px;">${p}</p>`).join('');
  }

  setText('profilSejarah', s.sejarah);
  setText('profilVisi', s.visi);
  setText('profilAlamat', s.alamat);
  const misiEl = document.getElementById('profilMisi');
  if (misiEl) misiEl.innerHTML = s.misi.map(m => `<li style="margin-bottom:6px;">${m}</li>`).join('');

  const tatibEl = document.getElementById('profilTatib');
  if (tatibEl) {
    tatibEl.innerHTML = s.tataTertib.map((t, i) => `
      <div class="ios-card stagger-item" style="display:flex; gap:12px; align-items:center;">
        <span class="ios-badge ios-badge-amber" style="margin:0;">${i + 1}</span>
        <p style="font-size:0.9rem;">${t}</p>
      </div>
    `).join('');
  }

  const fasEl = document.getElementById('fasilitasGrid');
  if (fasEl) {
    fasEl.innerHTML = db.fasilitas.map(f => `
      <div class="ios-card stagger-item">
        <span class="ios-badge ios-badge-indigo">Sarpras</span>
        <h4 style="margin-bottom:6px;">${f.nama}</h4>
        <p style="font-size:0.86rem; color:var(--ios-muted);">${f.ket}</p>
      </div>
    `).join('');
  }

  renderGuru(db.guru);

  const ekskulEl = document.getElementById('ekskulGrid');
  if (ekskulEl) {
    ekskulEl.innerHTML = db.ekskul.map(e => `
      <div class="ios-card stagger-item">
        <span class="ios-badge ios-badge-green">${e.kategori}</span>
        <h4 style="margin-bottom:6px;">${e.nama}</h4>
        <p style="font-size:0.86rem; color:var(--ios-muted); margin-bottom:10px;">${e.deskripsi}</p>
        <div style="font-size:0.78rem; color:var(--ios-ink);"><strong>Jadwal:</strong> ${e.jadwal} • <strong>Pembina:</strong> ${e.pembina}</div>
      </div>
    `).join('');
  }

  renderPrestasi('Semua');
  renderAcara();

  const pgEl = document.getElementById('pengumumanList');
  if (pgEl) {
    pgEl.innerHTML = db.pengumuman.map(p => `
      <div class="ios-card stagger-item">
        <span class="ios-badge ${p.prioritas === 'Penting' ? 'ios-badge-red' : 'ios-badge-indigo'}">${p.prioritas} • ${p.tanggal}</span>
        <h4 style="margin-bottom:6px;">${p.judul}</h4>
        <p style="font-size:0.88rem; color:var(--ios-muted);">${p.isi}</p>
      </div>
    `).join('');
  }

  const glEl = document.getElementById('galeriGrid');
  if (glEl) {
    glEl.innerHTML = db.galeri.map(g => `
      <div class="ios-card stagger-item" style="padding:14px;">
        <img src="${g.url}" alt="${g.judul}" class="ios-card-img">
        <span class="ios-badge">${g.tipe} • ${g.tanggal}</span>
        <h4 style="font-size:0.94rem;">${g.judul}</h4>
      </div>
    `).join('');
  }

  const dlEl = document.getElementById('unduhanList');
  if (dlEl) {
    dlEl.innerHTML = db.unduhan.map(u => `
      <div class="ios-row-capsule stagger-item">
        <div>
          <h4>${u.judul}</h4>
          <small style="color:var(--ios-muted);">${u.ukuran}</small>
        </div>
        <a href="${u.link}" target="_blank" class="ios-btn ios-btn-primary ios-btn-sm" onclick="if(this.getAttribute('href')==='#'){alert('Tautan file bisa diatur di /admin.'); return false;}">Unduh</a>
      </div>
    `).join('');
  }

  setText('ppdbTahun', 'Tahun Ajaran ' + s.ppdb.tahunAjaran);
  setText('ppdbKuota', s.ppdb.kuota);
  setText('ppdbJadwal', s.ppdb.jadwal);
  const ppdbBadge = document.getElementById('ppdbStatusBadge');
  if (ppdbBadge) {
    ppdbBadge.textContent = s.ppdb.aktif ? 'PENDAFTARAN DIBUKA' : 'DITUTUP';
    ppdbBadge.className = 'ios-badge ' + (s.ppdb.aktif ? 'ios-badge-green' : 'ios-badge-red');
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
  if (waBtn) waBtn.href = `https://wa.me/${s.whatsapp}?text=${encodeURIComponent('Halo Admin SMPN 02 Nalumsari, saya ingin bertanya informasi PPDB.')}`;
  const mapsFrame = document.getElementById('mapsFrame');
  if (mapsFrame) mapsFrame.src = s.mapsEmbed;

  const activeView = document.querySelector('.ios-tab-view.is-active');
  assignStaggerIndexes(activeView);
}

function renderGuru(list) {
  const el = document.getElementById('guruGrid');
  if (!el) return;
  el.innerHTML = list.map(g => `
    <div class="ios-card stagger-item" style="text-align:center;">
      <img src="${g.foto}" alt="${g.nama}" style="width:84px; height:84px; border-radius:9999px; object-fit:cover; margin:0 auto 12px; box-shadow:0 8px 20px rgba(0,122,255,0.2);">
      <h4 style="font-size:0.96rem;">${g.nama}</h4>
      <div style="color:var(--ios-blue); font-weight:700; font-size:0.8rem; margin:3px 0;">${g.jabatan}</div>
      <div style="color:var(--ios-muted); font-size:0.78rem;">Mapel: ${g.mapel}</div>
    </div>
  `).join('');
}

function renderPrestasi(filter) {
  const el = document.getElementById('prestasiList');
  if (!el || !db) return;
  const rows = filter === 'Semua' ? db.prestasi : db.prestasi.filter(p => p.kategori === filter);
  el.innerHTML = rows.map((p, idx) => `
    <div class="ios-row-capsule stagger-item">
      <div style="display:flex; align-items:center; gap:14px;">
        <span class="ios-badge ios-badge-amber" style="margin:0;">#${idx + 1}</span>
        <div>
          <h4 style="font-size:0.98rem;">${p.judul}</h4>
          <small style="color:var(--ios-muted);">${p.peraih} • ${p.tingkat}</small>
        </div>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <span class="ios-badge ${p.kategori === 'Akademik' ? '' : 'ios-badge-indigo'}" style="margin:0;">${p.kategori}</span>
        <span class="ios-badge ios-badge-green" style="margin:0;">${p.tahun}</span>
      </div>
    </div>
  `).join('');
}

function renderAcara() {
  const el = document.getElementById('acaraGrid');
  if (!el || !db) return;
  const items = db.acara.filter(a => a.status === 'Publish');
  items.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  el.innerHTML = items.map(a => `
    <div class="ios-card stagger-item" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <img src="${a.gambar}" alt="${a.judul}" class="ios-card-img">
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
          ${a.pinned ? '<span class="ios-badge ios-badge-amber" style="margin:0;">Disematkan</span>' : ''}
          <span class="ios-badge" style="margin:0;">${a.kategori}</span>
          <span style="font-size:0.76rem; color:var(--ios-muted); align-self:center;">${a.tanggal}</span>
        </div>
        <h4 style="margin-bottom:6px; font-size:1.02rem;">${a.judul}</h4>
        <p style="font-size:0.86rem; color:var(--ios-muted); margin-bottom:14px;">${a.ringkasan}</p>
      </div>
      <button class="ios-btn ios-btn-primary" style="width:100%;" data-read-id="${a.id}">Baca Selengkapnya</button>
    </div>
  `).join('');

  document.querySelectorAll('[data-read-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = db.acara.find(x => x.id === btn.dataset.readId);
      if (!item) return;
      document.getElementById('modalTitle').textContent = item.judul;
      document.getElementById('modalMeta').textContent = `${item.kategori} • ${item.tanggal} • ${item.lokasi}`;
      document.getElementById('modalImg').src = item.gambar;
      document.getElementById('modalBody').textContent = item.isi;
      document.getElementById('detailModal').classList.add('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  initMotionEngines();

  // Dock tab navigation + liquid thumb
  const dockButtons = document.querySelectorAll('.dock-item');
  dockButtons.forEach(btn => {
    btn.addEventListener('click', () => switchMainTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-jump-tab]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchMainTab(el.dataset.jumpTab);
    });
  });

  requestAnimationFrame(() => {
    const activeDock = document.querySelector('.dock-item.active');
    updateDockThumb(activeDock);
  });
  window.addEventListener('resize', () => updateDockThumb(document.querySelector('.dock-item.active')));

  // Segmented controls inside Profil & Publikasi
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.segGroup;
      document.querySelectorAll(`.seg-btn[data-seg-group="${group}"]`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`.sub-panel[data-seg-group="${group}"]`).forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.segTarget);
      if (target) {
        target.classList.add('active');
        assignStaggerIndexes(target);
      }
    });
  });

  // Prestasi filter
  document.querySelectorAll('[data-pr-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pr-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPrestasi(btn.dataset.prFilter);
    });
  });

  const searchGuru = document.getElementById('searchGuru');
  if (searchGuru) {
    searchGuru.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      renderGuru(db.guru.filter(g =>
        g.nama.toLowerCase().includes(q) || g.jabatan.toLowerCase().includes(q) || g.mapel.toLowerCase().includes(q)
      ));
    });
  }

  document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('detailModal').classList.remove('open');
  });

  document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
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
      alert('Pesan berhasil dikirim ke Admin SMPN 02 Nalumsari!');
      e.target.reset();
    } finally {
      btn.disabled = false;
      btn.textContent = 'Kirim Pesan Sekarang';
    }
  });

  // Render cached immediately + sync Firebase
  renderAll(store.loadLocal());
  const cloudData = await store.fetchAll();
  renderAll(cloudData);
});
