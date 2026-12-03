// ============ AUTH GUARD ============
// Dipasang di SEMUA halaman admin (kecuali login.html).
// Kalau sesi belum login / sudah habis, langsung dilempar balik ke login.html.

fetch('../api/session_check.php')
  .then(res => res.json())
  .then(data => {
    if (!data.loggedIn) {
      window.location.href = 'login.html';
      return;
    }
    const namaEl = document.querySelector('.user-chip > div:first-child > div:first-child');
    if (namaEl) namaEl.textContent = data.nama;
  })
  .catch(() => {
    window.location.href = 'login.html';
  });

document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.querySelector('.nav-item.logout');
  if (!logoutBtn) return;
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    fetch('../api/logout.php').finally(() => {
      window.location.href = 'login.html';
    });
  });
});
