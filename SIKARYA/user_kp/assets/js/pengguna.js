// ============ MANAJEMEN PENGGUNA (ADMIN) ============
let daftarPengguna = [];
let sesiSaatIni = null;

const tabelPengguna = document.getElementById('tabelPengguna');

fetch('../api/session_check.php', { credentials: 'same-origin', cache: 'no-store' })
  .then(res => res.json())
  .then(data => { if (data.loggedIn) sesiSaatIni = data; });

function muatDataPengguna() {
  fetch('../api/pengguna.php', { credentials: 'same-origin', cache: 'no-store' })
    .then(async res => {
      const data = await res.json();
      if (!res.ok || !Array.isArray(data)) {
        throw new Error(data.error || 'Respons API pengguna tidak valid.');
      }
      daftarPengguna = data;
      renderTabelPengguna();
    })
    .catch(err => {
      console.error('Gagal mengambil data pengguna:', err);
      tabelPengguna.innerHTML = '<tr class="empty-row"><td colspan="4">Data pengguna gagal dimuat. Periksa API pengguna.php.</td></tr>';
    });
}

function renderTabelPengguna() {
  tabelPengguna.innerHTML = '';
  if (!daftarPengguna.length) {
    tabelPengguna.innerHTML = '<tr class="empty-row"><td colspan="4">Belum ada akun pengguna.</td></tr>';
    return;
  }
  daftarPengguna.forEach((p, index) => {
    const isSelf = sesiSaatIni && sesiSaatIni.username === p.username;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="col-no">${index + 1}</td>
      <td>${p.nama || '-'}</td>
      <td class="code">${p.username}${isSelf ? ' <span style="color:var(--ink-faint); font-weight:400;">(Anda)</span>' : ''}</td>
      <td class="col-aksi">
        <button class="icon-btn btn-edit" data-id="${p.id}" aria-label="Edit">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
        </button>
        ${!isSelf ? `
        <button class="icon-btn danger btn-hapus" data-id="${p.id}" aria-label="Hapus">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>` : ''}
      </td>
    `;
    tabelPengguna.appendChild(tr);
  });

  document.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', () => bukaModalEdit(Number(btn.dataset.id)));
  });
  document.querySelectorAll('.btn-hapus').forEach(btn => {
    btn.addEventListener('click', () => hapusPengguna(Number(btn.dataset.id)));
  });
}

// ---- Modal ----
const modalPengguna = document.getElementById('modalPengguna');
const modalTitle = document.getElementById('modalTitle');
const formPengguna = document.getElementById('formPengguna');
const penggunaIdInput = document.getElementById('penggunaId');
const namaLengkapInput = document.getElementById('namaLengkap');
const usernameFormInput = document.getElementById('usernameForm');
const passwordFormInput = document.getElementById('passwordForm');
const passwordHint = document.getElementById('passwordHint');

document.getElementById('togglePassForm').addEventListener('click', () => {
  passwordFormInput.type = passwordFormInput.type === 'text' ? 'password' : 'text';
});

function bukaModalTambah() {
  modalTitle.textContent = 'Tambah Pengguna Baru';
  formPengguna.reset();
  penggunaIdInput.value = '';
  passwordFormInput.required = true;
  passwordFormInput.placeholder = 'Minimal 6 karakter';
  passwordHint.style.display = 'none';
  modalPengguna.classList.add('open');
  namaLengkapInput.focus();
}

function bukaModalEdit(id) {
  const p = daftarPengguna.find(x => x.id === id);
  if (!p) return;
  modalTitle.textContent = 'Edit Data Pengguna';
  penggunaIdInput.value = p.id;
  namaLengkapInput.value = p.nama || '';
  usernameFormInput.value = p.username;
  passwordFormInput.value = '';
  passwordFormInput.required = false;
  passwordFormInput.placeholder = 'Kosongkan jika tidak diubah';
  passwordHint.style.display = 'block';
  modalPengguna.classList.add('open');
  namaLengkapInput.focus();
}

function tutupModal() {
  modalPengguna.classList.remove('open');
  formPengguna.reset();
}

document.getElementById('btnTambahPengguna').addEventListener('click', bukaModalTambah);
document.getElementById('modalCloseBtn').addEventListener('click', tutupModal);
document.getElementById('modalCancelBtn').addEventListener('click', tutupModal);
modalPengguna.addEventListener('click', (e) => {
  if (e.target === modalPengguna) tutupModal();
});

formPengguna.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = penggunaIdInput.value;
  const nama = namaLengkapInput.value.trim();
  const username = usernameFormInput.value.trim();
  const password = passwordFormInput.value;

  if (!username) return;
  if (!id && !password) { alert('Password wajib diisi untuk pengguna baru.'); return; }

  const payload = { nama, username, password };
  const request = id
    ? fetch('../api/pengguna.php', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, id: Number(id) }) })
    : fetch('../api/pengguna.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });

  request
    .then(res => res.json())
    .then(res => {
      if (res.error) { alert(res.error); return; }
      muatDataPengguna();
      tutupModal();
    })
    .catch(() => alert('Gagal menyimpan data pengguna.'));
});

function hapusPengguna(id) {
  const p = daftarPengguna.find(x => x.id === id);
  if (!p) return;
  const yakin = confirm(`Hapus pengguna "${p.username}"?`);
  if (!yakin) return;

  fetch(`../api/pengguna.php?id=${id}`, { method: 'DELETE' })
    .then(res => res.json())
    .then(res => {
      if (res.error) { alert(res.error); return; }
      muatDataPengguna();
    })
    .catch(() => alert('Gagal menghapus pengguna.'));
}

muatDataPengguna();
