// ============ DATA ASET (ADMIN) ============
let daftarAset = [];

const tabelAset = document.getElementById('tabelAset');
const searchAset = document.getElementById('searchAset');

function badgeClassKode(kode) {
  const k = String(kode || '').trim().toLowerCase();
  if (k === 'baik' || k === 'b') return 'b-baik';
  if (k === 'rusak ringan' || k === 'rr') return 'b-ringan';
  if (k === 'rusak sedang' || k === 'rs') return 'b-sedang';
  if (k === 'rusak berat' || k === 'rb') return 'b-berat';
  return 'b-na';
}

function labelKode(kode) {
  const k = String(kode || '').trim().toLowerCase();
  if (k === 'baik' || k === 'b') return 'Baik';
  if (k === 'rusak ringan' || k === 'rr') return 'Rusak Ringan';
  if (k === 'rusak sedang' || k === 'rs') return 'Rusak Sedang';
  if (k === 'rusak berat' || k === 'rb') return 'Rusak Berat';
  return kode ? String(kode) : 'Tidak Tercatat';
}

function progresLabel(nilai) {
  const n = String(nilai || '').trim().toLowerCase();
  if (n === 'sedang ditangani') return 'Sedang Ditangani';
  if (n === 'selesai ditangani') return 'Selesai Ditangani';
  return 'Belum Ditangani';
}

function progresClass(nilai) {
  const l = progresLabel(nilai);
  if (l === 'Sedang Ditangani') return 'p-proses';
  if (l === 'Selesai Ditangani') return 'p-selesai';
  return 'p-belum';
}

