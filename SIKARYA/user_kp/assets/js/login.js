// ============ LOGIN ADMIN ============
const passwordInput = document.getElementById('loginPassword');
const formLogin = document.getElementById('formLogin');
const submitBtn = formLogin.querySelector('button[type="submit"]');

document.getElementById('toggleLoginPass').addEventListener('click', () => {
  const isText = passwordInput.type === 'text';
  passwordInput.type = isText ? 'password' : 'text';
});

let errorBox = document.getElementById('loginError');
if (!errorBox) {
  errorBox = document.createElement('div');
  errorBox.id = 'loginError';
  errorBox.style.cssText = 'color:#A6362B; font-size:12.5px; text-align:center; margin-top:-6px;';
  formLogin.insertBefore(errorBox, submitBtn);
}

formLogin.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = passwordInput.value;
  errorBox.textContent = '';

  if (!username || !password) return;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Memproses...';

  fetch('../api/login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        window.location.href = 'dashboard.html';
      } else {
        errorBox.textContent = data.message || 'Login gagal.';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Masuk';
      }
    })
    .catch(() => {
      errorBox.textContent = 'Tidak bisa terhubung ke server. Coba lagi.';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Masuk';
    });
});
