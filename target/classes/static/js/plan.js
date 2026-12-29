const $ = id => document.getElementById(id);
const CATEGORIES = ['FOOD', 'SHOPPING', 'TRANSPORT', 'EDUCATION', 'ENTERTAINMENT', 'HEALTHCARE', 'BILLS', 'OTHER'];
$('budget').elements.category.innerHTML = CATEGORIES.map(c => `<option value="${c}">${nice(c)}</option>`).join('');
let plan, goalId = null;

function say(text) { $('notice').textContent = text; $('notice').classList.toggle('d-none', !text); }
const meter = (part, whole) => `<div class="meter my-1"><i class="${part > whole ? 'warn' : ''}" style="width:${Math.min(100, part / whole * 100)}%"></i></div>`;
const remove = (kind, id, label) => `<button class="btn btn-ghost btn-sm" data-kind="${kind}" data-id="${id}" aria-label="Delete ${esc(label)}"><i class="bi bi-trash"></i></button>`;

async function load() {
  plan = await api('/api/plan');
  $('budget-list').innerHTML = plan.budgets.map(b => `<li class="mb-3"><div class="d-flex justify-content-between align-items-center"><strong>${nice(b.category)}</strong>${remove('budgets', b.id, nice(b.category) + ' budget')}</div>
    ${meter(b.spent, b.limit)}<span class="muted">${rupees(b.spent)} of ${rupees(b.limit)}</span></li>`).join('') || '<li class="muted">No budgets this month. Set one above.</li>';
  $('goal-list').innerHTML = plan.goals.map(g => `<li class="mb-3"><div class="d-flex justify-content-between align-items-center"><strong>${esc(g.name)}</strong><span><button class="btn btn-ghost btn-sm" data-edit="${g.id}" aria-label="Edit ${esc(g.name)}"><i class="bi bi-pencil"></i></button> ${remove('goals', g.id, g.name)}</span></div>
    ${meter(Math.min(g.saved, g.target), g.target)}<span class="muted">${rupees(g.saved)} of ${rupees(g.target)} by ${shortDate(g.date)}</span></li>`).join('') || '<li class="muted">No goals yet. Add one above.</li>';
  $('insight-list').innerHTML = plan.insights.map(i => `<li class="insight mb-2">${esc(i)}</li>`).join('');
}

async function run(action) {
  try { await action(); say(''); await load(); return true; }
  catch (error) { say(error.message); return false; }
}
function resetGoal() { goalId = null; $('goal').reset(); $('goal-save').textContent = 'Add goal'; }

for (const id of ['budget', 'goal']) $(id).addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const url = id === 'budget' ? '/api/plan/budgets' : '/api/plan/goals' + (goalId ? '/' + goalId : '');
  if (await run(() => api(url, id === 'goal' && goalId ? 'PUT' : 'POST', data))) id === 'goal' ? resetGoal() : event.target.reset();
});
document.querySelector('main').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.dataset.kind && confirm('Delete this record?')) {
    resetGoal();
    run(() => api(`/api/plan/${button.dataset.kind}/${button.dataset.id}`, 'DELETE'));
  } else if (button?.dataset.edit) {
    const goal = plan.goals.find(g => g.id === Number(button.dataset.edit));
    goalId = goal.id;
    for (const key of ['name', 'target', 'saved', 'date']) $('goal').elements[key].value = goal[key];
    $('goal-save').textContent = 'Save goal';
    $('goal').elements.saved.focus();
  }
});
run(async () => {});
