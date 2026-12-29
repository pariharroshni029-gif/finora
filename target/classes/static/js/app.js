const root = document.documentElement;
const toggle = document.querySelector('[data-theme-toggle]');
const label = () => { toggle.textContent = root.getAttribute('data-bs-theme') === 'dark' ? 'Light mode' : 'Dark mode'; };
if (toggle) {
  label();
  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('finora-theme', next); } catch (e) {}
    label();
  });
}

document.querySelectorAll('[data-reveal]').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.reveal);
    input.type = input.type === 'password' ? 'text' : 'password';
    button.textContent = input.type === 'password' ? 'Show' : 'Hide';
  });
});

const form = document.querySelector('form[data-done]');
if (form) {
  const checkMatch = () => form.querySelectorAll('[data-match]').forEach(input => {
    const other = document.getElementById(input.dataset.match);
    input.setCustomValidity(input.value === other.value ? '' : 'Passwords must match.');
  });
  const message = form.querySelector('[role="status"]');
  form.addEventListener('input', () => { checkMatch(); message.classList.add('d-none'); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    checkMatch();
    const valid = form.checkValidity();
    form.classList.add('was-validated');
    message.textContent = form.dataset.done;
    message.classList.toggle('d-none', !valid);
  });
}
