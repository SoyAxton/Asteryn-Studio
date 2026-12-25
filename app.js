const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  document.getElementById('serviceSelect').value = link.dataset.service;
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('orderForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').trim();
  const service = data.get('service');
  const details = data.get('details').trim() || 'Sin detalles adicionales.';
  const subject = encodeURIComponent(`Consulta ASTERYN | STUDIO — ${service}`);
  const body = encodeURIComponent(`Hola, quiero consultar por un servicio de ASTERYN | STUDIO.\n\nNombre: ${name}\nServicio: ${service}\nDetalles: ${details}\n\nQuedo atento/a. Gracias.`);
  // Reemplazá este correo por el correo oficial del estudio antes de publicar.
  window.location.href = `mailto:asterynstore@gmail.com?subject=${subject}&body=${body}`.replace(' ', '');
});

// Copiar el usuario de Discord del estudio.
document.querySelectorAll('[data-copy-discord]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('soyaxton.');
      button.textContent = 'Usuario copiado ✓';
    } catch {
      button.textContent = 'Discord: soyaxton.';
    }
  });
});
