(() => {
  'use strict';
  const WHATSAPP = '27677574436';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  menuButton?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuButton.textContent = open ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) { menuButton.textContent = '☰'; menuButton.setAttribute('aria-label', 'Open navigation'); }
  }));

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const money = (amount) => `R${Number(amount).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;
  const extras = [...document.querySelectorAll('.addon')];
  const dialog = document.getElementById('order-dialog');
  let selectedPlan = null;
  const extraTotal = () => extras.filter((input) => input.checked).reduce((sum, input) => sum + Number(input.dataset.price || 0), 0);
  const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
  const updateExtras = () => {
    const total = extraTotal();
    setText('extra-total', money(total));
    if (selectedPlan && dialog?.open) updateOrderSummary();
  };
  const updateOrderSummary = () => {
    if (!selectedPlan) return;
    const total = selectedPlan.price + extraTotal();
    setText('dialog-plan', selectedPlan.name);
    setText('dialog-total', money(total));
    setText('dialog-deposit', money(Math.ceil(total / 2)));
  };
  extras.forEach((input) => input.addEventListener('change', updateExtras));
  updateExtras();

  document.querySelectorAll('.plan-button').forEach((button) => button.addEventListener('click', () => {
    const card = button.closest('.plan');
    if (!card || !dialog?.showModal) return;
    selectedPlan = { name: card.dataset.plan || 'Website package', price: Number(card.dataset.price || 0) };
    updateOrderSummary();
    dialog.showModal();
  }));
  document.querySelector('.close-dialog')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { selectedPlan = null; });
  document.getElementById('send-order')?.addEventListener('click', () => {
    if (!selectedPlan) return;
    const chosen = extras.filter((input) => input.checked).map((input) => `${input.dataset.name} (${money(input.dataset.price)})`);
    const total = selectedPlan.price + extraTotal();
    const name = document.getElementById('client-name')?.value.trim() || 'Not provided';
    const message = [
      `Hi AbantuWeb.Designer, I'd like to get started.`, `Name: ${name}`,
      `Package: ${selectedPlan.name} (${money(selectedPlan.price)})`,
      `Extras: ${chosen.length ? chosen.join(', ') : 'None'}`,
      `Estimated total: ${money(total)}`, `Indicative 50% deposit: ${money(Math.ceil(total / 2))}`,
      'Please contact me to confirm the brief and next steps.'
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
})();
