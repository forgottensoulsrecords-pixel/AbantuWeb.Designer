(() => {
  'use strict';
  const WHATSAPP = '27677574436';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  // Keep the main experience styled as one coherent, premium world without changing page markup.
  if (!document.querySelector('link[data-premium-experience]')) {
    const premiumStyles = document.createElement('link');
    premiumStyles.rel = 'stylesheet';
    premiumStyles.href = 'premium-experience.css';
    premiumStyles.dataset.premiumExperience = '';
    document.head.append(premiumStyles);
  }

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

  // Character performances are finite and always visitor-triggered: no autoplay or idle loops.
  const greetings = {
    sakhile: { name: 'Sakhile', line: 'Sawubona! I’m Sakhile. Let’s build something your community can be proud of.', pitch: 0.94 },
    maweb: { name: 'MaWeb', line: 'Hey there, I’m MaWeb. Bring me your big idea and let’s make it beautiful.', pitch: 1.12 }
  };
  let audioContext;
  const playWelcomeChime = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      audioContext ||= new AudioContext();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      [659.25, 830.61].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = now + index * 0.095;
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.07, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        oscillator.connect(gain).connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.25);
      });
    } catch { /* Audio is an enhancement; character text remains available. */ }
  };

  document.querySelectorAll('.character-card').forEach((card) => {
    const key = card.classList.contains('maweb') ? 'maweb' : card.classList.contains('sakhile') ? 'sakhile' : null;
    const character = key && greetings[key];
    if (!character) return;

    const controls = document.createElement('div');
    controls.className = 'character-controls';
    controls.innerHTML = `<button class="character-action" type="button" data-character-speak>Hear ${character.name}'s greeting <span aria-hidden="true">↗</span></button><button class="character-move" type="button" data-character-move aria-label="Play a one-time ${character.name} movement">Meet ${character.name}</button><p class="character-dialogue" aria-live="polite" hidden></p>`;
    card.append(controls);

    const speakButton = controls.querySelector('[data-character-speak]');
    const moveButton = controls.querySelector('[data-character-move]');
    const dialogue = controls.querySelector('.character-dialogue');
    speakButton.addEventListener('click', () => {
      dialogue.hidden = false;
      dialogue.textContent = `${character.name}: “${character.line}”`;
      playWelcomeChime();
      if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
        dialogue.textContent += ' (Speech playback is not supported in this browser.)';
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(character.line);
      utterance.rate = 0.94;
      utterance.pitch = character.pitch;
      window.speechSynthesis.speak(utterance);
    });

    moveButton.addEventListener('click', () => {
      const avatar = card.querySelector('.avatar');
      if (!avatar || avatar.classList.contains('character-performing')) return;
      avatar.classList.add('character-performing');
      moveButton.disabled = true;
      dialogue.hidden = false;
      dialogue.textContent = `${character.name} makes a quick, one-time greeting gesture.`;
      const finish = () => {
        avatar.classList.remove('character-performing');
        moveButton.disabled = false;
      };
      avatar.addEventListener('animationend', finish, { once: true });
      window.setTimeout(finish, 1250);
    });
  });
})();
