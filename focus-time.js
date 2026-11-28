(() => {
  const storageKey = 'dayform-focus-duration-v1';
  const timer = document.getElementById('timer');
  const focusCard = document.querySelector('.card.focus');
  if (!timer || !focusCard) return;

  const style = document.createElement('style');
  style.textContent = `.focus-duration-control{display:flex;align-items:end;gap:8px;margin:12px 0}.focus-duration-field{display:flex;flex-direction:column;gap:5px;flex:1}.focus-duration-field label{font-size:10px;font-weight:750;color:#75817a}.focus-duration-field input{width:100%;padding:9px 10px;border:1px solid #dfe4da;background:#fff;border-radius:9px;color:#17231e}.focus-duration-control button{border:0;border-radius:9px;background:#244c3b;color:#fff;padding:10px 12px;font-size:11px;font-weight:750;white-space:nowrap}.focus-duration-note{font-size:10px;color:#75817a;margin:0 0 8px}`;
  document.head.appendChild(style);

  const control = document.createElement('div');
  control.innerHTML = '<div class="focus-duration-control"><div class="focus-duration-field"><label for="focusDurationInput">Focus limit (minutes)</label><input id="focusDurationInput" type="number" min="1" max="180" step="1" value="25" inputmode="numeric"></div><button type="button" id="applyFocusDuration">Set time</button></div><p class="focus-duration-note">Choose any duration from 1 to 180 minutes.</p>';
  timer.insertAdjacentElement('beforebegin', control);

  const input = document.getElementById('focusDurationInput');
  const applyButton = document.getElementById('applyFocusDuration');
  const badge = focusCard.querySelector('.section-head .quiet');
  let focusMinutes = 25;
  try {
    const saved = Number(localStorage.getItem(storageKey));
    if (Number.isInteger(saved) && saved >= 1 && saved <= 180) focusMinutes = saved;
  } catch (_) { /* Keep the default if browser storage is unavailable. */ }

  function setFocusDuration(value, persist) {
    const minutes = Number(value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
      input.setCustomValidity('Choose a whole number between 1 and 180 minutes.');
      input.reportValidity();
      return;
    }
    input.setCustomValidity('');
    focusMinutes = minutes;
    input.value = String(minutes);
    if (badge) badge.textContent = `${minutes} MIN`;
    if (typeof timerHandle !== 'undefined') clearInterval(timerHandle);
    if (typeof timerRunning !== 'undefined') timerRunning = false;
    if (typeof remaining !== 'undefined') remaining = minutes * 60;
    if (typeof updateTimer === 'function') updateTimer();
    const toggle = document.getElementById('timerToggle');
    if (toggle) toggle.textContent = 'Start focus';
    if (persist) {
      try { localStorage.setItem(storageKey, String(minutes)); } catch (_) { /* Timer still works for this page view. */ }
    }
  }

  setFocusDuration(focusMinutes, false);
  applyButton.addEventListener('click', () => {
    setFocusDuration(input.value, true);
    if (input.checkValidity()) {
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = `Focus timer set to ${focusMinutes} minutes.`;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 2500);
      }
    }
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') { event.preventDefault(); applyButton.click(); }
  });
  const reset = document.getElementById('timerReset');
  if (reset) reset.addEventListener('click', () => setFocusDuration(focusMinutes, false));
})();
