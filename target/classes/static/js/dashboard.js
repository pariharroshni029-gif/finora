const last = list => list[list.length - 1], prev = list => list[list.length - 2];
document.getElementById('month').textContent = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

api('/api/transactions/summary').then(DATA => {
const savings = DATA.income.map((v, i) => v - DATA.expense[i]);

// Overview cards. "good" says whether a rise is good news for that figure.
document.getElementById('stats').innerHTML = [
  ['Total balance', DATA.balance, 'bank', true], ['Monthly income', DATA.income, 'arrow-down-circle', true],
  ['Monthly expenses', DATA.expense, 'arrow-up-circle', false], ['Savings', savings, 'piggy-bank', true]
].map(([name, series, icon, good]) => {
  const change = prev(series) ? (last(series) - prev(series)) / Math.abs(prev(series)) * 100 : 0;
  const trend = change === 0 ? 'dash' : change > 0 ? 'arrow-up-right' : 'arrow-down-right';
  const tone = change === 0 ? 'muted' : (change > 0) === good ? 'up' : 'down';
  return `<div class="col-sm-6 col-xl-3"><article class="card-f stat h-100">
    <div class="d-flex justify-content-between"><span class="muted">${name}</span><i class="bi bi-${icon}" aria-hidden="true"></i></div>
    <p class="value">${rupees(last(series))}</p>
    <span class="${tone}"><i class="bi bi-${trend}" aria-hidden="true"></i> ${prev(series) ? Math.abs(change).toFixed(1) + '% ' + (change > 0 ? 'higher' : change < 0 ? 'lower' : 'change') : 'No earlier figure'}</span>
    <span class="muted">${prev(series) ? 'than last month' : ''}</span></article></div>`;
}).join('');

function showRows(query) {
  const found = DATA.recent.filter(t => (t.title + ' ' + t.category).toLowerCase().includes(query.toLowerCase()));
  document.getElementById('rows').innerHTML = found.map(t =>
    `<tr><td>${esc(t.title)}</td><td>${nice(t.category)}</td><td>${shortDate(t.date)}</td><td class="text-end ${t.type === 'INCOME' ? 'up' : ''}">${rupees(t.type === 'INCOME' ? t.amount : -t.amount)}</td></tr>`
  ).join('') || '<tr><td colspan="4" class="muted">No transactions to show.</td></tr>';
}
showRows('');
document.getElementById('search').addEventListener('input', e => showRows(e.target.value));
api('/api/plan').then(plan => {
  document.getElementById('notes').innerHTML = plan.insights.map(i => `<li><span class="dropdown-item-text">${esc(i)}</span></li>`).join('');
  document.getElementById('goal-summary').innerHTML = plan.goals.map(g => `<li class="mb-3"><strong>${esc(g.name)}</strong><div class="meter my-1"><i style="width:${Math.min(100, g.saved / g.target * 100)}%"></i></div><span class="muted">${rupees(g.saved)} of ${rupees(g.target)}</span></li>`).join('') || '<li class="muted">No goals yet.</li>';
}).catch(() => {});

const notice = document.getElementById('notice');
document.querySelectorAll('[data-soon]').forEach(b => b.addEventListener('click', () => {
  notice.textContent = b.dataset.soon;
  notice.classList.remove('d-none');
  bootstrap.Offcanvas.getInstance(document.getElementById('side'))?.hide();
  window.scrollTo(0, 0);
}));
document.querySelectorAll('[data-nav]').forEach(a => a.addEventListener('click', () =>
  bootstrap.Offcanvas.getInstance(document.getElementById('side'))?.hide()));

let charts = [];
function drawCharts() {
  if (!window.Chart) { notice.textContent = 'Charts could not load. Check your internet connection.'; notice.classList.remove('d-none'); return; }
  charts.forEach(c => c.destroy());
  const css = getComputedStyle(document.documentElement);
  Chart.defaults.color = css.getPropertyValue('--muted').trim();
  Chart.defaults.borderColor = css.getPropertyValue('--line').trim();
  Chart.defaults.font.family = 'Manrope, sans-serif';
  const make = (id, type, data, options = {}) =>
    new Chart(document.getElementById(id), { type, data, options: { maintainAspectRatio: false, ...options } });
  const line = (label, data, color) => ({ label, data, borderColor: color, backgroundColor: color, tension: .35 });
  charts = [
    make('flow', 'line', { labels: DATA.months, datasets: [line('Income', DATA.income, '#059669'), line('Expenses', DATA.expense, '#8b83e6')] }),
    make('cats', 'doughnut', { labels: Object.keys(DATA.categories).map(nice), datasets: [{ data: Object.values(DATA.categories), borderWidth: 0,
      backgroundColor: ['#3b4f7d', '#8b83e6', '#b9b3f5', '#059669', '#6ee7b7', '#d97706', '#94a3b8', '#0ea5e9', '#db2777', '#a16207'] }] }, { cutout: '68%', plugins: { legend: { position: 'bottom' } } }),
    make('spend', 'bar', { labels: DATA.months, datasets: [{ label: 'Spent', data: DATA.expense, backgroundColor: '#8b83e6', borderRadius: 8 }] })
  ];
}
drawCharts();
new MutationObserver(drawCharts).observe(document.documentElement, { attributeFilter: ['data-bs-theme'] });
}).catch(error => {
  const box = document.getElementById('notice');
  box.textContent = error.message;
  box.classList.remove('d-none');
});
