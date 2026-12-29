const rupees = n => (n < 0 ? '−' : '') + '₹' + Math.abs(n).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const nice = s => s.charAt(0) + s.slice(1).toLowerCase().replace('_', ' ');
const shortDate = d => new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// JSON request with the CSRF header. Sends the user to login when the session has ended.
async function api(url, method = 'GET', body) {
  if (method !== 'GET' && !csrfCookie()) await fetch('/api/status');
  const headers = method === 'GET' ? {} : { 'X-XSRF-TOKEN': decodeURIComponent(csrfCookie() || ''), 'Content-Type': 'application/json' };
  const response = await fetch(url, { method, headers, body: body && JSON.stringify(body) });
  if (response.status === 401) { location.assign('login.html'); throw new Error('Session ended. Log in again.'); }
  const data = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.detail || 'Request failed. Reload and try again.');
  return data;
}
