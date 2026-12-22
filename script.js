const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

const downloadSection = document.querySelector('.download-copy');
if (downloadSection) {
  const downloadButton = downloadSection.querySelector('.btn-primary');
  const description = downloadSection.querySelector('p');
  const status = downloadSection.querySelector('.download-status');
  if (downloadButton) {
    downloadButton.classList.remove('disabled');
    downloadButton.removeAttribute('aria-disabled');
    downloadButton.removeAttribute('title');
    downloadButton.href = 'https://github.com/Aymen-ELYAAKOUBI/VitraScan-Web/releases/download/v1.0.0/VitraScan.apk';
    downloadButton.setAttribute('download', 'VitraScan.apk');
    downloadButton.innerHTML = 'Download APK <span>↗</span>';
  }
  if (description) description.textContent = 'Download the VitraScan Android app and start analyzing automotive glass light transmission.';
  if (status) status.innerHTML = '<span class="status-dot"></span> Android APK · Version 1.0.0';
}
