const $ = id => document.getElementById(id);
const CATEGORIES = ['FOOD', 'SHOPPING', 'TRANSPORT', 'EDUCATION', 'ENTERTAINMENT', 'HEALTHCARE', 'BILLS', 'SALARY', 'FREELANCE', 'OTHER'];
const options = CATEGORIES.map(c => `<option value="${c}">${nice(c)}</option>`).join('');
$('category').insertAdjacentHTML('beforeend', options);
$('tx').elements.category.innerHTML = options;

const txForm = $('tx'), filters = $('filters');
const dialog = new bootstrap.Modal($('editor'));
let page = 0, items = [], editing = null, latest = 0;

function say(text) { $('notice').textContent = text; $('notice').classList.toggle('d-none', !text); }

async function load() {
  const query = new URLSearchParams([...new FormData(filters)].filter(([, v]) => v));
  query.set('page', page);
  const request = ++latest;
  try {
    const data = await api('/api/transactions?' + query);
    if (request !== latest) return;
    if (page > 0 && !data.items.length) { page--; return load(); }
    items = data.items;
    $('rows').innerHTML = items.map(t => `<tr>
      <td><strong>${esc(t.title)}</strong><div class="muted small">${esc(t.description)}</div></td>
      <td>${nice(t.category)}</td><td>${shortDate(t.date)}</td><td>${t.paymentMethod === 'UPI' ? 'UPI' : nice(t.paymentMethod)}</td>
      <td class="text-end fw-bold ${t.type === 'INCOME' ? 'up' : ''}">${rupees(t.type === 'INCOME' ? t.amount : -t.amount)}</td>
      <td class="text-end text-nowrap"><button class="btn btn-ghost btn-sm" data-edit="${t.id}" aria-label="Edit ${esc(t.title)}"><i class="bi bi-pencil"></i></button>
      <button class="btn btn-ghost btn-sm" data-delete="${t.id}" aria-label="Delete ${esc(t.title)}"><i class="bi bi-trash"></i></button></td></tr>`).join('')
      || '<tr><td colspan="6" class="muted">No transactions found. Add one, or clear the filters.</td></tr>';
    $('count').textContent = `${data.totalItems} found, page ${data.totalPages ? data.page + 1 : 0} of ${data.totalPages}`;
    $('prev').disabled = page === 0;
    $('next').disabled = page + 1 >= data.totalPages;
  } catch (error) { say(error.message); }
}

function open(t) {
  editing = t?.id ?? null;
  txForm.reset();
  $('form-error').textContent = '';
  $('editor-title').textContent = t ? 'Edit transaction' : 'Add transaction';
  txForm.elements.date.value = new Date().toLocaleDateString('en-CA');
  if (t) for (const [key, value] of Object.entries(t)) if (txForm.elements[key]) txForm.elements[key].value = value ?? '';
  dialog.show();
}

$('add').addEventListener('click', () => open());
$('rows').addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  const t = items.find(x => x.id === Number(button.dataset.edit || button.dataset.delete));
  if (button.dataset.edit) return open(t);
  if (!confirm(`Delete "${t.title}"?`)) return;
  try { await api('/api/transactions/' + t.id, 'DELETE'); say(''); load(); }
  catch (error) { say(error.message); }
});
txForm.addEventListener('submit', async event => {
  event.preventDefault();
  const save = txForm.querySelector('[type="submit"]');
  save.disabled = true;
  try {
    await api('/api/transactions' + (editing ? '/' + editing : ''), editing ? 'PUT' : 'POST', Object.fromEntries(new FormData(txForm)));
    dialog.hide(); say(''); load();
  } catch (error) { $('form-error').textContent = error.message; }
  finally { save.disabled = false; }
});
filters.addEventListener('input', () => { page = 0; load(); });
filters.addEventListener('reset', () => setTimeout(() => { page = 0; load(); }));
filters.addEventListener('submit', event => event.preventDefault());
$('prev').addEventListener('click', () => { page--; load(); });
$('next').addEventListener('click', () => { page++; load(); });
load();
