// ============ BERANDA (DASHBOARD PUBLIK) ============

// Palet warna gradien untuk thumbnail kategori (dirotasi)
const KATEGORI_GRADIENTS = [
  'linear-gradient(135deg,#2955D8,#4A73F0)',
  'linear-gradient(135deg,#0EA5A0,#34D3C6)',
  'linear-gradient(135deg,#F0A93D,#FFC369)',
  'linear-gradient(135deg,#7C5CFF,#A78BFA)',
  'linear-gradient(135deg,#E5484D,#FF7B7F)',
  'linear-gradient(135deg,#187A50,#23A26D)',
];

// Ikon generik (SVG) untuk kartu kategori — dirotasi searah dengan gradien
const KATEGORI_ICONS = [
  '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>',
  '<path d="M2 20h20"/><path d="M4 20V10"/><path d="M20 20V10"/><path d="M4 10c4-4 12-4 16 0"/>',
  '<path d="M12 2v20"/><path d="M2 12h20"/><circle cx="12" cy="12" r="9"/>',
  '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
  '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  '<rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/>',
];

function renderKategoriGrid(data) {
  const rekap = {};
  data.forEach(d => {
    const nama = d.nama || 'Lain-lain';
    rekap[nama] = (rekap[nama] || 0) + 1;
  });
  const daftar = Object.entries(rekap).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const grid = document.getElementById('kategoriGrid');
  if (!grid) return;
  grid.innerHTML = daftar.map(([nama, jumlah], i) => `
    <a class="kategori-card" href="kerusakan.html?jenis=${encodeURIComponent(nama)}">
      <div class="kategori-thumb" style="background:${KATEGORI_GRADIENTS[i % KATEGORI_GRADIENTS.length]}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${KATEGORI_ICONS[i % KATEGORI_ICONS.length]}</svg>
      </div>
      <div class="kategori-name">${escapeHtml(nama)}<span class="kategori-count">${jumlah} data tercatat</span></div>
    </a>
  `).join('');
}

function renderTerbaruGrid(data) {
  // Ambil data kerusakan pasca banjir, urutkan dari "no" terbesar
  const rusak = data
    .filter(d => {
      const k = String(d.kondisi || '').toLowerCase();
      return k.includes('rusak') || ['rr', 'rs', 'rb'].includes(k);
    })
    .sort((a, b) => (Number(b.no) || 0) - (Number(a.no) || 0))
    .slice(0, 5);

  const grid = document.getElementById('terbaruGrid');
  if (!grid) return;

  if (rusak.length === 0) {
    grid.innerHTML = '<p style="font-size:13px; color:var(--ink-faint);">Belum ada data kerusakan tercatat.</p>';
    return;
  }

  grid.innerHTML = rusak.map((d) => {
    const k = String(d.kondisi || '').toLowerCase();
    let bg = 'linear-gradient(135deg,#F0A93D,#FFC369)';
    let tagColor = 'var(--warn-ink)';

    if (k.includes('sedang') || k === 'rs') {
      bg = 'linear-gradient(135deg,#E97412,#FB923C)';
      tagColor = '#fff';
    } else if (k.includes('berat') || k === 'rb') {
      bg = 'linear-gradient(135deg,#E5484D,#FF7B7F)';
      tagColor = 'var(--danger-ink)';
    }

    return `
    <a class="terbaru-card" href="kerusakan.html?jenis=${encodeURIComponent(d.nama)}">
      <div class="terbuka-thumb" style="background:${bg}">
        <span class="tag" style="color:${tagColor}">${escapeHtml(d.kondisiLabel || d.kondisi)}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>
      </div>
      <div class="terbaru-body">
        <div class="tb-title">${escapeHtml(d.nama)}</div>
        <div class="tb-meta">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          ${escapeHtml(d.lokasi || d.kecamatan || 'Lokasi tidak tercatat')}
        </div>
      </div>
    </a>`;
  }).join('');
}

fetch('../api/public.php', { cache: 'no-store' })
  .then(async res => {
    const payload = await res.json();
    if (!res.ok || !Array.isArray(payload.data)) throw new Error(payload.error || 'Respons API publik tidak valid.');
    return payload;
  })
  .then(payload => {
    const { total, rekapKondisi, data } = payload;

    const elTotal = document.getElementById('kcTotal');
    const elRingan = document.getElementById('kcRingan');
    const elSedang = document.getElementById('kcSedang');
    const elBerat = document.getElementById('kcBerat');

    if (elTotal) elTotal.textContent = total ?? 0;
    if (elRingan) elRingan.textContent = rekapKondisi?.ringan ?? 0;
    if (elSedang) elSedang.textContent = rekapKondisi?.sedang ?? 0;
    if (elBerat) elBerat.textContent = rekapKondisi?.berat ?? 0;

    renderKategoriGrid(data || []);
    renderTerbaruGrid(data || []);
  })
  .catch(err => {
    console.error('Gagal mengambil data publik:', err);
    const grid = document.getElementById('terbaruGrid');
    if (grid) grid.innerHTML = '<p style="font-size:13px;color:var(--ink-faint);">Data kerusakan belum dapat dimuat. Silakan coba beberapa saat lagi.</p>';
  });