function escapeHtml(teks) {
  return String(teks == null ? '' : teks)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function muatDataAset() {
  fetch('../api/aset.php')
    .then(res => res.json())
    .then(data => {
      daftarAset = Array.isArray(data) ? data : [];
      renderTabelAset();
    })
    .catch(err => console.error('Gagal mengambil data aset:', err));
}

function ambilAsetTersaring() {
  const kata = searchAset.value.trim().toLowerCase();
  if (!kata) return daftarAset;
  return daftarAset.filter(a =>
    (a.nama || '').toLowerCase().includes(kata) ||
    (a.lokasi || '').toLowerCase().includes(kata) ||
    (a.kecamatan || '').toLowerCase().includes(kata)
  );
}

function renderTabelAset() {
  const data = ambilAsetTersaring();
  tabelAset.innerHTML = '';

  if (data.length === 0) {
    tabelAset.innerHTML = `<tr class="empty-row"><td colspan="9">Tidak ada data yang cocok.</td></tr>`;
    return;
  }

  data.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="col-no">${a.no}</td>
      <td>${a.nama}</td>
      <td>${a.lokasi || '-'}</td>
      <td>${a.kecamatan || '-'}</td>
      <td><span class="badge ${badgeClassKode(a.kondisiSebelum)}">${labelKode(a.kondisiSebelum)}</span></td>
      <td><span class="badge ${badgeClassKode(a.kondisiSetelah)}">${labelKode(a.kondisiSetelah)}</span></td>
      <td><span class="badge badge-progres ${progresClass(a.progres)}">${progresLabel(a.progres)}</span></td>
      <td>${a.foto_kerusakan
        ? `<button type="button" class="btn-foto btn-lihat-foto-aset" data-id="${a.id}" title="Lihat foto kerusakan">
             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
             Lihat Foto
           </button>`
        : `<span class="foto-kosong">Belum ada foto</span>`}</td>
      <td class="col-aksi">
        <button class="icon-btn btn-edit-aset" data-id="${a.id}" aria-label="Edit" title="Edit">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
        </button>
        <button class="icon-btn danger btn-hapus-aset" data-id="${a.id}" aria-label="Hapus" title="Hapus">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </td>
    `;
    tabelAset.appendChild(tr);
  });

  document.querySelectorAll('.btn-edit-aset').forEach(btn => {
    btn.addEventListener('click', () => bukaModalEditAset(Number(btn.dataset.id)));
  });
  document.querySelectorAll('.btn-lihat-foto-aset').forEach(btn => {
    btn.addEventListener('click', () => bukaModalFoto(Number(btn.dataset.id)));
  });
  document.querySelectorAll('.btn-hapus-aset').forEach(btn => {
    btn.addEventListener('click', () => hapusAset(Number(btn.dataset.id)));
  });
}

searchAset.addEventListener('input', renderTabelAset);

// ---- Modal Aset ----
const modalAset = document.getElementById('modalAset');
const modalAsetTitle = document.getElementById('modalAsetTitle');
const formAset = document.getElementById('formAset');
const asetIdInput = document.getElementById('asetId');
const asetNoInput = document.getElementById('asetNo');
const asetNamaInput = document.getElementById('asetNama');
const asetLokasiInput = document.getElementById('asetLokasi');
const asetKecamatanInput = document.getElementById('asetKecamatan');
const asetKondisiSebelumInput = document.getElementById('asetKondisiSebelum');
const asetKondisiSetelahInput = document.getElementById('asetKondisiSetelah');
const asetFotoInput = document.getElementById('asetFoto');
const asetProgresInput = document.getElementById('asetProgres');
const fotoSaatIni = document.getElementById('fotoSaatIni');
const fotoSaatIniImg = document.getElementById('fotoSaatIniImg');

function bukaModalTambahAset() {
  modalAsetTitle.textContent = 'Tambah Aset Baru';
  formAset.reset();
  asetIdInput.value = '';
  asetProgresInput.value = 'Belum Ditangani';
  fotoSaatIni.style.display = 'none';
  // Nomor urut otomatis: terbesar + 1
  const maxNo = daftarAset.reduce((m, a) => Math.max(m, Number(a.no) || 0), 0);
  asetNoInput.value = maxNo + 1;
  modalAset.classList.add('open');
  asetNamaInput.focus();
}

function bukaModalEditAset(id) {
  const a = daftarAset.find(x => x.id === id);
  if (!a) return;
  modalAsetTitle.textContent = 'Edit Data Aset';
  asetIdInput.value = a.id;
  asetNoInput.value = a.no;
  asetNamaInput.value = a.nama;
  asetLokasiInput.value = a.lokasi || '';
  asetKecamatanInput.value = a.kecamatan || '';
  asetKondisiSebelumInput.value = labelKode(a.kondisiSebelum);
  asetKondisiSetelahInput.value = labelKode(a.kondisiSetelah);
  asetProgresInput.value = progresLabel(a.progres);
  if (a.foto_kerusakan) {
    fotoSaatIniImg.src = '../' + a.foto_kerusakan;
    fotoSaatIni.style.display = 'flex';
  } else {
    fotoSaatIni.style.display = 'none';
  }
  modalAset.classList.add('open');
  asetNamaInput.focus();
}

function tutupModalAset() {
  modalAset.classList.remove('open');
  formAset.reset();
}

document.getElementById('btnTambahAset').addEventListener('click', bukaModalTambahAset);
document.getElementById('modalAsetCloseBtn').addEventListener('click', tutupModalAset);
document.getElementById('modalAsetCancelBtn').addEventListener('click', tutupModalAset);
modalAset.addEventListener('click', (e) => {
  if (e.target === modalAset) tutupModalAset();
});


formAset.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = asetIdInput.value;

  const payload = new FormData();
  payload.append('no', asetNoInput.value);
  payload.append('nama', asetNamaInput.value.trim());
  payload.append('lokasi', asetLokasiInput.value.trim());
  payload.append('kecamatan', asetKecamatanInput.value.trim());
  payload.append('kondisiSebelum', asetKondisiSebelumInput.value);
  payload.append('kondisiSetelah', asetKondisiSetelahInput.value);
  payload.append('progres', asetProgresInput.value);

  if (id) {
    payload.append('id', id);
  }

  if (asetFotoInput.files.length > 0) {
    payload.append('foto_kerusakan', asetFotoInput.files[0]);
  }

  if (!payload.get('no') || !payload.get('nama')) {
    alert('Nomor urut dan nama barang wajib diisi.');
    return;
  }

  fetch('../api/aset.php', {
    method: 'POST',
    body: payload
  })
    .then(res => res.json())
    .then(res => {
      if (res.error) {
        alert(res.error);
        return;
      }

      muatDataAset();
      tutupModalAset();
    })
    .catch(() => alert('Gagal menyimpan data aset.'));
});


function hapusAset(id) {
  const a = daftarAset.find(x => x.id === id);
  if (!a) return;
  const yakin = confirm(`Hapus data aset "${a.nama}" (No. ${a.no})?`);
  if (!yakin) return;

  fetch(`../api/aset.php?id=${id}`, { method: 'DELETE' })
    .then(res => res.json())
    .then(res => {
      if (res.error) { alert(res.error); return; }
      muatDataAset();
    })
    .catch(() => alert('Gagal menghapus data aset.'));
}

// ---- Modal Lihat Foto ----
const modalFoto = document.getElementById('modalFoto');
const modalFotoTitle = document.getElementById('modalFotoTitle');
const fotoStage = document.getElementById('fotoStage');
const fotoMeta = document.getElementById('fotoMeta');
const fotoBukaTab = document.getElementById('fotoBukaTab');

function tampilkanFotoKosong(pesan) {
  fotoStage.innerHTML = `
    <div class="foto-empty">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
      ${escapeHtml(pesan)}
    </div>`;
  fotoBukaTab.style.display = 'none';
}

function bukaModalFoto(id) {
  const a = daftarAset.find(x => x.id === id);
  if (!a) return;

  modalFotoTitle.textContent = a.nama || 'Foto Aset';
  fotoMeta.innerHTML = `
    <span><strong>No. ${escapeHtml(a.no)}</strong></span>
    <span>·</span>
    <span>${escapeHtml(a.lokasi || a.kecamatan || '-')}</span>
    <span class="badge badge-progres ${progresClass(a.progres)}" style="margin-left:auto;">${progresLabel(a.progres)}</span>`;

  if (a.foto_kerusakan) {
    const url = '../' + a.foto_kerusakan;
    const img = new Image();
    img.alt = 'Foto kerusakan ' + (a.nama || '');
    img.onerror = () => tampilkanFotoKosong('Foto tidak dapat dimuat.');
    img.src = url;
    fotoStage.innerHTML = '';
    fotoStage.appendChild(img);
    fotoBukaTab.href = url;
    fotoBukaTab.style.display = 'inline-flex';
  } else {
    tampilkanFotoKosong('Belum ada foto kerusakan untuk aset ini.');
  }

  modalFoto.classList.add('open');
}

function tutupModalFoto() {
  modalFoto.classList.remove('open');
  fotoStage.innerHTML = '';
}

document.getElementById('modalFotoCloseBtn').addEventListener('click', tutupModalFoto);
document.getElementById('modalFotoOkBtn').addEventListener('click', tutupModalFoto);
modalFoto.addEventListener('click', (e) => { if (e.target === modalFoto) tutupModalFoto(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { tutupModalFoto(); tutupModalAset(); }
});

muatDataAset();
