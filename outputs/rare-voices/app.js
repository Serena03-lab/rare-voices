const stories = window.stories || [];
const grid = document.querySelector('#storyGrid');
const condition = document.querySelector('#condition');
const theme = document.querySelector('#theme');
const search = document.querySelector('#search');
const coverStyle = s => `--cover:${s.cover};--shape:${s.shape};--person:${s.person}`;

function render() {
  const c = condition.value, t = theme.value, q = search.value.trim().toLowerCase();
  const found = stories.filter(s => (c === 'all' || s.condition === c) && (t === 'all' || s.theme === t) && (!q || `${s.name} ${s.condition} ${s.theme} ${s.title} ${s.excerpt}`.toLowerCase().includes(q)));
  document.querySelector('#count').textContent = String(found.length).padStart(2, '0');
  document.querySelector('#emptyState').hidden = found.length > 0;
  grid.innerHTML = found.map(s => `<article class="story-card" tabindex="0" role="button" aria-label="阅读 ${s.name} 的故事" data-id="${s.id}"><div class="story-cover" style="${coverStyle(s)}"><span class="cover-letter">${s.initial}</span><span class="cover-caption">A RARE VOICE · ${s.place}</span></div><div class="story-meta"><div class="story-tags"><span>${s.condition}</span><span>${s.theme}</span></div><h3>${s.title}</h3><p>${s.excerpt}</p><span class="read-link">Read ${s.name}'s story <b>↗</b></span></div></article>`).join('');
  const chips = [];
  if (c !== 'all') chips.push(c);
  if (t !== 'all') chips.push(t);
  if (q) chips.push(`“${q}”`);
  document.querySelector('#activeFilters').innerHTML = chips.map(x => `<span class="filter-chip">${x}</span>`).join('');
  document.querySelectorAll('.story-card').forEach(card => {
    card.addEventListener('click', () => openStory(card.dataset.id));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStory(card.dataset.id); } });
  });
}
function openStory(id) {
  const s = stories.find(x => x.id === id);
  if (!s) return;
  const blocks = s.blocks.map(b => b.type === 'heading' ? `<h3>${b.text}</h3>` : `<p>${b.text}</p>`).join('');
  document.querySelector('#dialogContent').innerHTML = `<div class="dialog-hero" style="${coverStyle(s)}"><span>${s.condition.toUpperCase()} · ${s.place}</span></div><article class="dialog-body"><div class="story-tags"><span>${s.theme}</span><span>${s.date || s.place}</span></div><h2>${s.title}</h2><p class="story-lead">${s.lead}</p>${blocks}<div class="dialog-signoff">— ${s.name} &nbsp; / &nbsp; A RARE VOICE</div></article>`;
  document.querySelector('#storyDialog').showModal();
}
condition.addEventListener('change', render);
theme.addEventListener('change', render);
search.addEventListener('input', render);
render();
document.querySelector('.dialog-close').addEventListener('click', () => document.querySelector('#storyDialog').close());
document.querySelectorAll('.dialog-close')[1].addEventListener('click', () => document.querySelector('#shareDialog').close());
document.querySelector('#shareButton').addEventListener('click', () => document.querySelector('#shareDialog').showModal());
document.querySelector('#closeShare').addEventListener('click', () => document.querySelector('#shareDialog').close());
document.querySelector('.menu-button').addEventListener('click', () => document.querySelector('.main-nav').classList.toggle('mobile-open'));
document.querySelectorAll('.main-nav a').forEach(a => a.addEventListener('click', () => document.querySelector('.main-nav').classList.remove('mobile-open')));
