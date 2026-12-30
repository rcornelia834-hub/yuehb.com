const root = document.documentElement;
const mode = document.getElementById('mode');
function setMode(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  mode.setAttribute('aria-pressed', String(dark));
}
setMode(root.dataset.theme === 'dark');
mode.addEventListener('click', () => {
  setMode(root.dataset.theme !== 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const filters = document.querySelectorAll('[data-topic]');
const articles = document.querySelectorAll('[data-category]');
for (const button of filters) {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;
    for (const tab of filters) tab.setAttribute('aria-pressed', String(tab === button));
    for (const article of articles) article.hidden = !!topic && topic !== article.dataset.category;
  });
}

const dialog = document.getElementById('search');
const field = dialog.querySelector('input');
const matches = Array.from(dialog.querySelectorAll('a'), link => ({
  link, text: link.textContent.toLowerCase()
}));
function findPosts() {
  const words = field.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const {link, text} of matches) {
    link.hidden = !words.every(word => text.includes(word));
    if (!link.hidden) count++;
  }
  dialog.querySelector('p').hidden = count !== 0;
}
function showSearch() {
  field.value = '';
  findPosts();
  dialog.showModal();
  field.focus();
}
document.getElementById('find').addEventListener('click', showSearch);
field.addEventListener('input', findPosts);
field.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    dialog.querySelector('a:not([hidden])')?.click();
  }
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    showSearch();
  }
});
