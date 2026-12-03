
// ============ DATA KERUSAKAN (PUBLIK) ============
let daftarPublik = [];

const tabelPublik = document.getElementById('tabelPublik');
const fSearch = document.getElementById('fSearch');
const fJenis = document.getElementById('fJenis');
const fKondisi = document.getElementById('fKondisi');
const fProgres = document.getElementById('fProgres');

// Elemen modal foto
const modalFoto = document.getElementById('modalFotoKerusakan');
const isiFoto = document.getElementById('isiFotoKerusakan');
const tombolTutupFoto = document.getElementById('tutupModalFoto');

function normalisasi(str) {
  const s = String(str || '').trim().toLowerCase();
  if (s === 'rr' || s === 'rusak ringan') return 'rusak ringan';
  if (s === 'rs' || s === 'rusak sedang') return 'rusak sedang';
  if (s === 'rb' || s === 'rusak berat') return 'rusak berat';
  if (s === 'b' || s === 'baik') return 'baik';
  return s;
}

function isiFilterJenis() {
  const select = fJenis;
  select.querySelectorAll('option:not(:first-child)').forEach(o => o.remove());

  const daftarJenis = [...new Set(daftarPublik.map(d => d.nama))]
    .filter(Boolean)
    .sort();

  daftarJenis.forEach(nama => {
    const opt = document.createElement('option');
    opt.value = nama;
    opt.textContent = nama;
    select.appendChild(opt);
  });
}

function ambilDataTersaring() {
  const kata = fSearch.value.trim().toLowerCase();

  return daftarPublik.filter(d => {
    const cocokKata = !kata ||
      (d.nama || '').toLowerCase().includes(kata) ||
      (d.lokasi || '').toLowerCase().includes(kata) ||
      (d.kecamatan || '').toLowerCase().includes(kata);

    const cocokJenis = !fJenis.value || d.nama === fJenis.value;

    const cocokKondisi = !fKondisi.value ||
      normalisasi(d.kondisi) === normalisasi(fKondisi.value) ||
      normalisasi(d.kondisiLabel) === normalisasi(fKondisi.value);

    const cocokProgres = !fProgres.value || progresLabel(d.progres) === fProgres.value;

    return cocokKata && cocokJenis && cocokKondisi && cocokProgres;
  });
}

// Membuka modal foto
function bukaModalFoto(id) {
  const aset = daftarPublik.find(d => Number(d.id) === Number(id));

  if (!aset) return;

  isiFoto.innerHTML = '';

  if (aset.foto_kerusakan) {
    const gambar = document.createElement('img');

    gambar.src = '../' + aset.foto_kerusakan;
    gambar.alt = 'Foto kerusakan ' + (aset.nama || 'infrastruktur');
    gambar.className = 'gambar-kerusakan';

    gambar.onerror = () => {
      isiFoto.innerHTML = '<p>Data belum tersedia</p>';
    };

    isiFoto.appendChild(gambar);
  } else {
    isiFoto.innerHTML = '<p>Data belum tersedia</p>';
  }

  modalFoto.style.display = 'flex';
}

// Menutup modal
function tutupModalFoto() {
  modalFoto.style.display = 'none';
  isiFoto.innerHTML = '';
}

// Klik tombol Lihat Foto
tabelPublik.addEventListener('click', e => {
  const tombol = e.target.closest('.btn-lihat-foto');

  if (tombol) {
    bukaModalFoto(tombol.dataset.id);
  }
});

tombolTutupFoto.addEventListener('click', tutupModalFoto);

modalFoto.addEventListener('click', e => {
  if (e.target === modalFoto) {
    tutupModalFoto();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    tutupModalFoto();
  }
});

// Menampilkan tabel
function renderTabelPublik() {
  const data = ambilDataTersaring();

  tabelPublik.innerHTML = '';

  document.getElementById('tabelInfo').textContent =
    `${data.length} dari ${daftarPublik.length} data`;

  if (data.length === 0) {
    tabelPublik.innerHTML = `
      <tr class="empty-row">
        <td colspan="7">Tidak ada data yang cocok dengan pencarian/filter ini.</td>
      </tr>
    `;
    return;
  }

  data.forEach(d => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td class="col-no">${d.no}</td>
      <td>${escapeHtml(d.nama)}</td>
      <td>${escapeHtml(d.lokasi || '-')}</td>
      <td>${escapeHtml(d.kecamatan || '-')}</td>
      <td>
        <span class="badge ${kondisiBadgeClass(d.kondisi)}">
          ${escapeHtml(d.kondisiLabel || d.kondisi)}
        </span>
      </td>
      <td>
        <span class="badge badge-progres ${progresBadgeClass(d.progres)}">
          ${progresLabel(d.progres)}
        </span>
      </td>
      <td>
        <button
          type="button"
          class="btn-lihat-foto"
          data-id="${Number(d.id)}">
          Lihat Foto
        </button>
      </td>
    `;

    tabelPublik.appendChild(tr);
  });
}

// Event pencarian dan filter
[fSearch, fJenis, fKondisi, fProgres].forEach(el => {
  el.addEventListener('input', renderTabelPublik);
  el.addEventListener('change', renderTabelPublik);
});

// Reset filter
document.getElementById('btnResetFilter').addEventListener('click', () => {
  fSearch.value = '';
  fJenis.value = '';
  fKondisi.value = '';
  fProgres.value = '';
  renderTabelPublik();
});

// ---- Init ----
fetch('../api/public.php', { cache: 'no-store' })
  .then(res => res.json())
  .then(payload => {
    daftarPublik = payload.data || [];
    isiFilterJenis();

    const params = new URLSearchParams(window.location.search);
    const jenisParam = params.get('jenis');

    if (jenisParam) fJenis.value = jenisParam;

    renderTabelPublik();
  })
  .catch(err => {
    console.error('Gagal mengambil data kerusakan:', err);
    document.getElementById('tabelInfo').textContent = 'Gagal memuat data.';
  });
