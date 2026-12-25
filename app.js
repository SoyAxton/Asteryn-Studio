const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const serviceSelect = document.getElementById('service');
document.querySelectorAll('.price-btn').forEach(button => {
  button.addEventListener('click', () => {
    const label = `${button.dataset.service} — ${button.dataset.price}`;
    serviceSelect.value = [...serviceSelect.options].some(o => o.text === label) ? label : '';
    document.getElementById('pedido').scrollIntoView({behavior: 'smooth'});
    serviceSelect.focus({preventScroll: true});
  });
});

document.getElementById('orderForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = `Pedido ASTERYN | STUDIO - ${form.get('service')}`;
  const body = [
    'NUEVO PEDIDO - ASTERYN | STUDIO',
    '',
    `Servicio: ${form.get('service')}`,
    `Nombre/usuario: ${form.get('customer')}`,
    `Contacto: ${form.get('contact')}`,
    `Lugar de entrega: ${form.get('destination')}`,
    `Detalles: ${form.get('details') || 'Sin detalles adicionales'}`,
    '',
    'Solicito confirmación de disponibilidad, alcance y pasos para coordinar el pago.'
  ].join('\n');
  const mailto = `mailto:asterynstore@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('formStatus').textContent = 'Se abrirá tu aplicación de correo con el pedido preparado. Revisalo y pulsá Enviar.';
  window.location.href = mailto;
});
