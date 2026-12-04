const WHATSAPP_NUMBER = '27677574436';
const formatRand = (amount) => `R${new Intl.NumberFormat('en-ZA', { maximumFractionDigits: 0 }).format(amount)}`;
const addonInputs = [...document.querySelectorAll('.addon-check')];
const dialog = document.querySelector('#invoice-dialog');
let selectedPlan = null;

function getAddons() {
  return addonInputs.filter((input) => input.checked).map((input) => ({ name: input.dataset.name, price: Number(input.dataset.price) }));
}
function updateTotal() {
  const total = getAddons().reduce((sum, addon) => sum + addon.price, 0);
  const totalElement = document.querySelector('#addon-total');
  if (totalElement) totalElement.textContent = formatRand(total);
}
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function updateInvoice() {
  if (!selectedPlan) return;
  const addons = getAddons();
  const total = selectedPlan.price + addons.reduce((sum, addon) => sum + addon.price, 0);
  const deposit = Math.ceil(total / 2);
  document.querySelector('#invoice-plan-name').textContent = selectedPlan.name;
  document.querySelector('#invoice-plan-price').textContent = formatRand(selectedPlan.price);
  document.querySelector('#invoice-addons').innerHTML = addons.map((addon) => `<div class="invoice-line"><span>${escapeHtml(addon.name)}</span><strong>${formatRand(addon.price)}</strong></div>`).join('');
  document.querySelector('#invoice-total').textContent = formatRand(total);
  document.querySelector('#invoice-deposit').textContent = formatRand(deposit);
  const customerName = document.querySelector('#customer-name')?.value.trim() || '';
  const message = [`Hi AbantuWeb.Designer, I’d like to order: ${selectedPlan.name} (${formatRand(selectedPlan.price)}).`, ...addons.map((addon) => `${addon.name}: ${formatRand(addon.price)}`), `Estimated total: ${formatRand(total)}. 50% starting deposit: ${formatRand(deposit)}.`, customerName ? `Name: ${customerName}.` : '', 'Invoice issued by Abantu Recordings (Pty) Ltd trading as AbantuWeb.Designer.'].filter(Boolean).join('\n');
  document.querySelector('#invoice-send').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll('.plan').forEach((card) => {
  card.querySelector('.plan-button')?.addEventListener('click', () => {
    selectedPlan = { name: card.dataset.plan, price: Number(card.dataset.price) };
    updateInvoice();
    dialog?.showModal();
  });
});
addonInputs.forEach((input) => input.addEventListener('change', () => { updateTotal(); updateInvoice(); }));
document.querySelector('#customer-name')?.addEventListener('input', updateInvoice);
document.querySelector('#dialog-close')?.addEventListener('click', () => dialog?.close());
document.querySelector('#dialog-back')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
updateTotal();

// Reveal sections as they enter the viewport; keep content visible if motion is reduced.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}

// A lightweight amber-and-ivory geometric particle trail responds to mouse, pen and touch.
const canvas = document.querySelector('#heritage-canvas');
const context = canvas?.getContext('2d', { alpha: true });
if (canvas && context && !reducedMotion) {
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let pointer = { x: -1000, y: -1000, active: false };
  const particles = [];
  const resizeCanvas = () => {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * pixelRatio; canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };
  const movePointer = (event) => {
    pointer = { x: event.clientX, y: event.clientY, active: true };
    if (particles.length < 24) particles.push({ x: pointer.x, y: pointer.y, age: 0, spin: Math.random() * Math.PI });
  };
  const endPointer = () => { pointer.active = false; };
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('pointermove', movePointer, { passive: true });
  window.addEventListener('pointerdown', movePointer, { passive: true });
  window.addEventListener('pointerleave', endPointer, { passive: true });
  window.addEventListener('pointerup', endPointer, { passive: true });
  resizeCanvas();
  const drawParticles = () => {
    context.clearRect(0, 0, width, height);
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index]; particle.age += 1;
      const opacity = Math.max(0, 1 - particle.age / 48);
      const size = 2.2 * (1 - particle.age / 60);
      context.save(); context.translate(particle.x, particle.y); context.rotate(particle.spin + particle.age * .035);
      context.strokeStyle = `rgba(255, ${156 + (index % 2) * 55}, 39, ${opacity * .8})`;
      context.shadowColor = '#f7941d'; context.shadowBlur = 12;
      context.lineWidth = 1.25; context.beginPath(); context.moveTo(0, -size); context.lineTo(size, 0); context.lineTo(0, size); context.lineTo(-size, 0); context.closePath(); context.stroke(); context.restore();
      if (particle.age > 48) particles.splice(index, 1);
    }
    if (pointer.active && particles.length < 24 && Math.random() > .78) particles.push({ x: pointer.x, y: pointer.y, age: 0, spin: Math.random() * Math.PI });
    window.requestAnimationFrame(drawParticles);
  };
  drawParticles();
}
