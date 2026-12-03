// ============ HELPER BERSAMA (dipakai di semua halaman publik) ============
function kondisiBadgeClass(kode) {
  const k = String(kode || '').trim().toLowerCase();
  if (k === 'baik' || k === 'b') return 'b-baik';
  if (k === 'rusak ringan' || k === 'rr') return 'b-ringan';
  if (k === 'rusak sedang' || k === 'rs') return 'b-sedang';
  if (k === 'rusak berat' || k === 'rb') return 'b-berat';
  return 'b-na';
}

function kondisiLabel(kode) {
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

function progresBadgeClass(nilai) {
  const l = progresLabel(nilai);
  if (l === 'Sedang Ditangani') return 'p-proses';
  if (l === 'Selesai Ditangani') return 'p-selesai';
  return 'p-belum';
}


// Mencegah teks dari database ditafsirkan sebagai HTML.
function escapeHtml(nilai) {
  return String(nilai ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
