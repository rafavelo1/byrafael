const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('mobile-menu');
function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
toggle.addEventListener('click', () => setMenu(menu.hidden));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
const share = document.querySelector('[data-copy-link]');
const status = document.getElementById('copy-status');
share.addEventListener('click', async () => {
  const url = new URL(location.href);
  url.hash = '';
  try {
    await navigator.clipboard.writeText(url.href);
    share.textContent = 'Ссылка скопирована';
    status.textContent = 'Ссылка на портфолио скопирована';
    window.setTimeout(() => { share.textContent = 'Скопировать ссылку на портфолио'; }, 2500);
  } catch {
    window.prompt('Скопируйте ссылку', url.href);
  }
});
