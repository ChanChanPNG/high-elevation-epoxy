const modal = document.querySelector('#preview');
function openPreview() {
  if (modal.open) return;
  document.body.classList.add('modal-open');
  modal.showModal();
}
function closePreview() {
  document.body.classList.remove('modal-open');
  modal.close();
}
openPreview();
window.addEventListener('pageshow', event => {
  if (event.persisted) openPreview();
});
document.querySelector('#continue').addEventListener('click', closePreview);
modal.addEventListener('cancel', event => { event.preventDefault(); closePreview(); });
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => { const expanded = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(expanded)); nav.classList.toggle('open', expanded); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');}));
