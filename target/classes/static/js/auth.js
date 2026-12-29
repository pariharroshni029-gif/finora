// Sends requests with the CSRF token Spring Security puts in the XSRF-TOKEN cookie.
const csrfCookie = () => document.cookie.split('; ').find(c => c.startsWith('XSRF-TOKEN='))?.split('=')[1];

async function send(url, body, type) {
  if (!csrfCookie()) await fetch('/api/status');
  const headers = { 'X-XSRF-TOKEN': decodeURIComponent(csrfCookie() || '') };
  if (type) headers['Content-Type'] = type;
  return fetch(url, { method: 'POST', headers, body });
}

const authForm = document.querySelector('form[data-auth]');
if (authForm) {
  const message = authForm.querySelector('[role="status"]');
  const button = authForm.querySelector('[type="submit"]');
  const show = text => { message.textContent = text; message.classList.toggle('d-none', !text); };
  const confirmPassword = authForm.elements.confirm;
  const checkMatch = () => confirmPassword?.setCustomValidity(
    confirmPassword.value === authForm.elements.password.value ? '' : 'Passwords must match.');

  if (new URLSearchParams(location.search).has('registered')) show('Account created. Log in to continue.');
  authForm.addEventListener('input', () => { checkMatch(); show(''); });
  authForm.addEventListener('submit', async event => {
    event.preventDefault();
    checkMatch();
    authForm.classList.add('was-validated');
    if (!authForm.checkValidity()) return;
    const data = Object.fromEntries(new FormData(authForm));
    button.disabled = true;
    show('Please wait…');
    try {
      if (authForm.dataset.auth === 'login') {
        const response = await send('/api/auth/login', new URLSearchParams(data), 'application/x-www-form-urlencoded');
        if (response.ok) return location.assign('dashboard.html');
        show(response.status === 401 ? 'Email or password is incorrect.' : 'Could not log in. Reload and try again.');
      } else {
        const { name, email, password } = data;
        const response = await send('/api/auth/register', JSON.stringify({ name, email, password }), 'application/json');
        if (response.ok) return location.assign('login.html?registered');
        const problem = await response.json().catch(() => ({}));
        show(problem.detail || 'Could not create the account. Reload and try again.');
      }
    } catch (error) {
      show('The server cannot be reached. Check that the application is running.');
    } finally {
      button.disabled = false;
    }
  });
}

document.querySelectorAll('[data-logout]').forEach(b => b.addEventListener('click', async () => {
  const response = await send('/api/auth/logout');
  if (response.ok) location.assign('login.html');
  else alert('Could not log out. Reload the page and try again.');
}));

const userName = document.getElementById('user-name');
if (userName) {
  fetch('/api/auth/me').then(response => {
    if (response.status === 401) return location.assign('login.html');
    return response.json().then(user => { userName.textContent = user.name; });
  });
}
